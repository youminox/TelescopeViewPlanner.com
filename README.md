# TelescopeViewPlanner.com

Interactive US English amateur astronomy platform with a live **Telescope Magnification, True Field of View (TFOV) & Celestial Apparent-Size Simulator**, 240 research-backed guides (`130` transactional hardware reviews/comparisons + `110` informational optical/observing guides), Vercel ISR drip-feed vault (`revalidate = 86400`), geolocation-aware Amazon Associates routing (`charlielingan-20` US / `charlielingan-21` ES), and an English AI optical chat connected to Supabase.

## Key Architecture
- **Framework:** Next.js 16 (App Router, Turbopack), TypeScript, Tailwind CSS v4, `server-only` data isolation (`src/lib/articles.ts`).
- **Interactive Simulator:** `src/components/TelescopeViewSimulator.tsx` + `src/data/telescopePresets.ts` (real Amazon telescope presets, aperture/focal/eyepiece/AFOV/Barlow/Bortle controls, live SVG eyepiece scaling across 6 celestial targets `01/06`–`06/06`).
- **ISR Drip-Feed Vault ($0 USD on Vercel):**
  - Day 1 active (`seoStatus: "indexed"`): **48 articles (20%)**, including all **20** flagship transactional articles with verified `< 100 KB` `.webp` photography across all 6 silo clusters (`>= 6` active per cluster).
  - Scheduled vault (`seoStatus: "vault"`): **192 articles (80%)**, released automatically day-by-day at **20% per month** (48 articles per 30-day window over 120 days) with `noindex, follow` prior to `releaseAt`.
  - Pause override via Vercel env var: `VAULT_PAUSE_UNTIL=YYYY-MM-DD` or `VAULT_DRIP_DISABLED=true`.

## Useful Commands
```bash
npm install
npm run build
npm run vault:status           # Inspect active vs scheduled vault counts
node scripts/manage_vault.mjs status --as-of 2027-02-15
node scripts/manage_vault.mjs release --count 5
npm run audit:plan             # Validate data/seo-plan.json anti-cannibalization
npm run audit:final            # Strict SEO, word-count & 20-image cap audit
```
