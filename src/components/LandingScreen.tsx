import { SCORECARD_CONFIG } from '../config/scorecard.config';

interface LandingScreenProps {
  onStart: () => void;
}

export function LandingScreen({ onStart }: LandingScreenProps) {
  const { meta } = SCORECARD_CONFIG;

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-6 py-16 text-center sm:py-24">
      <p className="text-xs font-semibold uppercase tracking-widest text-cc-gold">Capital Context</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-cc-navy sm:text-4xl">
        {meta.title}
      </h1>
      <p className="mt-4 text-base text-cc-charcoal sm:text-lg">{meta.subtitle}</p>

      <p className="mt-8 text-[15px] leading-relaxed text-cc-charcoal sm:text-base">
        {meta.openingCopy}
      </p>

      <div className="mt-8 flex items-center gap-6 text-sm text-cc-silver">
        <span>{meta.questionCount} Questions</span>
        <span aria-hidden="true">|</span>
        <span>{meta.categoryCount} Categories</span>
        <span aria-hidden="true">|</span>
        <span>~{meta.estimatedMinutes} Minutes</span>
      </div>

      <button
        type="button"
        onClick={onStart}
        className="mt-10 w-full max-w-xs rounded-md bg-cc-gold px-8 py-4 text-base font-medium text-white transition hover:brightness-95 sm:w-auto"
      >
        Start the Scorecard
      </button>

      <p className="mt-6 max-w-md text-xs text-cc-silver">
        This scorecard is for informational purposes only and does not constitute legal, financial, or securities advice.
      </p>
    </div>
  );
}
