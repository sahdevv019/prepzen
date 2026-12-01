import {
  BookOpenText,
  HelpCircle,
  Info,
  Layers,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { SAMPLE_STUDY_KIT, SAMPLE_STUDY_TOPIC } from '../../data/prepzenData';
import {
  generateStudyKit,
  regenerateSmartNotes,
} from '../../services/geminiStudyService';
import FlashcardsTab from './FlashcardsTab';
import QuizTab from './QuizTab';
import SmartNotesTab from './SmartNotesTab';
import SourceInputPanel from './SourceInputPanel';

const STUDY_TABS = [
  { id: 'notes', label: 'Smart Notes', icon: BookOpenText },
  { id: 'quiz', label: 'AI Quiz', icon: HelpCircle },
  { id: 'flashcards', label: 'Flashcards', icon: Layers },
];

export default function StudyKitSection({ onStudyKitGenerated }) {
  const [source, setSource] = useState(null);
  const [pastedText, setPastedText] = useState('');
  const [noteMode, setNoteMode] = useState('quick');
  const [studyKit, setStudyKit] = useState(null);
  const [activeTab, setActiveTab] = useState('notes');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRegeneratingNotes, setIsRegeneratingNotes] = useState(false);
  const [error, setError] = useState('');
  const [lastFailedAction, setLastFailedAction] = useState('generate');
  const [isSampleDemo, setIsSampleDemo] = useState(false);
  const [generationId, setGenerationId] = useState(0);

  const tabRefs = useRef([]);

  function getActiveInputPayload() {
    if (source?.kind === 'image') {
      return source;
    }
    if (source?.kind === 'pdf' && !source.isLikelyScanned && source.text) {
      return { kind: 'text', text: source.text };
    }
    if (pastedText.trim().length >= 30) {
      return { kind: 'text', text: pastedText.trim() };
    }
    return null;
  }

  function getSourceLabel() {
    if (isSampleDemo) return 'Sample Study Kit (Offline Demo)';
    if (source?.fileName) return source.fileName;
    if (pastedText.trim()) return 'Pasted Study Notes';
    return 'Study Material';
  }

  async function handleGenerate() {
    setError('');
    setLastFailedAction('generate');
    const payload = getActiveInputPayload();

    if (!payload) {
      setError(
        'Please upload a readable PDF or image, paste at least 30 characters of text, or click "Load Sample Study Kit" below.'
      );
      return;
    }

    setIsGenerating(true);
    try {
      const result = await generateStudyKit({ source: payload, noteMode });
      setIsSampleDemo(false);
      setStudyKit(result);
      setActiveTab('notes');
      setGenerationId((id) => id + 1);
      onStudyKitGenerated?.(result);
    } catch (err) {
      setError(err?.message || 'Failed to generate Study Kit.');
    } finally {
      setIsGenerating(false);
    }
  }

  async function handleRegenerateNotes(targetMode) {
    setLastFailedAction('notes');
    const payload = getActiveInputPayload();
    if (!payload) {
      setError(
        'Original source material is missing. Please re-upload or paste text.'
      );
      return;
    }

    setError('');
    setIsRegeneratingNotes(true);
    try {
      const updatedNotes = await regenerateSmartNotes({
        source: payload,
        noteMode: targetMode,
      });
      setIsSampleDemo(false);
      setStudyKit((prev) => (prev ? { ...prev, notes: updatedNotes } : prev));
    } catch (err) {
      setError(err?.message || 'Failed to regenerate Smart Notes.');
    } finally {
      setIsRegeneratingNotes(false);
    }
  }

  function handleLoadSample() {
    setError('');
    setIsSampleDemo(false);
    setSource(null);
    setPastedText(SAMPLE_STUDY_TOPIC.text);
  }

  function handleLoadSampleKit() {
    setError('');
    setSource(null);
    setPastedText(SAMPLE_STUDY_TOPIC.text);
    setNoteMode('quick');
    setIsSampleDemo(true);
    setStudyKit(SAMPLE_STUDY_KIT);
    setActiveTab('notes');
    setGenerationId((id) => id + 1);
    onStudyKitGenerated?.(SAMPLE_STUDY_KIT);
  }

  function handleClearAll() {
    setSource(null);
    setPastedText('');
    setStudyKit(null);
    setIsSampleDemo(false);
    setError('');
  }

  function handleTabKeyDown(event, index) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (index + delta + STUDY_TABS.length) % STUDY_TABS.length;
    setActiveTab(STUDY_TABS[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <div className="space-y-8">
      <SourceInputPanel
        source={source}
        pastedText={pastedText}
        noteMode={noteMode}
        isGenerating={isGenerating}
        onSourceChange={(next) => {
          setError('');
          setIsSampleDemo(false);
          setSource(next);
        }}
        onPastedTextChange={(next) => {
          setError('');
          setIsSampleDemo(false);
          setPastedText(next);
        }}
        onLoadSample={handleLoadSample}
        onNoteModeChange={setNoteMode}
        onGenerate={handleGenerate}
        onClearAll={handleClearAll}
      />

      {error && (
        <section
          role="alert"
          className="rounded-2xl border border-amber-400/35 bg-[#121728] p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex max-w-2xl items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-400/35 bg-amber-500/12 text-amber-200">
                <Info className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-base font-bold text-slate-50">
                  Gemini is temporarily busy or unavailable
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {error}
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  You can retry the request in a moment, or load a full pre-built
                  Sample Study Kit right now to test Smart Notes, PDF export, Quiz,
                  and Flashcards.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  lastFailedAction === 'notes'
                    ? handleRegenerateNotes(noteMode)
                    : handleGenerate()
                }
                disabled={isGenerating || isRegeneratingNotes}
                className="interactive-btn inline-flex min-h-10 items-center gap-2 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${
                    isGenerating || isRegeneratingNotes ? 'animate-spin' : ''
                  }`}
                  aria-hidden="true"
                />
                <span>Try Again</span>
              </button>

              <button
                type="button"
                onClick={handleLoadSampleKit}
                disabled={isGenerating || isRegeneratingNotes}
                className="interactive-btn inline-flex min-h-10 items-center gap-2 rounded-xl border border-cyan-400/45 bg-cyan-500/12 px-4 py-2 text-xs font-semibold text-cyan-100 hover:bg-cyan-500/20 disabled:opacity-50"
              >
                <Sparkles className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                <span>Load Sample Study Kit</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {studyKit ? (
        <section aria-labelledby="generated-kit-heading" className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2
              id="generated-kit-heading"
              className="font-display text-lg font-bold text-slate-50 sm:text-xl"
            >
              2. Your Generated Study Kit
            </h2>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-cyan-400/35 bg-cyan-500/10 px-2.5 py-1 text-xs font-semibold text-cyan-200">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Grounded in: {getSourceLabel()}</span>
            </span>
          </div>

          {/* Accessible Tablist */}
          <div
            role="tablist"
            aria-label="Study Kit tools"
            className="flex gap-1 overflow-x-auto border-b border-slate-800"
          >
            {STUDY_TABS.map((tab, index) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              const tabId = `studykit-tab-${tab.id}`;

              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  id={tabId}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`studykit-tab inline-flex min-h-11 shrink-0 items-center gap-2 px-4 py-2.5 text-sm font-semibold transition-colors ${
                    isSelected
                      ? 'text-cyan-200'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Panels */}
          <div
            role="tabpanel"
            aria-labelledby="studykit-tab-notes"
            hidden={activeTab !== 'notes'}
          >
            <div>
              <SmartNotesTab
                notes={studyKit.notes}
                noteMode={noteMode}
                sourceLabel={getSourceLabel()}
                isRegenerating={isRegeneratingNotes}
                onNoteModeChange={setNoteMode}
                onRegenerateNotes={handleRegenerateNotes}
              />
            </div>
          </div>

          <div
            role="tabpanel"
            aria-labelledby="studykit-tab-quiz"
            hidden={activeTab !== 'quiz'}
          >
            <div>
              <QuizTab key={`quiz-${generationId}`} quiz={studyKit.quiz} />
            </div>
          </div>

          <div
            role="tabpanel"
            aria-labelledby="studykit-tab-flashcards"
            hidden={activeTab !== 'flashcards'}
          >
            <div>
              <FlashcardsTab
                key={`cards-${generationId}`}
                flashcards={studyKit.flashcards}
              />
            </div>
          </div>
        </section>
      ) : (
        <section className="rounded-2xl border border-dashed border-slate-800 bg-[#0d1322]/60 p-8 text-center">
          <p className="font-display text-base font-semibold text-slate-200">
            Ready when you are
          </p>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-400">
            Upload a PDF, snap a photo of textbook/handwritten notes, or click
            &ldquo;Load Sample Topic&rdquo; above, then click &ldquo;Generate Study
            Kit&rdquo; to unlock Smart Notes (with PDF download), a 5-question AI
            Quiz, and interactive Flashcards.
          </p>
        </section>
      )}
    </div>
  );
}
