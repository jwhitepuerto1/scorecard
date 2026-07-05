import { useMemo } from 'react';
import type { UTMParams } from '../types/scorecard.types';

const UTM_KEYS: (keyof UTMParams)[] = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
];

export function useUTM(): UTMParams {
  return useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    const utm: UTMParams = {};
    for (const key of UTM_KEYS) {
      const value = params.get(key);
      if (value) utm[key] = value;
    }
    return utm;
  }, []);
}
