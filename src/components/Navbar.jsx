import { ArrowRight, BrainCircuit } from 'lucide-react';

export function BrandMark({ compact = false }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-indigo-400/35 bg-indigo-500/15 text-indigo-300"
        aria-hidden="true"
      >
        <BrainCircuit className="h-5 w-5" />
      </span>
      <span className="flex flex-col text-left leading-none">
        <span className="font-display text-base font-bold tracking-tight text-slate-50">
          PREPZEN
        </span>
        {!compact && (
          <span className="mt-1 text-[11px] font-medium tracking-wide text-slate-400">
            Learn it. Master it. Prove it.
          </span>
        )}
      </span>
    </span>
  );
}

export default function Navbar({ onLaunchApp }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#070b14]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <a
          href="#top"
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <BrandMark />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          <a
            href="#flow"
            className="rounded-md px-2 py-1.5 text-sm font-medium text-slate-300 transition-colors hover:text-slate-50"
          >
            5-Step Flow
          </a>
          <a
            href="#pillars"
            className="rounded-md px-2 py-1.5 text-sm font-medium text-slate-300 transition-colors hover:text-slate-50"
          >
            MVP Pillars
          </a>
          <a
            href="#roadmap"
            className="rounded-md px-2 py-1.5 text-sm font-medium text-slate-300 transition-colors hover:text-slate-50"
          >
            Build Phases
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onLaunchApp('overview')}
            className="interactive-btn inline-flex min-h-10 items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-violet-500"
          >
            <span>Launch App</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
