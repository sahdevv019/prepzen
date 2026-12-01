import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Compass,
  Sparkles,
} from 'lucide-react';
import {
  CORE_PILLARS,
  MVP_ROADMAP,
  WORKFLOW_STEPS,
} from '../data/prepzenData';
import Navbar from './Navbar';
import PhaseIcon from './PhaseIcon';

export default function LandingPage({ onLaunchApp }) {
  return (
    <div id="top" className="min-h-screen bg-[#070b14] text-slate-100">
      <Navbar onLaunchApp={onLaunchApp} />

      <main id="main-content" tabIndex={-1} className="outline-none">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-slate-800/80">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-72 max-w-3xl rounded-full bg-indigo-600/12 blur-3xl"
          />

          <div className="relative mx-auto max-w-6xl px-6 py-20 lg:py-24">
            <div className="mx-auto max-w-3xl text-center">
              <p className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-indigo-200">
                <Sparkles className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                <span>Hackathon MVP · AI Learning & Interview Workspace</span>
              </p>

              <h1 className="font-display mt-6 text-4xl font-extrabold tracking-tight text-slate-50 sm:text-6xl">
                PREPZEN
              </h1>
              <p className="mt-3 text-lg font-semibold tracking-wide text-cyan-300 sm:text-xl">
                Learn it. Master it. Prove it.
              </p>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Turn dense study materials into structured notes, quizzes, and
                flashcards — then prove your mastery in an adaptive AI mock
                interview with clear, actionable feedback.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => onLaunchApp('overview')}
                  className="interactive-btn inline-flex min-h-11 items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-violet-500"
                >
                  <span>Try Demo Workspace</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href="#flow"
                  className="interactive-btn inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-medium text-slate-200 hover:border-slate-500 hover:bg-slate-800/80"
                >
                  <Compass className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                  <span>Explore 5-Step Flow</span>
                </a>
              </div>
            </div>

            {/* Compact Workspace Preview Strip */}
            <div className="mx-auto mt-14 max-w-4xl rounded-2xl border border-slate-800 bg-[#0d1322] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                  <span className="inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400" aria-hidden="true" />
                  <span>PREPZEN Learning Loop</span>
                </div>
                <span className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-300">
                  Phase 1 · Foundation Ready
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold tracking-wider text-slate-200 sm:text-sm">
                {WORKFLOW_STEPS.map((item, idx) => (
                  <div key={item.id} className="flex items-center gap-2">
                    <span className="rounded-lg border border-slate-700/90 bg-[#131b2e] px-3 py-1.5 text-slate-100">
                      <span className="mr-1.5 font-mono text-indigo-300">
                        {item.step}
                      </span>
                      {item.title}
                    </span>
                    {idx < WORKFLOW_STEPS.length - 1 && (
                      <ChevronRight
                        className="hidden h-4 w-4 text-slate-500 sm:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5-Step Flow */}
        <section id="flow" className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-300">
              End-to-End Study Loop
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold text-slate-50 sm:text-3xl">
              From raw material to interview-ready clarity
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Every workspace in PREPZEN follows five focused stages so you never
              just passively skim notes.
            </p>
          </div>

          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {WORKFLOW_STEPS.map((item) => (
              <li
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0d1322] p-5 transition-colors hover:border-indigo-500/50"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-cyan-300">
                      STEP {item.step}
                    </span>
                  </div>
                  <h3 className="font-display mt-3 text-base font-bold tracking-wide text-slate-50">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.summary}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Core MVP Pillars */}
        <section
          id="pillars"
          className="border-y border-slate-800/80 bg-[#090e1a]"
        >
          <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-cyan-300">
                  Core MVP Pillars
                </p>
                <h2 className="font-display mt-2 text-2xl font-bold text-slate-50 sm:text-3xl">
                  Five focused tools built for real retention
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onLaunchApp('study-kit')}
                className="interactive-btn inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-700 bg-[#0d1322] px-4 py-2 text-sm font-medium text-slate-200 hover:border-indigo-400/60 hover:text-white"
              >
                <span>Inspect Dashboard Shell</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {CORE_PILLARS.map((pillar) => (
                <article
                  key={pillar.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0d1322] p-6 transition-colors hover:border-slate-700"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/12 text-indigo-300">
                        <PhaseIcon name={pillar.icon} className="h-5 w-5" />
                      </span>
                      <span className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-300">
                        {pillar.phase}
                      </span>
                    </div>

                    <h3 className="font-display mt-5 text-lg font-bold text-slate-50">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {pillar.description}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-slate-800/90 pt-4">
                    {pillar.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2 text-xs text-slate-300"
                      >
                        <CheckCircle2
                          className="h-3.5 w-3.5 shrink-0 text-cyan-300"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Hackathon Build Roadmap */}
        <section id="roadmap" className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <div className="rounded-2xl border border-slate-800 bg-[#0d1322] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-indigo-300">
                  Hackathon Delivery Plan
                </p>
                <h2 className="font-display mt-1 text-2xl font-bold text-slate-50">
                  Built cleanly, phase by phase
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onLaunchApp('overview')}
                className="interactive-btn inline-flex min-h-10 items-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-500"
              >
                <span>Open Dashboard</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {MVP_ROADMAP.map((item) => {
                const isActive = item.status === 'Active';
                return (
                  <div
                    key={item.phase}
                    className={`rounded-xl border p-4 ${
                      isActive
                        ? 'border-indigo-400/50 bg-indigo-500/10'
                        : 'border-slate-800 bg-[#070b14]/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-slate-200">
                        {item.phase}
                      </span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-xs font-semibold ${
                          isActive
                            ? 'bg-cyan-400/15 text-cyan-200'
                            : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <h3 className="mt-3 text-sm font-semibold text-slate-50">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800/80 bg-[#070b14]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-xs text-slate-400">
          <p className="font-medium text-slate-300">
            PREPZEN — Learn it. Master it. Prove it.
          </p>
          <p>Phase 1 Foundation · React, Vite & Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}
