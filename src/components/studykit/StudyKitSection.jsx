import { BookOpenText, HelpCircle, Layers, Sparkles } from 'lucide-react';
import { useRef, useState } from 'react';
import { SAMPLE_STUDY_TOPIC } from '../../data/prepzenData';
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
    if (source?.fileName) return source.fileName;
    if (pastedText.trim()) return 'Pasted Study Notes';
    return 'Study Material';
  }

  async function handleGenerate() {
    setError('');
    const payload = getActiveInputPayload();

    if (!payload) {
      setError(
        'Please upload a readable PDF or image, paste at least 30 characters of text, or click "Load Sample Topic".'
      );
      return;
    }

    setIsGenerating(true);
    try {
      const result = await generateStudyKit({ source: payload, noteMode });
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
    const payload = getActiveInputPayload();
    if (!payload) {
      setError('Original source material is missing. Please re-upload or paste text.');
      return;
    }

    setError('');
    setIsRegeneratingNotes(true);
    try {
      const updatedNotes = await regenerateSmartNotes({
        source: payload,
        noteMode: targetMode,
      });
      setStudyKit((prev) => (prev ? { ...prev, notes: updatedNotes } : prev));
    } catch (err) {
      setError(err?.message || 'Failed to regenerate Smart Notes.');
    } finally {
      setIsRegeneratingNotes(false);
    }
  }

  function handleLoadSample() {
    setError('');
    setSource(null);
    setPastedText(SAMPLE_STUDY_TOPIC.text);
  }

  function handleClearAll() {
    setSource(null);
    setPastedText('');
    setStudyKit(null);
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
        error={error}
        onSourceChange={(next) => {
          setError('');
          setSource(next);
        }}
        onPastedTextChange={(next) => {
          setError('');
          setPastedText(next);
        }}
        onLoadSample={handleLoadSample}
        onNoteModeChange={setNoteMode}
        onGenerate={handleGenerate}
        onClearAll={handleClearAll}
      />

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
