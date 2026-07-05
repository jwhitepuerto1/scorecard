import { useState } from 'react';
import { ScoreCard } from './ScoreCard';
import { CategoryTable } from './CategoryTable';
import { CTAButtons } from './CTAButtons';
import { SCORECARD_CONFIG } from '../config/scorecard.config';
import type { ScoringResult } from '../types/scorecard.types';

interface ResultsScreenProps {
  result: ScoringResult;
  submitted: boolean;
  onEmailResults: (email: string) => void;
}

export function ResultsScreen({ result, submitted, onEmailResults }: ResultsScreenProps) {
  const [showEmailField, setShowEmailField] = useState(false);
  const [email, setEmail] = useState('');
  const [emailSent, setEmailSent] = useState(false);
  const weakest = result.weakestCategories;

  function handlePrint() {
    window.print();
  }

  function handleEmailSubmit() {
    if (!email.trim()) return;
    onEmailResults(email);
    setEmailSent(true);
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-10 sm:py-14 print-page">
      <div className="mb-8 hidden print:block">
        <p className="text-xs font-semibold uppercase tracking-widest text-cc-gold">Capital Context</p>
        <p className="mt-1 text-xs text-cc-silver">
          Generated {new Date().toLocaleDateString()} · Score {result.totalScore} / {result.maxScore}
        </p>
      </div>

      <header className="text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-cc-navy sm:text-3xl">
          Your CRE Raise Stall Score
        </h1>
        <p className="mt-2 text-[15px] text-cc-charcoal">
          This score estimates whether the raise appears ready for expanded investor outreach or
          whether readiness gaps may be slowing conversion.
        </p>
      </header>

      {/* Card 1 — Total Score */}
      <section className="mt-8 rounded-lg border border-cc-border bg-white p-8">
        <ScoreCard result={result} />
      </section>

      {/* Card 2 — Readiness Summary */}
      <section className="mt-6 rounded-lg border border-cc-border bg-white p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-cc-silver">
          Readiness Summary
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-cc-charcoal">{result.tier.summary}</p>
      </section>

      {/* Card 3 — Category Scores Table */}
      <section className="mt-6 rounded-lg border border-cc-border bg-white p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-cc-silver">
          Category Scores
        </h2>
        <div className="mt-4">
          <CategoryTable categoryScores={result.categoryScores} />
        </div>
      </section>

      {/* Card 4 — Weakest Areas */}
      <section className="mt-6 rounded-lg border border-cc-border bg-white p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-cc-silver">
          Weakest Areas
        </h2>
        <div className="mt-4 space-y-5">
          {weakest.map((c) => {
            const category = SCORECARD_CONFIG.categories.find((cat) => cat.id === c.categoryId)!;
            return (
              <div key={c.categoryId} className="border-b border-cc-border pb-5 last:border-0 last:pb-0">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-medium text-cc-navy">{c.categoryName}</h3>
                  <span className="text-sm text-cc-silver">{c.score} / 12</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-cc-charcoal">
                  {category.weakRecommendation}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Card 5 — Recommended Next Steps */}
      <section className="mt-6 rounded-lg border border-cc-border bg-white p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-cc-silver">
          Recommended Next Steps
        </h2>
        <ul className="mt-4 space-y-2">
          {result.tier.nextSteps.map((step, i) => (
            <li key={i} className="flex gap-2 text-[15px] leading-relaxed text-cc-charcoal">
              <span className="text-cc-gold">—</span>
              <span>{step}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Card 6 — CTA Buttons */}
      <section className="mt-6 rounded-lg border border-cc-border bg-white p-6 no-print">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-cc-silver">
          Recommended Next Step
        </h2>
        <div className="mt-4">
          <CTAButtons tier={result.tier} />
        </div>
      </section>

      {/* Card 7 — Print / Save */}
      <section className="mt-6 rounded-lg border border-cc-border bg-white p-6 no-print">
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handlePrint}
            className="flex-1 rounded-md border border-cc-navy px-5 py-3 text-sm font-medium text-cc-navy transition hover:bg-cc-navy/5"
          >
            Print / Save as PDF
          </button>
          {!submitted && !emailSent && (
            <button
              type="button"
              onClick={() => setShowEmailField(true)}
              className="flex-1 rounded-md border border-cc-border px-5 py-3 text-sm font-medium text-cc-charcoal transition hover:border-cc-silver"
            >
              Email Me My Results
            </button>
          )}
        </div>

        {!submitted && showEmailField && !emailSent && (
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="flex-1 rounded-md border border-cc-border px-3.5 py-2.5 text-sm outline-none focus:border-cc-gold"
            />
            <button
              type="button"
              onClick={handleEmailSubmit}
              className="rounded-md bg-cc-navy px-5 py-2.5 text-sm font-medium text-white transition hover:brightness-110"
            >
              Send
            </button>
          </div>
        )}

        {emailSent && (
          <p className="mt-3 text-sm text-cc-success">Your results will be sent to {email}.</p>
        )}
      </section>

      <p className="mt-8 text-center text-xs leading-relaxed text-cc-silver">
        {SCORECARD_CONFIG.disclaimer}
      </p>
    </div>
  );
}
