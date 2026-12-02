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
  { id: 'notes', label: 'Short Notes', icon: BookOpenText },
  { id: 'quiz', label: 'MCQ Questions', icon: HelpCircle },
  { id: 'flashcards', label: 'Flashcards', icon: Layers },
];

export default function StudyKitSection({ onStudyKitGenerated }) {
  const [inputMode, setInputMode] = useState('pdf');
  const [source, setSource] = useState(null);
  const [pastedText, setPastedText] = useState('');
  const [selectedOutputs, setSelectedOutputs] = useState({
    notes: true,
    quiz: false,
    flashcards: false,
  });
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
    if (inputMode === 'pdf') {
      if (source?.kind === 'image') {
        return source;
      }
      if (source?.kind === 'pdf' && !source.isLikelyScanned && source.text) {
        return { kind: 'text', text: source.text };
      }
      return null;
    }

    if (pastedText.trim().length >= 30) {
      return { kind: 'text', text: pastedText.trim() };
    }
    return null;
  }

  function getSourceLabel() {
    if (isSampleDemo) return 'Sample Topic';
    if (inputMode === 'pdf' && source?.fileName) return source.fileName;
    if (inputMode === 'text' && pastedText.trim()) return 'Pasted Text';
    return 'Study Material';
  }

  function pickFirstAvailableTab(kit) {
    const first = STUDY_TABS.find((t) => Boolean(kit?.[t.id]));
    return first ? first.id : 'notes';
  }

  function handleToggleOutput(outputId) {
    setSelectedOutputs((prev) => ({
      ...prev,
      [outputId]: !prev[outputId],
    }));
  }

  async function handleGenerate() {
    setError('');
    setLastFailedAction('generate');
    const payload = getActiveInputPayload();

    if (!payload) {
      setError(
        inputMode === 'pdf'
          ? 'Please select a readable PDF or image first.'
          : 'Please enter at least 30 characters of study text.'
      );
      return;
    }

    setIsGenerating(true);
    try {
      const result = await generateStudyKit({
        source: payload,
        noteMode,
        outputs: selectedOutputs,
      });
      setIsSampleDemo(false);
      setStudyKit(result);
      setActiveTab(pickFirstAvailableTab(result));
      setGenerationId((id) => id + 1);
      onStudyKitGenerated?.(result);
    } catch (err) {
      setError(err?.message || 'Could not generate right now.');
    } finally {
      setIsGenerating(false);
    }
  }

  async function handleRegenerateNotes(targetMode) {
    setLastFailedAction('notes');
    const payload = getActiveInputPayload();
    if (!payload) {
      setError('Source material is missing. Please add a PDF or text again.');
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
      setError(err?.message || 'Could not update notes right now.');
    } finally {
      setIsRegeneratingNotes(false);
    }
  }

  function handleLoadSampleText() {
    setError('');
    setIsSampleDemo(false);
    setInputMode('text');
    setPastedText(SAMPLE_STUDY_TOPIC.text);
  }

  function handleLoadSampleKit() {
    setError('');
    setInputMode('text');
    setPastedText(SAMPLE_STUDY_TOPIC.text);
    setNoteMode('quick');
    setIsSampleDemo(true);

    const anySelected =
      selectedOutputs.notes ||
      selectedOutputs.quiz ||
      selectedOutputs.flashcards;
    const requested = anySelected
      ? selectedOutputs
      : { notes: true, quiz: false, flashcards: false };

    const sampleResult = {};
    if (requested.notes) sampleResult.notes = SAMPLE_STUDY_KIT.notes;
    if (requested.quiz) sampleResult.quiz = SAMPLE_STUDY_KIT.quiz;
    if (requested.flashcards) sampleResult.flashcards = SAMPLE_STUDY_KIT.flashcards;

    setStudyKit(sampleResult);
    setActiveTab(pickFirstAvailableTab(sampleResult));
    setGenerationId((id) => id + 1);
    onStudyKitGenerated?.(sampleResult);
  }

  const availableTabs = STUDY_TABS.filter((tab) => Boolean(studyKit?.[tab.id]));

  function handleTabKeyDown(event, index) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex =
      (index + delta + availableTabs.length) % availableTabs.length;
    setActiveTab(availableTabs[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  }

  function renderPanel(tabId) {
    if (tabId === 'notes') {
      return (
        <SmartNotesTab
          notes={studyKit.notes}
          noteMode={noteMode}
          sourceLabel={getSourceLabel()}
          isRegenerating={isRegeneratingNotes}
          onNoteModeChange={setNoteMode}
          onRegenerateNotes={handleRegenerateNotes}
        />
      );
    }
    if (tabId === 'quiz') {
      return <QuizTab key={`quiz-${generationId}`} quiz={studyKit.quiz} />;
    }
    if (tabId === 'flashcards') {
      return (
        <FlashcardsTab
          key={`cards-${generationId}`}
          flashcards={studyKit.flashcards}
        />
      );
    }
    return null;
  }

  return (
    <div className="space-y-6">
      <SourceInputPanel
        inputMode={inputMode}
        source={source}
        pastedText={pastedText}
        selectedOutputs={selectedOutputs}
        isGenerating={isGenerating}
        onInputModeChange={(mode) => {
          setError('');
          setInputMode(mode);
        }}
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
        onToggleOutput={handleToggleOutput}
        onLoadSample={handleLoadSampleText}
        onGenerate={handleGenerate}
      />

      {error && (
        <section
          role="alert"
          className="rounded-2xl border border-amber-400/35 bg-[#121728] p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex max-w-2xl items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-400/35 bg-amber-500/12 text-amber-200">
                <Info className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-50">
                  Couldn&apos;t finish right now
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {error}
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
                className="interactive-btn inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50"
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
                className="interactive-btn inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-cyan-500/12 px-3.5 py-1.5 text-xs font-semibold text-cyan-100 hover:bg-cyan-500/20 disabled:opacity-50"
              >
                <Sparkles className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                <span>Load Sample Study Kit</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {studyKit && availableTabs.length > 0 && (
        <section aria-labelledby="generated-output-heading" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              id="generated-output-heading"
              className="font-display text-base font-bold text-slate-50"
            >
              Generated Output
            </h2>
            <span className="text-xs font-medium text-slate-400">
              Source: {getSourceLabel()}
            </span>
          </div>

          {availableTabs.length > 1 ? (
            <>
              <div
                role="tablist"
                aria-label="Study Kit outputs"
                className="flex gap-1 overflow-x-auto border-b border-slate-800"
              >
                {availableTabs.map((tab, index) => {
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
                      className={`studykit-tab inline-flex min-h-10 shrink-0 items-center gap-2 px-4 py-2 text-sm font-semibold transition-colors ${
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

              {availableTabs.map((tab) => (
                <div
                  key={tab.id}
                  role="tabpanel"
                  aria-labelledby={`studykit-tab-${tab.id}`}
                  hidden={activeTab !== tab.id}
                >
                  <div>{renderPanel(tab.id)}</div>
                </div>
              ))}
            </>
          ) : (
            <div>{renderPanel(availableTabs[0].id)}</div>
          )}
        </section>
      )}
    </div>
  );
}
