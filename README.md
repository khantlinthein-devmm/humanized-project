# humanized-project

**Humanized** is a bilingual (Myanmar & English) global interfaith web platform built with Next.js, TypeScript, and Tailwind CSS. It highlights shared human virtues—compassion, peace, integrity, and forgiveness—across world faiths to foster mutual understanding and respectful coexistence.

## Pages
- **Home (`/`)** — Core message, mission summary, daily wisdom quote, and quick links
- **Common Teachings (`/teachings`)** — Side-by-side sacred teachings (32 passages across 4 topics & 4 faiths) with scripture sources and topic/faith filters
- **Faiths & Diversity (`/faiths`)** — Core values, respectful diversity notes, and everyday spiritual practices
- **About & Principles (`/about`)** — Mission statement, interfaith focus, and Principles of Dialogue
- **Join & Connect (`/join`)** — Community sign-up, feedback form (backed by `/api/join`), and upcoming features roadmap

## Getting Started

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000` in your browser.

### Optional Environment Variables (Vercel)
Copy `.env.example` to `.env.local` (or set in Vercel Project Settings):
- `NEXT_PUBLIC_SITE_URL` — Canonical URL for Open Graph metadata
- `FORMSPREE_ENDPOINT` — Formspree endpoint URL to forward `/join` form submissions

## Content Accuracy & Scriptural Verification
All religious teachings and scripture quotations are sensitive and presented with care:
- Every passage includes its source reference (chapter/verse/sutta) and a neutral reflection.
- Translations in Burmese and English should be periodically reviewed by qualified religious scholars or community practitioners.
- If you spot any inaccuracy in wording, attribution, or cultural context, please open an issue or submit feedback via `/join`.

## Contribution Guidelines
1. **Follow Principles of Dialogue**: Keep all contributions respectful, balanced, and non-sectarian—never rank or demean any faith.
2. **Cite Primary Sources**: Any new teaching added to `src/data/teachings.ts` must include both Burmese (`my`) and English (`en`) text along with a verified scripture reference.
3. **Verify Before Submitting**: Run `pnpm run build` to ensure TypeScript and Next.js checks pass cleanly.
