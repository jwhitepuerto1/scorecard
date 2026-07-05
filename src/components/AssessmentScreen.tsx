import { useState } from 'react';
import { ProgressBar } from './ProgressBar';
import type { AnswerValue, Category } from '../types/scorecard.types';

const ANSWER_OPTIONS: { value: AnswerValue; label: string }[] = [
  { value: 0, label: 'Not in place' },
  { value: 1, label: 'Weak / incomplete' },
  { value: 2, label: 'Adequate' },
  { value: 3, label: 'Strong and investor-ready' },
];

interface AssessmentScreenProps {
  category: Category;
  sectionIndex: number;
  totalSections: number;
  progressPercent: number;
  answers: Record<string, AnswerValue>;
  isCurrentSectionComplete: boolean;
  onAnswer: (questionId: string, value: AnswerValue) => void;
  onNext: () => void;
  onBack: () => void;
  isLastSection: boolean;
}

export function AssessmentScreen({
  category,
  sectionIndex,
  totalSections,
  progressPercent,
  answers,
  isCurrentSectionComplete,
  onAnswer,
  onNext,
  onBack,
  isLastSection,
}: AssessmentScreenProps) {
  const [showValidation, setShowValidation] = useState(false);

  function handleNext() {
    if (!isCurrentSectionComplete) {
      setShowValidation(true);
      return;
    }
    setShowValidation(false);
    onNext();
  }

  function handleBack() {
    setShowValidation(false);
    onBack();
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-10 sm:py-14">
      <div className="mb-8">
        <div className="mb-2 flex items-center justify-between text-xs text-cc-silver">
          <span>
            Section {sectionIndex + 1} of {totalSections}
          </span>
          <span>{progressPercent}% complete</span>
        </div>
        <ProgressBar percent={progressPercent} />
      </div>

      <h2 className="text-xl font-semibold tracking-tight text-cc-navy sm:text-2xl">
        {category.number}. {category.name}
      </h2>

      <div className="mt-8 space-y-8">
        {category.questions.map((question, qIndex) => (
          <fieldset key={question.id}>
            <legend className="text-[15px] font-medium leading-snug text-cc-charcoal sm:text-base">
              Q{sectionIndex * 4 + qIndex + 1}. {question.text}
            </legend>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {ANSWER_OPTIONS.map((option) => {
                const isSelected = answers[question.id] === option.value;
                return (
                  <label
                    key={option.value}
                    className={`flex min-h-[48px] cursor-pointer items-center gap-3 rounded-md border px-4 py-3 text-sm transition ${
                      isSelected
                        ? 'border-cc-gold bg-cc-gold/5 text-cc-navy'
                        : 'border-cc-border text-cc-charcoal hover:border-cc-silver'
                    }`}
                  >
                    <input
                      type="radio"
                      name={question.id}
                      value={option.value}
                      checked={isSelected}
                      onChange={() => onAnswer(question.id, option.value)}
                      className="h-4 w-4 accent-[#AC8D59]"
                    />
                    <span>{option.label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      {showValidation && !isCurrentSectionComplete && (
        <p className="mt-6 text-sm text-cc-alert">
          Please answer all 4 questions before continuing.
        </p>
      )}

      <div className="mt-10 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={handleBack}
          disabled={sectionIndex === 0}
          className="rounded-md px-5 py-3 text-sm font-medium text-cc-navy transition disabled:cursor-not-allowed disabled:opacity-30"
        >
          ← Back
        </button>
        <button
          type="button"
          onClick={handleNext}
          className="rounded-md bg-cc-navy px-6 py-3 text-sm font-medium text-white transition hover:brightness-110"
        >
          {isLastSection ? 'See Your Results →' : 'Next Section →'}
        </button>
      </div>
    </div>
  );
}
