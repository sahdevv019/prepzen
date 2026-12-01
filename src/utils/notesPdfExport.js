import { jsPDF } from 'jspdf';

function sanitizeFileName(name) {
  return (name || 'prepzen-smart-notes')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 50);
}

/**
 * Exports generated Smart Notes to a clean, multi-page A4 PDF in the browser.
 */
export function exportNotesToPdf(notes, sourceLabel = 'Uploaded Material') {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 48;
  const maxLineWidth = pageWidth - marginX * 2;
  let y = 52;

  function ensureSpace(neededHeight = 28) {
    if (y + neededHeight > pageHeight - 54) {
      doc.addPage();
      y = 52;
    }
  }

  function writeWrappedText(text, fontSize, options = {}) {
    const {
      bold = false,
      color = [30, 41, 59],
      indent = 0,
      lineHeight = fontSize * 1.45,
      spaceAfter = 6,
    } = options;

    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);

    const lines = doc.splitTextToSize(String(text || ''), maxLineWidth - indent);
    for (const line of lines) {
      ensureSpace(lineHeight);
      doc.text(line, marginX + indent, y);
      y += lineHeight;
    }
    y += spaceAfter;
  }

  // Brand Header
  doc.setFillColor(13, 19, 34);
  doc.rect(0, 0, pageWidth, 76, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(248, 250, 252);
  doc.text('PREPZEN · Smart Notes', marginX, 34);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(165, 180, 252);
  const modeLabel =
    notes.mode === 'detailed' ? 'Detailed Notes' : 'Quick Revision';
  doc.text(
    `Mode: ${modeLabel}   |   Source: ${String(sourceLabel).slice(0, 55)}`,
    marginX,
    54
  );

  y = 104;

  // Title & Summary
  writeWrappedText(notes.title || 'Study Kit Notes', 18, {
    bold: true,
    color: [15, 23, 42],
    spaceAfter: 8,
  });

  if (notes.summary) {
    writeWrappedText(notes.summary, 11, {
      color: [51, 65, 85],
      spaceAfter: 12,
    });
  }

  // Sections
  for (const section of notes.sections || []) {
    ensureSpace(44);
    doc.setDrawColor(203, 213, 225);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 16;

    writeWrappedText(section.heading, 13, {
      bold: true,
      color: [79, 70, 229],
      spaceAfter: 6,
    });

    for (const point of section.points || []) {
      writeWrappedText(`• ${point}`, 10.5, {
        color: [30, 41, 59],
        indent: 10,
        spaceAfter: 4,
      });
    }

    if (section.example) {
      writeWrappedText(`Example: ${section.example}`, 10, {
        color: [15, 118, 110],
        indent: 10,
        spaceAfter: 8,
      });
    }
    y += 4;
  }

  // Key Definitions
  if (notes.definitions?.length) {
    ensureSpace(44);
    doc.setDrawColor(203, 213, 225);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 16;

    writeWrappedText('Important Definitions', 13, {
      bold: true,
      color: [79, 70, 229],
      spaceAfter: 8,
    });

    for (const item of notes.definitions) {
      writeWrappedText(`${item.term}: ${item.definition}`, 10.5, {
        color: [30, 41, 59],
        indent: 6,
        spaceAfter: 5,
      });
    }
  }

  // Footer page numbers
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i += 1) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(100, 116, 139);
    doc.text(
      `PREPZEN — Learn it. Master it. Prove it.   |   Page ${i} of ${totalPages}`,
      marginX,
      pageHeight - 24
    );
  }

  const fileName = `${sanitizeFileName(notes.title)}-prepzen-notes.pdf`;
  doc.save(fileName);
  return fileName;
}
