import {
  AlertTriangle,
  BookOpenText,
  Check,
  FileImage,
  FileText,
  HelpCircle,
  Layers,
  Sparkles,
  UploadCloud,
  X,
} from 'lucide-react';
import { useId, useRef, useState } from 'react';
import {
  extractPdfText,
  readImageAsInlineData,
} from '../../utils/fileExtractor';

const OUTPUT_OPTIONS = [
  { id: 'notes', label: 'Short Notes', icon: BookOpenText },
  { id: 'quiz', label: 'MCQ Questions', icon: HelpCircle },
  { id: 'flashcards', label: 'Flashcards', icon: Layers },
];

export default function SourceInputPanel({
  inputMode,
  source,
  pastedText,
  selectedOutputs,
  isGenerating,
  onInputModeChange,
  onSourceChange,
  onPastedTextChange,
  onToggleOutput,
  onLoadSample,
  onGenerate,
}) {
  const fileInputId = useId();
  const textAreaId = useId();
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
        setFileError('Please select a PDF or image (.png, .jpg, .webp).');
      }
    } catch (err) {
      setFileError(err?.message || 'Could not read that file.');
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

  const hasValidPdfInput =
    inputMode === 'pdf' &&
    ((source?.kind === 'pdf' && !source.isLikelyScanned && source.text.length > 0) ||
      (source?.kind === 'image' && Boolean(source.base64Data)));
  const hasValidTextInput =
    inputMode === 'text' && pastedText.trim().length >= 30;
  const hasAnyOutput =
    selectedOutputs.notes || selectedOutputs.quiz || selectedOutputs.flashcards;

  const canGenerate =
    !isGenerating &&
    !isReadingFile &&
    hasAnyOutput &&
    (hasValidPdfInput || hasValidTextInput);

  return (
    <section
      aria-labelledby="study-input-heading"
      className="rounded-2xl border border-slate-800 bg-[#0d1322] p-5 sm:p-7"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Top Row: Title + Two Input Modes */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2
            id="study-input-heading"
            className="font-display text-lg font-bold text-slate-50"
          >
            Source Material
          </h2>

          <div
            role="group"
            aria-label="Input source mode"
            className="inline-flex rounded-xl border border-slate-800 bg-[#070b14] p-1"
          >
            <button
              type="button"
              aria-pressed={inputMode === 'pdf'}
              onClick={() => {
                setFileError('');
                onInputModeChange('pdf');
              }}
              disabled={isGenerating}
              className={`interactive-btn inline-flex min-h-9 items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold ${
                inputMode === 'pdf'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>From PDF</span>
            </button>

            <button
              type="button"
              aria-pressed={inputMode === 'text'}
              onClick={() => {
                setFileError('');
                onInputModeChange('text');
              }}
              disabled={isGenerating}
              className={`interactive-btn inline-flex min-h-9 items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold ${
                inputMode === 'text'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <BookOpenText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>From Text</span>
            </button>
          </div>
        </div>

        {/* Mode 1: From PDF */}
        {inputMode === 'pdf' && (
          <div>
            <input
              ref={fileInputRef}
              id={fileInputId}
              type="file"
              accept=".pdf,application/pdf,image/png,image/jpeg,image/webp"
              className="visually-hidden"
              onChange={(e) => handleSelectedFile(e.target.files?.[0])}
              disabled={isGenerating || isReadingFile}
            />

            {!source ? (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`flex min-h-40 flex-col items-center justify-center rounded-xl border border-dashed px-6 py-8 text-center transition-colors ${
                  isDragging
                    ? 'border-cyan-400 bg-cyan-500/10'
                    : 'border-slate-700 bg-[#070b14]/70 hover:border-indigo-400/60'
                }`}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/15 text-indigo-300">
                  <UploadCloud className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-3 text-sm font-medium text-slate-100">
                  {isReadingFile
                    ? 'Reading file...'
                    : 'Drop a PDF or page image here'}
                </p>
                <label
                  htmlFor={fileInputId}
                  className="interactive-btn mt-3.5 inline-flex min-h-9 cursor-pointer items-center rounded-lg border border-slate-700 bg-[#131b2e] px-4 py-1.5 text-xs font-semibold text-slate-100 hover:border-indigo-400 hover:text-white"
                >
                  Browse file
                </label>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-700/80 bg-[#131b2e] px-4 py-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    {source.kind === 'image' ? (
                      <img
                        src={source.previewUrl}
                        alt={`Preview of ${source.fileName}`}
                        className="h-10 w-10 shrink-0 rounded-lg border border-slate-600 object-cover"
                      />
                    ) : (
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-indigo-400/35 bg-indigo-500/15 text-indigo-300">
                        <FileText className="h-4 w-4" aria-hidden="true" />
                      </span>
                    )}

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-50">
                        {source.fileName}
                      </p>
                      <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-slate-400">
                        {source.kind === 'image' ? (
                          <FileImage className="h-3 w-3 text-cyan-300" aria-hidden="true" />
                        ) : (
                          <FileText className="h-3 w-3 text-indigo-300" aria-hidden="true" />
                        )}
                        <span>{source.kind === 'image' ? 'Image' : 'PDF'}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <label
                      htmlFor={fileInputId}
                      className="interactive-btn inline-flex min-h-9 cursor-pointer items-center rounded-lg border border-slate-600 bg-[#0d1322] px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-slate-400 hover:text-white"
                    >
                      Change
                    </label>
                    <button
                      type="button"
                      onClick={() => onSourceChange(null)}
                      disabled={isGenerating}
                      aria-label="Remove file"
                      className="interactive-btn inline-flex min-h-9 items-center gap-1 rounded-lg border border-slate-700 bg-[#0d1322] px-3 py-1.5 text-xs font-semibold text-slate-300 hover:border-rose-400/50 hover:text-rose-200 disabled:opacity-50"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>

                {source.kind === 'pdf' && source.isLikelyScanned && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-amber-400/35 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-100"
                  >
                    <AlertTriangle
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
                      aria-hidden="true"
                    />
                    <span>
                      No selectable text found in this PDF. Upload a page image
                      instead or switch to From Text.
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Mode 2: From Text */}
        {inputMode === 'text' && (
          <div>
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor={textAreaId}
                className="text-xs font-medium text-slate-300"
              >
                Study text
              </label>
              <button
                type="button"
                onClick={onLoadSample}
                disabled={isGenerating}
                className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 disabled:opacity-50"
              >
                Use sample text
              </button>
            </div>
            <textarea
              id={textAreaId}
              name="studyText"
              value={pastedText}
              onChange={(e) => onPastedTextChange(e.target.value)}
              disabled={isGenerating}
              rows={6}
              placeholder="Paste or type your notes, chapter text, or topic summary..."
              className="mt-2 w-full resize-y rounded-xl border border-slate-700 bg-[#070b14]/85 px-4 py-3 text-sm leading-relaxed text-slate-100 placeholder:text-slate-500 focus:border-indigo-400"
            />
          </div>
        )}

        {fileError && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-100"
          >
            <AlertTriangle className="h-4 w-4 shrink-0 text-rose-300" aria-hidden="true" />
            <span>{fileError}</span>
          </div>
        )}

        {/* Output Selector + Generate */}
        <div className="flex flex-col gap-5 border-t border-slate-800/90 pt-5 sm:flex-row sm:items-end sm:justify-between">
          <fieldset className="flex-1">
            <legend className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              What do you want to create?
            </legend>
            <div className="mt-2.5 flex flex-wrap gap-2.5">
              {OUTPUT_OPTIONS.map((option) => {
                const Icon = option.icon;
                const checked = Boolean(selectedOutputs[option.id]);

                return (
                  <label
                    key={option.id}
                    className={`interactive-btn inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      checked
                        ? 'border-indigo-400/70 bg-indigo-500/15 text-white'
                        : 'border-slate-700 bg-[#131b2e] text-slate-300 hover:border-slate-500 hover:text-white'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={isGenerating}
                      onChange={() => onToggleOutput(option.id)}
                      className="visually-hidden"
                    />
                    <span
                      aria-hidden="true"
                      className={`flex h-4 w-4 items-center justify-center rounded border ${
                        checked
                          ? 'border-cyan-300 bg-cyan-400/20 text-cyan-200'
                          : 'border-slate-600 bg-[#070b14]'
                      }`}
                    >
                      {checked && <Check className="h-3 w-3" />}
                    </span>
                    <Icon
                      className={`h-3.5 w-3.5 ${
                        checked ? 'text-cyan-300' : 'text-slate-400'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{option.label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="flex items-center gap-3">
            {isGenerating && (
              <progress
                aria-label="Generating Study Kit"
                className="prepzen-spinner shrink-0"
              />
            )}
            <button
              type="submit"
              disabled={!canGenerate}
              className="interactive-btn inline-flex min-h-11 items-center gap-2 rounded-xl bg-violet-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>{isGenerating ? 'Generating...' : 'Generate'}</span>
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
