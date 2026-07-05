# CRE Raise Stall Scorecard

A self-assessment tool for Capital Context that helps CRE sponsors, GPs, fund managers, and
developers identify why investor outreach is not converting into diligence activity or funded
capital. 36 questions across 9 readiness categories, scored client-side, with a Mautic-connected
lead capture step and a printable results report.

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- No backend — all scoring runs client-side; lead data is posted directly to Mautic

## Getting Started

```bash
npm install
cp .env.example .env
npm run dev
```

## Environment Variables

| Variable | Purpose |
|---|---|
| `VITE_MAUTIC_URL` | Base Mautic form submission endpoint |
| `VITE_MAUTIC_FORM_ID` | Mautic form ID |

> **Note:** the original build spec referenced `REACT_APP_*` variable names (a Create React App
> convention). This project uses Vite, which only exposes client-side env vars prefixed
> `VITE_*`. The variable purposes and defaults are unchanged — only the prefix differs.

## Project Structure

```
/src/
  /components/       Screen and shared UI components
  /config/           scorecard.config.ts — all editable copy, scoring bands, tier content, CTAs
  /hooks/            useScorecard (scoring), useMautic (submission), useUTM (capture)
  /types/            Shared TypeScript types
  App.tsx            Screen state machine (landing → assessment → lead capture → results)
```

All question text, scoring thresholds, tier copy, and CTA links live in
[`src/config/scorecard.config.ts`](src/config/scorecard.config.ts) — edit that file to change
content without touching component logic.

## Scoring

- 9 categories × 4 questions, each scored 0–3 → category max 12, total max 108
- Category status: 10–12 Strong, 7–9 Adequate, 4–6 Weak, 0–3 Critical
- Total tiers: 90–108 Tier 1, 72–89 Tier 2, 54–71 Tier 3, 0–53 Tier 4
- Weakest 3 categories (by score, ascending) are surfaced on the results screen

## Build & Deploy

```bash
npm run build
```

Outputs a static bundle to `/dist`.

**Live at https://scorecard333.netlify.app/** — deployed via Netlify, auto-building from
[github.com/jwhitepuerto1/scorecard](https://github.com/jwhitepuerto1/scorecard) on every push to
`main`. `VITE_MAUTIC_URL` and `VITE_MAUTIC_FORM_ID` are set as Netlify environment variables (not
committed to the repo). See [EMBED.md](EMBED.md) for WordPress/Elementor iframe instructions.

## QA

See [QA-CHECKLIST.md](QA-CHECKLIST.md) before shipping changes.
