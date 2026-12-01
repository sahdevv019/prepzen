import {
  AlertTriangle,
  BookOpenText,
  FileImage,
  FileText,
  Sparkles,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import { useId, useRef, useState } from 'react';
import {
  MAX_EXTRACTED_CHARS,
  extractPdfText,
  formatBytes,
  readImageAsInlineData,
} from '../../utils/fileExtractor';

export default function SourceInputPanel({
  source,
  pastedText,
  noteMode,
  isGenerating,
  error,
  onSourceChange,
  onPastedTextChange,
  onLoadSample,
  onNoteModeChange,
  onGenerate,
  onClearAll,
}) {
  const fileInputId = useId();
  const textAreaId = useId();
  const textHintId = useId();
  const fileInputRef = useRef(null);

  const [isDragging, setIsDragging] = useState(false);
  const [isReadingFile, setIsReadingFile] = useState(false);
  const [fileError, setFileError] = useState('');

  async function handleSelectedFile(file) {
    if (!file) return;
    setFileError('');
    setIsReadingFile(true);

    try {
      const isPdf =
        file.type === 'application/pdf' ||
        file.name.toLowerCase().endsWith('.pdf');

      if (isPdf) {
        const extracted = await extractPdfText(file);
        onSourceChange(extracted);
      } else if (file.type.startsWith('image/')) {
        const imageData = await readImageAsInlineData(file);
        onSourceChange(imageData);
      } else {
        setFileError(
          'Unsupported file type. Please upload a .pdf, .png, .jpg, .jpeg, or .webp file.'
        );
      }
    } catch (err) {
      setFileError(err?.message || 'Could not process the selected file.');
    } finally {
      setIsReadingFile(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  }

  function handleDrop(event) {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer?.files?.[0];
    if (file) {
      handleSelectedFile(file);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    onGenerate();
  }

  const hasTextInput = pastedText.trim().length >= 30;
  const hasUsablePdf =
    source?.kind === 'pdf' && !source.isLikelyScanned && source.text.length > 0;
  const hasUsableImage = source?.kind === 'image' && Boolean(source.base64Data);
  const canGenerate =
    !isGenerating && !isReadingFile && (hasUsablePdf || hasUsableImage || hasTextInput);

  return (
    <section
      aria-labelledby="study-source-heading"
      className="rounded-2xl border border-slate-800 bg-[#0d1322] p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2
            id="study-source-heading"
            className="font-display text-lg font-bold text-slate-50 sm:text-xl"
          >
            1. Add Study Material
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            Upload a PDF or textbook/handwritten note image, or paste text below.
            All file processing runs free in your browser.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onLoadSample}
            disabled={isGenerating}
            className="interactive-btn inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-700 bg-[#131b2e] px-3 py-2 text-xs font-semibold text-cyan-200 hover:border-cyan-400/50 hover:text-white disabled:opacity-50"
          >
            <BookOpenText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Load Sample Topic</span>
          </button>

          {(source || pastedText.trim()) && (
            <button
              type="button"
              onClick={onClearAll}
              disabled={isGenerating}
              className="interactive-btn inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-700 bg-[#131b2e] px-3 py-2 text-xs font-semibold text-slate-300 hover:border-rose-400/50 hover:text-rose-200 disabled:opacity-50"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-5">
        <div className="grid gap-5 lg:grid-cols-2">
          {/* File Dropzone */}
          <div>
            <label
              htmlFor={fileInputId}
              className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
            >
              Upload PDF or Image (.pdf, .png, .jpg, .webp)
            </label>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`mt-2 flex min-h-44 flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-6 text-center transition-colors ${
                isDragging
                  ? 'border-cyan-400 bg-cyan-500/10'
                  : 'border-slate-700 bg-[#070b14]/70 hover:border-indigo-400/60'
              }`}
            >
              <input
                ref={fileInputRef}
                id={fileInputId}
                type="file"
                accept=".pdf,application/pdf,image/png,image/jpeg,image/webp"
                className="visually-hidden"
                onChange={(e) => handleSelectedFile(e.target.files?.[0])}
                disabled={isGenerating || isReadingFile}
              />

              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-400/35 bg-indigo-500/15 text-indigo-300">
                <UploadCloud className="h-5 w-5" aria-hidden="true" />
              </span>

              <p className="mt-3 text-sm font-medium text-slate-100">
                {isReadingFile
                  ? 'Reading file in your browser...'
                  : 'Drag & drop a PDF or note photo here'}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                PDFs capped cleanly at {MAX_EXTRACTED_CHARS.toLocaleString()} chars ·
                Images up to 10 MB
              </p>

              <label
                htmlFor={fileInputId}
                className="interactive-btn mt-4 inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-slate-600 bg-[#131b2e] px-4 py-2 text-xs font-semibold text-slate-100 hover:border-indigo-400 hover:text-white"
              >
                <span>{source ? 'Change File' : 'Choose File'}</span>
              </label>
            </div>
          </div>

          {/* Paste Text Area */}
          <div className="flex flex-col">
            <label
              htmlFor={textAreaId}
              className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
            >
              Or Paste Study Text
            </label>
            <span id={textHintId} className="mt-1 text-xs text-slate-400">
              Minimum 30 characters if generating from pasted text without a file.
            </span>
            <textarea
              id={textAreaId}
              name="studyText"
              aria-describedby={textHintId}
              value={pastedText}
              onChange={(e) => onPastedTextChange(e.target.value)}
              disabled={isGenerating}
              rows={6}
              placeholder="Paste lecture notes, a syllabus topic, or textbook paragraphs here..."
              className="mt-2 w-full flex-1 resize-y rounded-xl border border-slate-700 bg-[#070b14]/80 px-3.5 py-3 text-sm leading-relaxed text-slate-100 placeholder:text-slate-500 focus:border-indigo-400"
            />
            <div className="mt-1.5 flex items-center justify-between text-xs text-slate-400">
              <span>
                {source ? 'Uploaded file takes priority unless cleared.' : 'Ready for text input'}
              </span>
              <span className="font-mono">
                {pastedText.trim().length.toLocaleString()} chars
              </span>
            </div>
          </div>
        </div>

        {/* File Preview & Status Banner */}
        {source && (
          <div className="rounded-xl border border-slate-700/90 bg-[#131b2e] p-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                {source.kind === 'image' ? (
                  <img
                    src={source.previewUrl}
                    alt={`Preview of ${source.fileName}`}
                    className="h-14 w-14 rounded-lg border border-slate-600 object-cover"
                  />
                ) : (
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-indigo-400/35 bg-indigo-500/15 text-indigo-300">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </span>
                )}

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-slate-50">
                      {source.fileName}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md border border-indigo-400/40 bg-indigo-500/15 px-2 py-0.5 text-[11px] font-semibold text-indigo-200">
                      {source.kind === 'image' ? (
                        <FileImage className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <FileText className="h-3 w-3" aria-hidden="true" />
                      )}
                      <span>{source.kind.toUpperCase()}</span>
                    </span>
                  </div>

                  <p className="mt-1 text-xs text-slate-300">
                    {source.kind === 'pdf'
                      ? `${source.pageCount} ${
                          source.pageCount === 1 ? 'page' : 'pages'
                        } · ${source.extractedChars.toLocaleString()} extracted chars`
                      : `${source.mimeType} · ${formatBytes(source.sizeBytes)} · Ready for Gemini Vision`}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSourceChange(null)}
                disabled={isGenerating}
                className="interactive-btn inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-600 bg-[#0d1322] px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-slate-400"
              >
                <span>Remove File</span>
              </button>
            </div>

            {source.kind === 'pdf' && source.wasTrimmed && (
              <div className="mt-3 flex items-start gap-2 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-2 text-xs text-cyan-100">
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300"
                  aria-hidden="true"
                />
                <span>
                  PDF text ({source.totalChars.toLocaleString()} chars) was trimmed to{' '}
                  {MAX_EXTRACTED_CHARS.toLocaleString()} characters to keep your free-tier
                  Gemini generation fast and reliable.
                </span>
              </div>
            )}

            {source.kind === 'pdf' && source.isLikelyScanned && (
              <div
                role="alert"
                className="mt-3 flex items-start gap-2 rounded-lg border border-amber-400/40 bg-amber-500/10 px-3 py-2.5 text-xs text-amber-100"
              >
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
                  aria-hidden="true"
                />
                <span>
                  This PDF looks like a scanned image or contains almost no selectable
                  text ({source.totalChars} chars). Please upload a screenshot/photo of
                  the page (PNG/JPG/WEBP) or paste the topic text instead.
                </span>
              </div>
            )}
          </div>
        )}

        {/* Controls Footer: Note Depth + Generate Button */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-4">
          <fieldset className="flex flex-wrap items-center gap-3">
            <legend className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-300 sm:mb-0 sm:mr-3">
              Smart Notes Style
            </legend>
            <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-slate-700 bg-[#131b2e] px-3 py-2 text-xs font-medium text-slate-200 has-checked:border-indigo-400 has-checked:bg-indigo-500/15 has-checked:text-white">
              <input
                type="radio"
                name="noteMode"
                value="quick"
                checked={noteMode === 'quick'}
                onChange={() => onNoteModeChange('quick')}
                disabled={isGenerating}
                className="h-4 w-4"
              />
              <span>Quick Revision</span>
            </label>
            <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-slate-700 bg-[#131b2e] px-3 py-2 text-xs font-medium text-slate-200 has-checked:border-indigo-400 has-checked:bg-indigo-500/15 has-checked:text-white">
              <input
                type="radio"
                name="noteMode"
                value="detailed"
                checked={noteMode === 'detailed'}
                onChange={() => onNoteModeChange('detailed')}
                disabled={isGenerating}
                className="h-4 w-4"
              />
              <span>Detailed Notes</span>
            </label>
          </fieldset>

          <button
            type="submit"
            disabled={!canGenerate}
            className="interactive-btn inline-flex min-h-11 items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>
              {isGenerating ? 'Generating Study Kit...' : 'Generate Study Kit'}
            </span>
          </button>
        </div>

        {/* Native Loading Progress */}
        {isGenerating && (
          <div className="flex items-center gap-3 rounded-xl border border-indigo-400/35 bg-indigo-500/10 px-4 py-3 text-xs text-indigo-100">
            <progress
              aria-label="Generating Study Kit with Gemini"
              className="prepzen-spinner shrink-0"
            />
            <span>
              Building your Smart Notes, 5 MCQs, and Flashcards with Gemini in one
              request...
            </span>
          </div>
        )}

        {/* File or Gemini Error Alert */}
        {(fileError || error) && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs leading-relaxed text-rose-100"
          >
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-rose-300"
              aria-hidden="true"
            />
            <span>{fileError || error}</span>
          </div>
        )}
      </form>
    </section>
  );
}
