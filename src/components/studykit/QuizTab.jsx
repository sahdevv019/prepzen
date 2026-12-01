import {
  Award,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';

export default function QuizTab({ quiz }) {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!quiz?.length) {
    return null;
  }

  const answeredCount = Object.keys(selectedAnswers).length;
  const totalQuestions = quiz.length;
  const score = quiz.reduce((acc, q) => {
    return selectedAnswers[q.id] === q.correctIndex ? acc + 1 : acc;
  }, 0);

  function handleSelectOption(questionId, optionIndex) {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  }

  function handleSubmitQuiz(event) {
    event.preventDefault();
    setIsSubmitted(true);
  }

  function handleResetQuiz() {
    setSelectedAnswers({});
    setIsSubmitted(false);
  }

  return (
    <form onSubmit={handleSubmitQuiz} className="space-y-5">
      {/* Header & Score Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#070b14]/70 p-4">
        <div>
          <h3 className="font-display text-base font-bold text-slate-50">
            AI Knowledge Check ({totalQuestions} Questions)
          </h3>
          <p className="mt-0.5 text-xs text-slate-400">
            Select one option per question, then submit to see your score and
            explanations.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {isSubmitted ? (
            <span
              role="status"
              className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-cyan-500/15 px-3 py-1.5 text-xs font-bold text-cyan-100"
            >
              <Award className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              <span>
                Score: {score} / {totalQuestions}
              </span>
            </span>
          ) : (
            <span className="rounded-lg border border-slate-700 bg-[#131b2e] px-3 py-1.5 text-xs font-medium text-slate-300">
              {answeredCount} of {totalQuestions} answered
            </span>
          )}

          {isSubmitted && (
            <button
              type="button"
              onClick={handleResetQuiz}
              className="interactive-btn inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-700 bg-[#131b2e] px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-slate-500"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Retry Quiz</span>
            </button>
          )}
        </div>
      </div>

      {/* Questions */}
      <div className="space-y-4">
        {quiz.map((q, qIndex) => {
          const userChoice = selectedAnswers[q.id];
          const isCorrect = userChoice === q.correctIndex;

          return (
            <fieldset
              key={q.id}
              className="rounded-2xl border border-slate-800 bg-[#0d1322] p-5"
            >
              <legend className="text-sm font-semibold leading-relaxed text-slate-50">
                <span className="mr-2 font-mono text-indigo-300">
                  Q{qIndex + 1}.
                </span>
                {q.question}
              </legend>

              <div className="mt-4 space-y-2.5">
                {q.options.map((option, optIndex) => {
                  const isPicked = userChoice === optIndex;
                  const isCorrectOption = optIndex === q.correctIndex;

                  let stateStyle =
                    'border-slate-700/80 bg-[#070b14]/65 text-slate-200 hover:border-indigo-400/60';
                  if (isSubmitted) {
                    if (isCorrectOption) {
                      stateStyle =
                        'border-emerald-400/60 bg-emerald-500/12 text-emerald-100';
                    } else if (isPicked && !isCorrectOption) {
                      stateStyle =
                        'border-rose-400/60 bg-rose-500/12 text-rose-100';
                    } else {
                      stateStyle =
                        'border-slate-800 bg-[#070b14]/40 text-slate-400';
                    }
                  } else if (isPicked) {
                    stateStyle =
                      'border-indigo-400 bg-indigo-500/15 text-white';
                  }

                  return (
                    <label
                      key={optIndex}
                      className={`flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition-colors ${stateStyle}`}
                    >
                      <span className="flex items-center gap-3">
                        <input
                          type="radio"
                          name={q.id}
                          value={optIndex}
                          checked={isPicked}
                          disabled={isSubmitted}
                          onChange={() => handleSelectOption(q.id, optIndex)}
                          className="h-4 w-4 shrink-0"
                        />
                        <span>{option}</span>
                      </span>

                      {isSubmitted && isCorrectOption && (
                        <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-emerald-300">
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          <span>Correct</span>
                        </span>
                      )}

                      {isSubmitted && isPicked && !isCorrectOption && (
                        <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-rose-300">
                          <XCircle className="h-4 w-4" aria-hidden="true" />
                          <span>Your choice</span>
                        </span>
                      )}
                    </label>
                  );
                })}
              </div>

              {isSubmitted && (
                <div
                  className={`mt-4 rounded-xl border px-4 py-3 text-xs leading-relaxed ${
                    isCorrect
                      ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-100'
                      : 'border-amber-500/35 bg-amber-500/10 text-amber-100'
                  }`}
                >
                  <span className="font-semibold">
                    {isCorrect ? 'Correct! ' : 'Explanation: '}
                  </span>
                  <span>{q.explanation}</span>
                </div>
              )}
            </fieldset>
          );
        })}
      </div>

      {!isSubmitted && (
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={answeredCount === 0}
            className="interactive-btn inline-flex min-h-11 items-center gap-2 rounded-xl bg-violet-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>Check Answers</span>
          </button>
        </div>
      )}
    </form>
  );
}
