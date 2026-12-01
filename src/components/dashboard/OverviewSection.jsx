import { ArrowRight, CheckCircle2, Clock3 } from 'lucide-react';
import {
  MVP_ROADMAP,
  OVERVIEW_QUICK_ACTIONS,
  OVERVIEW_STATS,
} from '../../data/prepzenData';
import PhaseIcon from '../PhaseIcon';

export default function OverviewSection({
  generatedKitsCount = 0,
  onSelectSection,
}) {
  const stats = OVERVIEW_STATS.map((stat) => {
    if (stat.id === 'kits') {
      return {
        ...stat,
        value: `${generatedKitsCount} Ready`,
        helper:
          generatedKitsCount > 0
            ? 'Generated in this session'
            : 'Upload PDF/image in Study Kit',
      };
    }
    if (stat.id === 'practice') {
      return {
        ...stat,
        value: `${generatedKitsCount} ${generatedKitsCount === 1 ? 'Deck' : 'Decks'}`,
        helper:
          generatedKitsCount > 0
            ? '5 MCQs & flashcards unlocked'
            : 'Quiz & flashcards ready to generate',
      };
    }
    return stat;
  });

  return (
    <div className="space-y-8">
      {/* Intro Banner */}
      <section className="rounded-2xl border border-slate-800 bg-[#0d1322] p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 text-xs font-semibold text-cyan-200">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Phase 2 · Study Kit Active</span>
            </span>
            <h2 className="font-display mt-3 text-2xl font-bold text-slate-50">
              Welcome to your PREPZEN Workspace
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Upload a PDF or textbook/note image in Study Kit to generate Smart
              Notes (with PDF download), a 5-question AI Quiz, and Flashcards.
              Mock Interviews (Phase 3) and Performance Analytics (Phase 4) come
              next.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectSection('study-kit')}
            className="interactive-btn inline-flex min-h-10 items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-500"
          >
            <span>Open Study Kit</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Summary Stats */}
      <section aria-labelledby="summary-heading">
        <h3
          id="summary-heading"
          className="text-xs font-semibold uppercase tracking-widest text-slate-400"
        >
          Workspace Summary
        </h3>
        <div className="mt-3 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <article
              key={stat.id}
              className="rounded-2xl border border-slate-800 bg-[#0d1322] p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-slate-300">
                  {stat.label}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-[#131b2e] text-indigo-300">
                  <PhaseIcon name={stat.icon} className="h-4 w-4" />
                </span>
              </div>
              <p className="font-display mt-3 text-2xl font-bold text-slate-50">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs text-slate-400">{stat.helper}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Quick Actions */}
      <section aria-labelledby="actions-heading">
        <h3
          id="actions-heading"
          className="text-xs font-semibold uppercase tracking-widest text-slate-400"
        >
          Quick Actions & Modules
        </h3>
        <div className="mt-3 grid gap-4 lg:grid-cols-3">
          {OVERVIEW_QUICK_ACTIONS.map((action) => {
            const isLive = action.phase === 'Live';
            return (
              <article
                key={action.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0d1322] p-5 transition-colors hover:border-indigo-500/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/12 text-indigo-300">
                      <PhaseIcon name={action.icon} className="h-4 w-4" />
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium ${
                        isLive
                          ? 'border-cyan-400/35 bg-cyan-500/15 text-cyan-200'
                          : 'border-slate-700 bg-slate-900 text-slate-300'
                      }`}
                    >
                      {isLive ? (
                        <CheckCircle2 className="h-3 w-3 text-cyan-300" aria-hidden="true" />
                      ) : (
                        <Clock3 className="h-3 w-3 text-cyan-300" aria-hidden="true" />
                      )}
                      <span>{action.phase}</span>
                    </span>
                  </div>
                  <h4 className="font-display mt-4 text-base font-bold text-slate-50">
                    {action.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {action.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectSection(action.id)}
                  className="interactive-btn mt-5 inline-flex min-h-10 w-full items-center justify-between rounded-lg border border-slate-700 bg-[#131b2e] px-3.5 py-2 text-sm font-medium text-slate-100 hover:border-indigo-400/60 hover:bg-slate-800"
                >
                  <span>{action.actionLabel}</span>
                  <ArrowRight className="h-4 w-4 text-indigo-300" aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* MVP Roadmap Strip */}
      <section aria-labelledby="roadmap-heading">
        <h3
          id="roadmap-heading"
          className="text-xs font-semibold uppercase tracking-widest text-slate-400"
        >
          MVP Build Sequence
        </h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {MVP_ROADMAP.map((item) => {
            const isActive = item.status === 'Active';
            const isDone = item.status === 'Done';
            return (
              <div
                key={item.phase}
                className={`rounded-xl border p-4 ${
                  isActive
                    ? 'border-indigo-400/45 bg-indigo-500/10'
                    : 'border-slate-800 bg-[#0d1322]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-slate-200">
                    {item.phase}
                  </span>
                  <span
                    className={`rounded-md px-2 py-0.5 text-xs font-medium ${
                      isActive
                        ? 'bg-cyan-400/15 text-cyan-200'
                        : isDone
                          ? 'bg-emerald-400/15 text-emerald-200'
                          : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-slate-50">
                  {item.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
