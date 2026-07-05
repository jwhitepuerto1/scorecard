import { SCORECARD_CONFIG } from '../config/scorecard.config';
import type { LeadCaptureData, ScoringResult, UTMParams } from '../types/scorecard.types';

interface SubmitParams {
  lead: LeadCaptureData;
  result: ScoringResult;
  utm: UTMParams;
}

export function useMautic() {
  async function submit({ lead, result, utm }: SubmitParams): Promise<{ ok: boolean; honeypotTriggered: boolean }> {
    // Honeypot: if filled, silently discard but report success to the caller.
    if (lead.website) {
      return { ok: true, honeypotTriggered: true };
    }

    const categoryScoresJson = JSON.stringify(
      result.categoryScores.map((c) => ({ category: c.categoryName, score: c.score, status: c.status.label }))
    );

    const fields: Record<string, string> = {
      'mauticform[first_name]': lead.firstName,
      'mauticform[last_name]': lead.lastName,
      'mauticform[email]': lead.email,
      'mauticform[company_name]': lead.company ?? '',
      'mauticform[role]': lead.role,
      'mauticform[raise_timing]': lead.raiseTiming,
      'mauticform[target_raise_amount]': lead.targetRaiseAmount ?? '',
      'mauticform[asset_type]': lead.assetType ?? '',
      'mauticform[total_score]': String(result.totalScore),
      'mauticform[percentage_score]': String(result.percentage),
      'mauticform[tier]': `Tier ${result.tier.tier}: ${result.tier.label}`,
      'mauticform[weakest_category_1]': result.weakestCategories[0]?.categoryName ?? '',
      'mauticform[weakest_category_2]': result.weakestCategories[1]?.categoryName ?? '',
      'mauticform[weakest_category_3]': result.weakestCategories[2]?.categoryName ?? '',
      'mauticform[category_scores1]': categoryScoresJson,
      'mauticform[time_stamp]': new Date().toISOString(),
      'mauticform[source_page]': window.location.href,
      'mauticform[utm_source]': utm.utm_source ?? '',
      'mauticform[utm_medium]': utm.utm_medium ?? '',
      'mauticform[utm_campaign]': utm.utm_campaign ?? '',
      'mauticform[utm_content]': utm.utm_content ?? '',
      'mauticform[utm_term]': utm.utm_term ?? '',
      'mauticform[formId]': SCORECARD_CONFIG.mautic.formId,
      'mauticform[formName]': SCORECARD_CONFIG.mautic.formName,
      'mauticform[return]': '',
    };

    const body = new URLSearchParams(fields);
    const url = `${SCORECARD_CONFIG.mautic.endpoint}?formId=${SCORECARD_CONFIG.mautic.formId}`;

    try {
      await fetch(url, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      // no-cors responses are opaque; treat the request firing without throwing as success.
      return { ok: true, honeypotTriggered: false };
    } catch {
      return { ok: false, honeypotTriggered: false };
    }
  }

  return { submit };
}
