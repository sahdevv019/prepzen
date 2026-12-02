import { ArrowLeft, ArrowRight, RotateCw } from 'lucide-react';
import { useState } from 'react';

export default function FlashcardsTab({ flashcards }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  if (!flashcards?.length) {
    return null;
  }

  const totalCards = flashcards.length;
  const safeIndex = Math.min(currentIndex, totalCards - 1);
  const card = flashcards[safeIndex];

  function goPrevious() {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : totalCards - 1));
  }

  function goNext() {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev < totalCards - 1 ? prev + 1 : 0));
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrevious();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    }
  }

  return (
    <div onKeyDown={handleKeyDown} className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-base font-bold text-slate-50">
          Flashcards
        </h3>
        <span className="rounded-lg border border-indigo-400/35 bg-indigo-500/15 px-3 py-1 font-mono text-xs font-semibold text-indigo-200">
          {safeIndex + 1} / {totalCards}
        </span>
      </div>

      <div className="flashcard-stage">
        <button
          type="button"
          onClick={() => setIsFlipped((prev) => !prev)}
          aria-pressed={isFlipped}
          aria-label={`Flashcard ${safeIndex + 1} of ${totalCards}. Showing ${
            isFlipped ? 'answer' : 'prompt'
          }. Activate to flip.`}
          className={`flashcard-surface w-full rounded-2xl border p-7 text-left transition-colors sm:p-8 ${
            isFlipped
              ? 'is-flipped border-cyan-400/50 bg-[#101c2e]'
              : 'border-indigo-400/40 bg-[#0d1322] hover:border-indigo-400/70'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                isFlipped
                  ? 'bg-cyan-400/15 text-cyan-200'
                  : 'bg-indigo-500/20 text-indigo-200'
              }`}
            >
              {isFlipped ? 'Answer' : 'Prompt'}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
              <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Flip</span>
            </span>
          </div>

          <div className="mt-6 flex min-h-36 items-center justify-center text-center">
            <p
              className={`max-w-2xl leading-relaxed ${
                isFlipped
                  ? 'text-base text-slate-100 sm:text-lg'
                  : 'font-display text-xl font-bold text-slate-50 sm:text-2xl'
              }`}
            >
              {isFlipped ? card.back : card.front}
            </p>
          </div>
        </button>
      </div>

      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={goPrevious}
          className="interactive-btn inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-700 bg-[#131b2e] px-4 py-2 text-xs font-semibold text-slate-200 hover:border-slate-500 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Previous</span>
        </button>

        <button
          type="button"
          onClick={() => setIsFlipped((prev) => !prev)}
          className="interactive-btn inline-flex min-h-10 items-center gap-2 rounded-xl bg-violet-600 px-5 py-2 text-xs font-semibold text-white hover:bg-violet-500"
        >
          <RotateCw className="h-4 w-4" aria-hidden="true" />
          <span>{isFlipped ? 'Show Prompt' : 'Show Answer'}</span>
        </button>

        <button
          type="button"
          onClick={goNext}
          className="interactive-btn inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-700 bg-[#131b2e] px-4 py-2 text-xs font-semibold text-slate-200 hover:border-slate-500 hover:text-white"
        >
          <span>Next</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
