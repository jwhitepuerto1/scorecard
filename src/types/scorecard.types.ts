export type AnswerValue = 0 | 1 | 2 | 3;

export interface Question {
  id: string;
  text: string;
}

export interface Category {
  id: string;
  number: number;
  name: string;
  questions: [Question, Question, Question, Question];
  weakRecommendation: string;
}

export interface CategoryStatusBand {
  min: number;
  max: number;
  label: 'Strong' | 'Adequate' | 'Weak' | 'Critical';
  color: 'green' | 'amber' | 'orange' | 'red';
}

export interface ScoreTier {
  min: number;
  max: number;
  label: string;
  tier: 1 | 2 | 3 | 4;
}

export interface TierResult {
  tier: 1 | 2 | 3 | 4;
  label: string;
  summary: string;
  nextSteps: string[];
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

export type Answers = Record<string, AnswerValue>;

export interface CategoryScore {
  categoryId: string;
  categoryName: string;
  categoryNumber: number;
  score: number;
  max: number;
  status: CategoryStatusBand;
}

export interface ScoringResult {
  totalScore: number;
  maxScore: number;
  percentage: number;
  tier: TierResult;
  categoryScores: CategoryScore[];
  weakestCategories: CategoryScore[];
}

export type RoleOption =
  | 'Sponsor'
  | 'GP'
  | 'Fund Manager'
  | 'CRE Developer'
  | 'Real Estate Operator'
  | 'Advisor / Referral Source'
  | 'Other';

export type RaiseTimingOption =
  | 'Active raise'
  | 'Next 90 days'
  | '3–12 months'
  | 'Researching / not sure';

export type TargetRaiseAmountOption =
  | 'Under $1M'
  | '$1M–$5M'
  | '$5M–$15M'
  | '$15M–$50M'
  | '$50M+';

export type AssetTypeOption =
  | 'Multifamily'
  | 'Industrial'
  | 'Hospitality'
  | 'Mixed-use'
  | 'Land / development'
  | 'Income-producing portfolio'
  | 'Fund / SPV'
  | 'Other';

export interface LeadCaptureData {
  firstName: string;
  lastName: string;
  email: string;
  company?: string;
  role: RoleOption | '';
  raiseTiming: RaiseTimingOption | '';
  targetRaiseAmount?: TargetRaiseAmountOption | '';
  assetType?: AssetTypeOption | '';
  website?: string; // honeypot
}

export type ScreenName = 'landing' | 'assessment' | 'leadCapture' | 'results';

export interface UTMParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
}
