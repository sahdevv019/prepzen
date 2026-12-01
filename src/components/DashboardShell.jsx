import { ArrowLeft, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { DASHBOARD_NAV_ITEMS } from '../data/prepzenData';
import { BrandMark } from './Navbar';
import PhaseIcon from './PhaseIcon';
import OverviewSection from './dashboard/OverviewSection';
import PhasePreviewSection from './dashboard/PhasePreviewSection';
import StudyKitSection from './studykit/StudyKitSection';

export default function DashboardShell({
  activeSection,
  onSelectSection,
  onGoLanding,
}) {
  const [generatedKitsCount, setGeneratedKitsCount] = useState(0);

  const currentItem =
    DASHBOARD_NAV_ITEMS.find((item) => item.id === activeSection) ||
    DASHBOARD_NAV_ITEMS[0];

  function renderActiveSection() {
    if (activeSection === 'overview') {
      return (
        <OverviewSection
          generatedKitsCount={generatedKitsCount}
          onSelectSection={onSelectSection}
        />
      );
    }

    if (activeSection === 'study-kit') {
      return (
        <StudyKitSection
          onStudyKitGenerated={() => setGeneratedKitsCount((c) => c + 1)}
        />
      );
    }

    return (
      <PhasePreviewSection
        sectionId={activeSection}
        onBackToOverview={() => onSelectSection('overview')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 lg:flex">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-slate-800/80 bg-[#090e1a] p-5 lg:flex">
        <div>
          <button
            type="button"
            onClick={onGoLanding}
            className="w-full rounded-xl p-1.5 text-left transition-colors hover:bg-slate-800/60"
            aria-label="Go to PREPZEN landing page"
          >
            <BrandMark />
          </button>

          <nav aria-label="Dashboard sections" className="mt-8 space-y-1.5">
            {DASHBOARD_NAV_ITEMS.map((item) => {
              const isActive = item.id === activeSection;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectSection(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`interactive-btn flex min-h-11 w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'border border-indigo-400/40 bg-indigo-500/15 text-white'
                      : 'border border-transparent text-slate-300 hover:bg-slate-800/60 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <PhaseIcon
                      name={item.icon}
                      className={`h-4 w-4 ${
                        isActive ? 'text-cyan-300' : 'text-slate-400'
                      }`}
                    />
                    <span>{item.label}</span>
                  </span>
                  <span
                    className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                      item.badge === 'Live'
                        ? 'bg-cyan-400/15 text-cyan-200'
                        : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-slate-800 bg-[#0d1322] p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-indigo-200">
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
              <span>Phase 2 · Study Kit Live</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              PDF & image ingestion, Smart Notes (with PDF export), AI Quiz, and
              Flashcards are active.
            </p>
          </div>

          <button
            type="button"
            onClick={onGoLanding}
            className="interactive-btn flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-[#0d1322] px-3 py-2 text-xs font-semibold text-slate-200 hover:border-slate-500 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Landing</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-[#070b14]/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onGoLanding}
                className="rounded-lg lg:hidden"
                aria-label="Go to PREPZEN landing page"
              >
                <BrandMark compact />
              </button>
              <div
                className="hidden h-5 w-px bg-slate-800 sm:block lg:hidden"
                aria-hidden="true"
              />
              <div>
                <h1 className="font-display text-lg font-bold text-slate-50 sm:text-xl">
                  {currentItem.label}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden rounded-md border border-slate-700 bg-[#0d1322] px-2.5 py-1 text-xs font-medium text-slate-300 sm:inline-flex">
                Phase 2 · Study Kit
              </span>
              <button
                type="button"
                onClick={onGoLanding}
                className="interactive-btn inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0d1322] px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-slate-500 hover:text-white lg:hidden"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Landing</span>
              </button>
            </div>
          </div>

          {/* Mobile/Tablet Horizontal Nav */}
          <nav
            aria-label="Dashboard sections mobile"
            className="flex gap-2 overflow-x-auto border-t border-slate-800/70 px-5 py-2.5 lg:hidden"
          >
            {DASHBOARD_NAV_ITEMS.map((item) => {
              const isActive = item.id === activeSection;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectSection(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex min-h-9 shrink-0 items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium ${
                    isActive
                      ? 'border border-indigo-400/50 bg-indigo-500/15 text-white'
                      : 'border border-slate-800 bg-[#0d1322] text-slate-300'
                  }`}
                >
                  <PhaseIcon name={item.icon} className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </header>

        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto w-full max-w-6xl flex-1 px-5 py-8 outline-none sm:px-8"
        >
          {renderActiveSection()}
        </main>
      </div>
    </div>
  );
}
