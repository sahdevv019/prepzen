import {
  BookOpenText,
  CheckCircle2,
  Download,
  RefreshCw,
} from 'lucide-react';
import { useState } from 'react';
import { exportNotesToPdf } from '../../utils/notesPdfExport';

export default function SmartNotesTab({
  notes,
  noteMode,
  sourceLabel,
  isRegenerating,
  onNoteModeChange,
  onRegenerateNotes,
}) {
  const [downloadedName, setDownloadedName] = useState('');

  if (!notes) {
    return null;
  }

  const modeMismatch = notes.mode !== noteMode;

  function handleDownloadPdf() {
    const fileName = exportNotesToPdf(notes, sourceLabel);
    setDownloadedName(fileName);
  }

  return (
    <div className="space-y-6">
      {/* Toolbar: Mode Switch + PDF Download */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-[#070b14]/70 p-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-indigo-400/35 bg-indigo-500/15 px-2.5 py-1 text-xs font-semibold text-indigo-200">
            <BookOpenText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {notes.mode === 'detailed' ? 'Detailed Notes' : 'Quick Revision'}
            </span>
          </span>

          <div className="inline-flex rounded-lg border border-slate-700 bg-[#0d1322] p-0.5">
            <button
              type="button"
              onClick={() => onNoteModeChange('quick')}
              aria-pressed={noteMode === 'quick'}
              className={`min-h-8 rounded-md px-3 py-1 text-xs font-medium ${
                noteMode === 'quick'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Quick Revision
            </button>
            <button
              type="button"
              onClick={() => onNoteModeChange('detailed')}
              aria-pressed={noteMode === 'detailed'}
              className={`min-h-8 rounded-md px-3 py-1 text-xs font-medium ${
                noteMode === 'detailed'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Detailed Notes
            </button>
          </div>

          {modeMismatch && (
            <button
              type="button"
              onClick={() => onRegenerateNotes(noteMode)}
              disabled={isRegenerating}
              className="interactive-btn inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-cyan-400/45 bg-cyan-500/15 px-3 py-1.5 text-xs font-semibold text-cyan-100 hover:bg-cyan-500/25 disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${isRegenerating ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>
                {isRegenerating
                  ? 'Updating Notes...'
                  : `Regenerate as ${
                      noteMode === 'detailed' ? 'Detailed' : 'Quick Revision'
                    }`}
              </span>
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={handleDownloadPdf}
          className="interactive-btn inline-flex min-h-10 items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Download Notes as PDF</span>
        </button>
      </div>

      {downloadedName && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-100"
        >
          <CheckCircle2 className="h-4 w-4 text-emerald-300" aria-hidden="true" />
          <span>Downloaded formatted PDF: {downloadedName}</span>
        </div>
      )}

      {/* Notes Title & Summary */}
      <article className="rounded-2xl border border-slate-800 bg-[#0d1322] p-6">
        <h3 className="font-display text-xl font-bold text-slate-50 sm:text-2xl">
          {notes.title}
        </h3>
        {notes.summary && (
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            {notes.summary}
          </p>
        )}

        {/* Structured Sections */}
        <div className="mt-6 space-y-5">
          {notes.sections.map((section, idx) => (
            <section
              key={`${section.heading}-${idx}`}
              className="rounded-xl border border-slate-800 bg-[#070b14]/65 p-5"
            >
              <h4 className="font-display text-base font-bold text-indigo-200">
                {idx + 1}. {section.heading}
              </h4>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-200">
                {section.points.map((point, pIdx) => (
                  <li key={pIdx}>{point}</li>
                ))}
              </ul>
              {section.example && (
                <div className="mt-4 rounded-lg border border-cyan-500/25 bg-cyan-500/8 px-3.5 py-2.5 text-xs leading-relaxed text-cyan-100">
                  <span className="font-semibold text-cyan-300">Example: </span>
                  <span>{section.example}</span>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Definitions */}
        {notes.definitions?.length > 0 && (
          <div className="mt-7 border-t border-slate-800 pt-6">
            <h4 className="font-display text-base font-bold text-slate-50">
              Important Definitions
            </h4>
            <dl className="mt-3 grid gap-3 sm:grid-cols-2">
              {notes.definitions.map((item, idx) => (
                <div
                  key={`${item.term}-${idx}`}
                  className="rounded-xl border border-slate-800 bg-[#131b2e] p-4"
                >
                  <dt className="text-sm font-semibold text-cyan-200">
                    {item.term}
                  </dt>
                  <dd className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {item.definition}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </article>
    </div>
  );
}
