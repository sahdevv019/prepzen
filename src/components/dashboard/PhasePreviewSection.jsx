import { ArrowLeft, Clock3, Info } from 'lucide-react';
import { PHASE_PREVIEWS } from '../../data/prepzenData';
import PhaseIcon from '../PhaseIcon';

export default function PhasePreviewSection({ sectionId, onBackToOverview }) {
  const preview = PHASE_PREVIEWS[sectionId];

  if (!preview) {
    return null;
  }

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-800 bg-[#0d1322] p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-indigo-400/35 bg-indigo-500/12 px-2.5 py-1 text-xs font-semibold text-indigo-200">
              <Clock3 className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
              <span>{preview.phase}</span>
            </span>

            <div className="mt-4 flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-[#131b2e] text-cyan-300">
                <PhaseIcon name={preview.icon} className="h-5 w-5" />
              </span>
              <h2 className="font-display text-2xl font-bold text-slate-50">
                {preview.title}
              </h2>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {preview.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onBackToOverview}
            className="interactive-btn inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-700 bg-[#131b2e] px-3.5 py-2 text-sm font-medium text-slate-200 hover:border-slate-500 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Overview</span>
          </button>
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-xl border border-cyan-500/25 bg-cyan-500/8 px-4 py-3 text-xs leading-relaxed text-cyan-100">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
          <span>{preview.plannedNotice}</span>
        </div>
      </section>

      <section aria-label={`${preview.title} planned capabilities`}>
        <div className="grid gap-4 lg:grid-cols-3">
          {preview.cards.map((card) => (
            <article
              key={card.title}
              className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0d1322] p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-slate-50">
                    {card.title}
                  </h3>
                  <span className="rounded-md border border-slate-700 bg-slate-900 px-2 py-0.5 text-[11px] font-semibold text-slate-300">
                    {card.status}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {card.detail}
                </p>
              </div>
              <div className="mt-5 rounded-lg border border-dashed border-slate-700/90 bg-[#070b14]/60 px-3 py-2.5 text-xs text-slate-400">
                Interactive UI & Gemini workflow arrives in the next build phase.
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
