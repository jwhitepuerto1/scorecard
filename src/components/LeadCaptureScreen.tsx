import { useState, type FormEvent, type ReactNode } from 'react';
import type {
  AssetTypeOption,
  LeadCaptureData,
  RaiseTimingOption,
  RoleOption,
  TargetRaiseAmountOption,
} from '../types/scorecard.types';
import type { PrefilledIdentity } from '../hooks/useLeadIdentity';

const ROLE_OPTIONS: RoleOption[] = [
  'Sponsor',
  'GP',
  'Fund Manager',
  'CRE Developer',
  'Real Estate Operator',
  'Advisor / Referral Source',
  'Other',
];

const RAISE_TIMING_OPTIONS: RaiseTimingOption[] = [
  'Active raise',
  'Next 90 days',
  '3–12 months',
  'Researching / not sure',
];

const TARGET_RAISE_OPTIONS: TargetRaiseAmountOption[] = [
  'Under $1M',
  '$1M–$5M',
  '$5M–$15M',
  '$15M–$50M',
  '$50M+',
];

const ASSET_TYPE_OPTIONS: AssetTypeOption[] = [
  'Multifamily',
  'Industrial',
  'Hospitality',
  'Mixed-use',
  'Land / development',
  'Income-producing portfolio',
  'Fund / SPV',
  'Other',
];

const EMPTY_FORM: LeadCaptureData = {
  firstName: '',
  lastName: '',
  email: '',
  company: '',
  role: '',
  raiseTiming: '',
  targetRaiseAmount: '',
  assetType: '',
  website: '',
};

interface LeadCaptureScreenProps {
  onSubmit: (data: LeadCaptureData) => void;
  onSkip: () => void;
  prefilledIdentity?: PrefilledIdentity | null;
}

export function LeadCaptureScreen({ onSubmit, onSkip, prefilledIdentity }: LeadCaptureScreenProps) {
  const [form, setForm] = useState<LeadCaptureData>(() =>
    prefilledIdentity
      ? { ...EMPTY_FORM, firstName: prefilledIdentity.firstName, lastName: prefilledIdentity.lastName, email: prefilledIdentity.email }
      : EMPTY_FORM
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  function update<K extends keyof LeadCaptureData>(key: K, value: LeadCaptureData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function validate(): boolean {
    const next: Record<string, string> = {};
    if (!prefilledIdentity) {
      if (!form.firstName.trim()) next.firstName = 'First name is required.';
      if (!form.lastName.trim()) next.lastName = 'Last name is required.';
      if (!form.email.trim()) next.email = 'Email is required.';
      else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address.';
    }
    if (!form.role) next.role = 'Please select a role.';
    if (!form.raiseTiming) next.raiseTiming = 'Please select raise timing.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(form);
  }

  return (
    <div className="mx-auto max-w-xl px-6 py-10 sm:py-14">
      <h2 className="text-2xl font-semibold tracking-tight text-cc-navy">
        Get Your Full Scorecard Report
      </h2>
      <p className="mt-3 text-[15px] leading-relaxed text-cc-charcoal">
        {prefilledIdentity
          ? 'A few quick questions to receive your complete scorecard results, category breakdown, and recommended next steps. You may also view a summary without submitting.'
          : 'Enter your details below to receive your complete scorecard results, category breakdown, and recommended next steps. You may also view a summary without submitting.'}
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
        {/* Honeypot field — hidden from real users, bots tend to fill every field. */}
        <input
          type="text"
          name="website"
          value={form.website}
          onChange={(e) => update('website', e.target.value)}
          style={{ display: 'none' }}
          tabIndex={-1}
          autoComplete="off"
        />

        {prefilledIdentity ? (
          <div className="rounded-md border border-cc-border bg-cc-navy/[0.03] px-4 py-3 text-sm text-cc-charcoal">
            Continuing as <span className="font-medium text-cc-navy">{prefilledIdentity.firstName} {prefilledIdentity.lastName}</span> ({prefilledIdentity.email})
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label="First Name" required error={errors.firstName}>
                <input
                  type="text"
                  value={form.firstName}
                  onChange={(e) => update('firstName', e.target.value)}
                  className={inputClass(!!errors.firstName)}
                />
              </Field>

              <Field label="Last Name" required error={errors.lastName}>
                <input
                  type="text"
                  value={form.lastName}
                  onChange={(e) => update('lastName', e.target.value)}
                  className={inputClass(!!errors.lastName)}
                />
              </Field>
            </div>

            <Field label="Email" required error={errors.email}>
              <input
                type="email"
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                className={inputClass(!!errors.email)}
              />
            </Field>

            <Field label="Company">
              <input
                type="text"
                value={form.company}
                onChange={(e) => update('company', e.target.value)}
                className={inputClass(false)}
              />
            </Field>
          </>
        )}

        <Field label="Role" required error={errors.role}>
          <select
            value={form.role}
            onChange={(e) => update('role', e.target.value as RoleOption)}
            className={inputClass(!!errors.role)}
          >
            <option value="">Select...</option>
            {ROLE_OPTIONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Raise Timing" required error={errors.raiseTiming}>
          <select
            value={form.raiseTiming}
            onChange={(e) => update('raiseTiming', e.target.value as RaiseTimingOption)}
            className={inputClass(!!errors.raiseTiming)}
          >
            <option value="">Select...</option>
            {RAISE_TIMING_OPTIONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Target Raise Amount">
          <select
            value={form.targetRaiseAmount}
            onChange={(e) => update('targetRaiseAmount', e.target.value as TargetRaiseAmountOption)}
            className={inputClass(false)}
          >
            <option value="">Select...</option>
            {TARGET_RAISE_OPTIONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Asset / Offering Type">
          <select
            value={form.assetType}
            onChange={(e) => update('assetType', e.target.value as AssetTypeOption)}
            className={inputClass(false)}
          >
            <option value="">Select...</option>
            {ASSET_TYPE_OPTIONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </Field>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <button
            type="submit"
            className="flex-1 rounded-md bg-cc-gold px-6 py-3 text-sm font-medium text-white transition hover:brightness-95"
          >
            Submit and View Full Results
          </button>
          <button
            type="button"
            onClick={onSkip}
            className="flex-1 rounded-md border border-cc-border px-6 py-3 text-sm font-medium text-cc-charcoal transition hover:border-cc-silver"
          >
            View Summary Without Submitting
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-cc-navy">
        {label} {required && <span className="text-cc-alert">*</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-cc-alert">{error}</p>}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return `w-full rounded-md border px-3.5 py-2.5 text-sm text-cc-charcoal outline-none transition focus:border-cc-gold ${
    hasError ? 'border-cc-alert' : 'border-cc-border'
  }`;
}
