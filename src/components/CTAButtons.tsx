import { SCORECARD_CONFIG } from '../config/scorecard.config';
import type { TierResult } from '../types/scorecard.types';

interface CTAButtonsProps {
  tier: TierResult;
}

export function CTAButtons({ tier }: CTAButtonsProps) {
  return (
    <div className="no-print flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <a
          href={tier.primaryCta.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 rounded-md bg-cc-gold px-5 py-3 text-center text-sm font-medium text-white transition hover:brightness-95"
        >
          {tier.primaryCta.label}
        </a>
        <a
          href={tier.secondaryCta.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 rounded-md border border-cc-navy px-5 py-3 text-center text-sm font-medium text-cc-navy transition hover:bg-cc-navy/5"
        >
          {tier.secondaryCta.label}
        </a>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <a
          href={SCORECARD_CONFIG.ctaLinks.diagnostic}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md border border-cc-border px-4 py-2.5 text-center text-sm text-cc-charcoal transition hover:border-cc-gold hover:text-cc-navy"
        >
          Take the Capital Readiness Diagnostic
        </a>
        <a
          href={SCORECARD_CONFIG.ctaLinks.academy}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md border border-cc-border px-4 py-2.5 text-center text-sm text-cc-charcoal transition hover:border-cc-gold hover:text-cc-navy"
        >
          Access the Capital Raise Academy
        </a>
        <a
          href={SCORECARD_CONFIG.ctaLinks.consultation}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md border border-cc-border px-4 py-2.5 text-center text-sm text-cc-charcoal transition hover:border-cc-gold hover:text-cc-navy"
        >
          Schedule a Capital Readiness Review
        </a>
      </div>
    </div>
  );
}
