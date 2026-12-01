import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export const MAX_EXTRACTED_CHARS = 14000;
export const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB

const ACCEPTED_IMAGE_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/webp',
]);

/**
 * Extracts readable text from a client-side PDF file using pdfjs-dist.
 * Caps output at MAX_EXTRACTED_CHARS to keep free-tier Gemini requests fast.
 */
export async function extractPdfText(file) {
  const buffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(buffer) });
  const pdf = await loadingTask.promise;

  const pageTexts = [];
  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber);
    const textContent = await page.getTextContent();
    const strings = textContent.items
      .map((item) => ('str' in item ? item.str : ''))
      .filter(Boolean);
    const pageLine = strings.join(' ').replace(/\s+/g, ' ').trim();
    if (pageLine) {
      pageTexts.push(`[Page ${pageNumber}]\n${pageLine}`);
    }
  }

  const fullText = pageTexts.join('\n\n').trim();
  const totalChars = fullText.length;
  const isLikelyScanned = totalChars < 40;
  const wasTrimmed = totalChars > MAX_EXTRACTED_CHARS;
  const extractedText = wasTrimmed
    ? fullText.slice(0, MAX_EXTRACTED_CHARS).trim()
    : fullText;

  return {
    kind: 'pdf',
    fileName: file.name,
    pageCount: pdf.numPages,
    totalChars,
    extractedChars: extractedText.length,
    wasTrimmed,
    isLikelyScanned,
    text: extractedText,
  };
}

/**
 * Converts an uploaded PNG/JPEG/WEBP image into base64 inline data + preview URL.
 */
export function readImageAsInlineData(file) {
  return new Promise((resolve, reject) => {
    if (!ACCEPTED_IMAGE_TYPES.has(file.type)) {
      reject(
        new Error(
          'Unsupported image format. Please upload a PNG, JPG, JPEG, or WEBP image.'
        )
      );
      return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
      reject(
        new Error(
          'Image is larger than 10 MB. Please upload a smaller or compressed image.'
        )
      );
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => {
      reject(new Error('Could not read the selected image file.'));
    };
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const commaIndex = dataUrl.indexOf(',');
      if (commaIndex === -1) {
        reject(new Error('Invalid image encoding. Please try another file.'));
        return;
      }

      resolve({
        kind: 'image',
        fileName: file.name,
        mimeType: file.type,
        sizeBytes: file.size,
        previewUrl: dataUrl,
        base64Data: dataUrl.slice(commaIndex + 1),
      });
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Formats byte sizes cleanly for the upload status card.
 */
export function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return '0 KB';
  }
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
