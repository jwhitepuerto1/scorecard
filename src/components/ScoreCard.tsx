import type { ScoringResult } from '../types/scorecard.types';

const TIER_BADGE_STYLES: Record<number, string> = {
  1: 'bg-cc-success/10 text-cc-success border-cc-success/30',
  2: 'bg-cc-warning/10 text-cc-warning border-cc-warning/30',
  3: 'bg-orange-600/10 text-orange-700 border-orange-600/30',
  4: 'bg-cc-alert/10 text-cc-alert border-cc-alert/30',
};

interface ScoreCardProps {
  result: ScoringResult;
}

export function ScoreCard({ result }: ScoreCardProps) {
  return (
    <div className="text-center">
      <div className="text-5xl font-semibold tracking-tight text-cc-navy sm:text-6xl">
        {result.totalScore} <span className="text-2xl font-normal text-cc-silver sm:text-3xl">/ {result.maxScore}</span>
      </div>
      <div className="mt-1 text-lg text-cc-silver">{result.percentage}%</div>
      <div
        className={`mt-4 inline-block rounded-full border px-4 py-1.5 text-sm font-medium ${TIER_BADGE_STYLES[result.tier.tier]}`}
      >
        Tier {result.tier.tier}: {result.tier.label}
      </div>
    </div>
  );
}
