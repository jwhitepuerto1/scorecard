import type { Category, CategoryStatusBand, ScoreTier, TierResult } from '../types/scorecard.types';

const categories: Category[] = [
  {
    id: 'sponsor_gp_credibility',
    number: 1,
    name: 'Sponsor / GP Credibility',
    questions: [
      { id: 'q1', text: 'Is the sponsor or GP track record clearly organized, current, and easy for investors to evaluate?' },
      { id: 'q2', text: 'Are prior projects, realized outcomes, exits, refinances, distributions, or operating results presented in a clear and supportable way?' },
      { id: 'q3', text: 'Is the sponsor / GP bio written from an investor-underwriting perspective rather than as a generic biography?' },
      { id: 'q4', text: 'Are roles, responsibilities, decision authority, and key team qualifications clear?' },
    ],
    weakRecommendation:
      'Prepare a stronger sponsor credibility package: sponsor bio, track record summary, project history, role clarity, and supportable performance history.',
  },
  {
    id: 'offer_structure_terms',
    number: 2,
    name: 'Offer Structure & Terms',
    questions: [
      { id: 'q5', text: 'Are the offering terms clearly defined, including minimum investment, target raise, use of proceeds, investor class, economics, fees, and timing?' },
      { id: 'q6', text: 'Can the sponsor explain why the capital structure fits the asset, project stage, risk profile, and investor return expectations?' },
      { id: 'q7', text: 'Are investor rights, distributions, preferred return, promote, fees, and sponsor alignment easy to understand?' },
      { id: 'q8', text: 'Has counsel reviewed or prepared the legal structure, subscription process, and securities offering path?' },
    ],
    weakRecommendation:
      'Clarify the offer architecture before outreach expands. Investors need to understand economics, rights, fees, structure, use of proceeds, and alignment quickly.',
  },
  {
    id: 'investor_fit_targeting',
    number: 3,
    name: 'Investor-Fit Targeting',
    questions: [
      { id: 'q9', text: 'Is the target investor profile clearly defined by mandate, check size, geography, risk tolerance, asset preference, and liquidity expectations?' },
      { id: 'q10', text: 'Is the outreach list segmented by investor type, such as HNW, family office, RIA, strategic investor, prior investor, or referral source?' },
      { id: 'q11', text: 'Has the sponsor identified which investors are most likely to fit this specific offering, rather than simply contacting anyone with capital?' },
      { id: 'q12', text: 'Are investor records organized with names, firms, emails, LinkedIn profiles, status, notes, and next action dates?' },
    ],
    weakRecommendation:
      'Rebuild the investor universe around fit, not volume. Segment by investor type, check size, geography, mandate, asset preference, and liquidity expectations.',
  },
  {
    id: 'liquidity_exit_logic',
    number: 4,
    name: 'Liquidity / Exit Logic',
    questions: [
      { id: 'q13', text: 'Can the sponsor clearly explain how investors may get paid through distributions, refinance, sale, buyback, or other defined liquidity path?' },
      { id: 'q14', text: 'Are projected returns connected to realistic assumptions rather than unsupported optimism?' },
      { id: 'q15', text: 'Are timing, hold period, refinancing assumptions, sale assumptions, and exit risks explained clearly?' },
      { id: 'q16', text: 'Does the sponsor have a credible Plan A and Plan B for investor liquidity or return realization?' },
    ],
    weakRecommendation:
      'Build a clear Liquidity Map. Investors need to understand how they may get paid through distributions, refinance, sale, buyback, or other defined return path.',
  },
  {
    id: 'investor_materials',
    number: 5,
    name: 'Investor Materials',
    questions: [
      { id: 'q17', text: 'Is there a complete investor-facing package, including executive summary, deck or presentation, offer overview, sponsor background, project summary, and terms overview?' },
      { id: 'q18', text: 'Do the investor materials tell one consistent story across numbers, terms, market, risk, use of proceeds, sponsor credibility, and return logic?' },
      { id: 'q19', text: 'Are the materials written for investor evaluation, not just marketing appeal?' },
      { id: 'q20', text: 'Can a qualified investor understand the opportunity, risk, structure, economics, and next step within 10–15 minutes?' },
    ],
    weakRecommendation:
      'Rebuild the investor-facing package so the deck, executive summary, offer overview, numbers, terms, and sponsor story all support one consistent underwriting narrative.',
  },
  {
    id: 'data_room_readiness',
    number: 6,
    name: 'Data Room Readiness',
    questions: [
      { id: 'q21', text: 'Is there a clean data room or diligence folder with organized documents investors will expect to review?' },
      { id: 'q22', text: 'Are financials, budgets, project documents, legal documents, market support, sponsor documents, and offering materials organized and current?' },
      { id: 'q23', text: 'Is there a clear process for granting access, tracking interest, answering diligence questions, and keeping documents updated?' },
      { id: 'q24', text: 'Would the data room increase investor confidence, or would it create more questions and delays?' },
    ],
    weakRecommendation:
      'Organize a clean data room before driving more investor traffic. A weak data room often kills momentum after the first positive conversation.',
  },
  {
    id: 'outreach_messaging',
    number: 7,
    name: 'Outreach & Messaging',
    questions: [
      { id: 'q25', text: 'Is the outreach message short, specific, relevant, and tied to investor fit?' },
      { id: 'q26', text: "Does the outreach explain why this offering may fit the investor's mandate rather than simply announcing a raise?" },
      { id: 'q27', text: 'Are email, LinkedIn, referral, webinar, and follow-up messages aligned around the same investor narrative?' },
      { id: 'q28', text: 'Is the sponsor avoiding hype, urgency tricks, exaggerated return claims, and generic "great opportunity" language?' },
    ],
    weakRecommendation:
      'Rewrite outreach around investor fit and underwriteable proof. Avoid hype, generic claims, broad promises, and "great opportunity" language.',
  },
  {
    id: 'follow_up_discipline',
    number: 8,
    name: 'Follow-Up Discipline',
    questions: [
      { id: 'q29', text: 'Does every investor interaction have a defined next step, owner, date, and follow-up logic?' },
      { id: 'q30', text: 'Is follow-up based on proof, diligence progress, investor questions, or next-step clarity rather than "checking in"?' },
      { id: 'q31', text: 'Is investor response tracked by status, stage, objections, meeting activity, diligence activity, and commitment probability?' },
      { id: 'q32', text: 'Are stalled investors reactivated with relevant updates, not repeated generic outreach?' },
    ],
    weakRecommendation:
      'Install a structured follow-up cadence. Every investor should have a status, next action, date, objection notes, and follow-up logic.',
  },
  {
    id: 'soft_circle_closing',
    number: 9,
    name: 'Soft-Circle & Closing Process',
    questions: [
      { id: 'q33', text: 'Is there a clear process for moving investors from interest to diligence to soft-circle to subscription?' },
      { id: 'q34', text: 'Are soft-circle amounts, verbal indications, likely commitments, and confirmed commitments tracked separately?' },
      { id: 'q35', text: 'Is the subscription, accreditation/verification, wiring/payment, escrow, and onboarding process clear before investors are ready to move?' },
      { id: 'q36', text: 'Can the sponsor identify the specific friction points that are preventing interested investors from becoming committed investors?' },
    ],
    weakRecommendation:
      'Define the path from interest to diligence to soft-circle to subscription. Track soft interest separately from confirmed commitments.',
  },
];

const scoreTiers: ScoreTier[] = [
  { min: 90, max: 108, label: 'Ready to Scale Outreach', tier: 1 },
  { min: 72, max: 89, label: 'Mostly Ready, But Conversion Gaps May Remain', tier: 2 },
  { min: 54, max: 71, label: 'Raise Likely Stalling Due to Readiness Gaps', tier: 3 },
  { min: 0, max: 53, label: 'Rebuild Readiness Before Expanding Outreach', tier: 4 },
];

const categoryStatus: CategoryStatusBand[] = [
  { min: 10, max: 12, label: 'Strong', color: 'green' },
  { min: 7, max: 9, label: 'Adequate', color: 'amber' },
  { min: 4, max: 6, label: 'Weak', color: 'orange' },
  { min: 0, max: 3, label: 'Critical', color: 'red' },
];

const ctaLinks = {
  diagnostic: 'https://capitalcontext.online/diagnostic/',
  consultation: 'https://capitalcontext.online/consulation/',
  academy: 'https://capitalcontext.online/founders-academy/',
  ias: 'https://capitalcontext.online/investor-acquisition-system/',
  webinar: 'https://capitalcontext.online/webinar/',
  resources: 'https://capitalcontext.online/resources/',
};

const tierResults: TierResult[] = [
  {
    tier: 1,
    label: 'Ready to Scale Outreach',
    summary:
      'Your raise appears to have most of the core readiness areas in place. The next priority is execution discipline: investor-fit targeting, follow-up cadence, diligence tracking, and commitment conversion.',
    nextSteps: [
      'Tighten investor segmentation',
      'Expand outreach in controlled batches',
      'Track pipeline stage and commitment probability',
      'Use the Investor Pipeline Tracker',
      'Consider the Capital Readiness Diagnostic to confirm remaining gaps',
    ],
    primaryCta: { label: 'Take the Capital Readiness Diagnostic', href: ctaLinks.diagnostic },
    secondaryCta: { label: 'Download the Investor Pipeline Tracker', href: ctaLinks.resources },
  },
  {
    tier: 2,
    label: 'Mostly Ready, But Conversion Gaps May Remain',
    summary:
      'Your raise has several important readiness elements in place, but one or more gaps may slow investor conversion. These gaps often show up as investor silence, delayed diligence, vague interest, or soft commitments that do not close.',
    nextSteps: [
      'Review the weakest categories',
      'Tighten materials, liquidity logic, or follow-up process',
      'Use the CRE Raise Readiness Checklist',
      'Complete the full Capital Readiness Diagnostic',
      'Consider a Capital Readiness Review',
    ],
    primaryCta: { label: 'Complete the Capital Readiness Diagnostic', href: ctaLinks.diagnostic },
    secondaryCta: { label: 'Download the CRE Raise Readiness Checklist', href: ctaLinks.resources },
  },
  {
    tier: 3,
    label: 'Raise Likely Stalling Due to Readiness Gaps',
    summary:
      'Your score suggests that outreach may be premature or that current investor activity is being slowed by readiness gaps. More outreach alone is unlikely to fix the issue if the offer, materials, targeting, data room, liquidity logic, or follow-up process is not yet investor-ready.',
    nextSteps: [
      'Do not simply increase outreach volume',
      'Rebuild the weakest readiness areas first',
      'Clarify investor-fit targeting',
      'Tighten the offer and investor materials',
      'Use the Capital Readiness Diagnostic before expanding outreach',
    ],
    primaryCta: { label: 'Take the Capital Readiness Diagnostic', href: ctaLinks.diagnostic },
    secondaryCta: { label: 'Watch the Capital Readiness Webinar', href: ctaLinks.webinar },
  },
  {
    tier: 4,
    label: 'Rebuild Readiness Before Expanding Outreach',
    summary:
      'Your score suggests that the raise may not yet be ready for broad investor outreach. The priority should be rebuilding the offer structure, sponsor presentation, investor materials, data room, liquidity logic, and follow-up process before adding more investors to the pipeline.',
    nextSteps: [
      'Pause broad outreach',
      'Organize the offer and materials',
      'Build or update the data room',
      'Clarify liquidity and investor payout logic',
      'Complete the Capital Readiness Diagnostic',
      'Schedule a Capital Readiness Review if the raise is active',
    ],
    primaryCta: { label: 'Schedule a Capital Readiness Review', href: ctaLinks.consultation },
    secondaryCta: { label: 'Start with the Capital Raise Academy', href: ctaLinks.academy },
  },
];

export const SCORECARD_CONFIG = {
  meta: {
    title: 'CRE Raise Stall Scorecard',
    subtitle:
      'A fast self-assessment for sponsors, GPs, fund managers, and CRE developers whose investor outreach is not converting.',
    openingCopy:
      'Investor silence is rarely random. This scorecard helps identify whether the issue may be sponsor credibility, offer structure, investor fit, liquidity logic, materials, data room readiness, outreach, follow-up, or closing process.',
    estimatedMinutes: 5,
    questionCount: 36,
    categoryCount: 9,
  },
  mautic: {
    endpoint: import.meta.env.VITE_MAUTIC_URL || 'https://mautic-lmqt7-u58165.vm.elestio.app/form/submit',
    formId: import.meta.env.VITE_MAUTIC_FORM_ID || '4',
    formName: 'cre_raise_stall_scorecard',
  },
  scoring: {
    maxScore: 108,
    tiers: scoreTiers,
    categoryStatus,
  },
  categories,
  tierResults,
  ctaLinks,
  disclaimer:
    'This Scorecard is for educational and informational purposes only. It is not legal, financial, investment, tax, or securities advice. Scores are directional and do not determine whether any offering is suitable, compliant, or investment-ready. Sponsors, GPs, fund managers, and developers should consult qualified counsel and professional advisors before undertaking any securities offering or investor solicitation.',
};
