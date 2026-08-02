# Nivrelo Phase 2 Homepage — Build Package

Implements Build Brief v1.2 (09_Website Drive folder) in full: Hero, Value
Proposition, Workforce Showcase (corrected 6-agent set), the new
`/workforce` page, Workshop Demo, How It Works, Trust, and Final CTA.

## Two assumptions to verify before merging

I don't have access to the actual repo file tree, so two import paths are
guesses based on the `agents.ts` content pulled from Drive. **Confirm these
before running the build:**

1. **`@/data/agents`** — used in `WorkforceShowcase.tsx`,
   `app/workforce/page.tsx`, and `WorkforceWorkshopDemo.tsx` to import
   `featuredAgents`, `tier1`, `tier2`, `tier3`, and `agentsByCode`. If
   `agents.ts` actually lives at a different path (e.g. `@/lib/agents`),
   update the import statements — the exports themselves (confirmed from
   the live file) are: `agents`, `agentsByCode`, `tier1`, `tier2`, `tier3`,
   `featuredAgents`.

2. **`@/components/Footer`** — referenced in `app/page.tsx` but not
   rebuilt here since Footer is unchanged from Phase 1. Confirm the actual
   export name/path matches.

## What's new vs. Phase 1

- `app/page.tsx` — full rewrite, replaces the "Phase 1 — Foundation Live"
  placeholder
- `app/workforce/page.tsx` — brand new route, not present in Phase 1
- All files under `components/` — new for Phase 2

## Design decisions baked into this code (don't relitigate without a reason)

- **Section 3 agent set is Rachel, Archer, Blake, Felix, Darcy, Bex** —
  pulled from the codebase's own `featuredAgents` export, not the earlier
  drafted set (Rachel, Blake, Quinn, Bex, Darcy, Casey) from copy v1.0/v1.1.
  See copy v1.2 and Build Brief v1.1 for why this changed.
- **Hero logo mark is 112px**, up from an original 52px spec — was getting
  lost against the full-height hero. No mobile-specific override is coded
  yet; left as a judgment call per the build brief (consider ~72-80px under
  a ~480px breakpoint).
- **No stat callout in Trust section** — deliberately removed, don't
  re-add without a real metric and Lee's sign-off (failed the
  Constitutional Test as an unverifiable claim in copy v1.1).
- **Workshop Demo is scripted, not live** — SCRIPT array in
  `WorkforceWorkshopDemo.tsx` is a fixed sequence. Structured so Phase 3's
  real n8n wiring can swap in live responses without a full rewrite (the
  step/output shape is generic, not tied to hardcoded UI).
- **Tailwind classes use arbitrary-value syntax** (e.g. `py-[88px]`) where
  the design's exact pixel values didn't land on Tailwind's default spacing
  scale. This was caught and fixed during this build pass — worth a
  sense-check that nothing else was missed once this runs through the
  actual Tailwind compiler.

## Not included

- Phase 1 files (Footer, globals.css, layout.tsx, Supabase config) —
  unchanged, not touched by this package
- `/assessment` route — referenced by CTAs but not built; presumably
  already exists or is separate scope
- Real n8n wiring for the Workshop Demo — Phase 3

## QA pass — issues found and fixed before handoff

Ran this build through Quinn's 5-layer review before calling it done. Two
real defects were caught and fixed, not just cosmetic nitpicks:

1. **Typography didn't actually enforce Manrope vs. Inter.** Every heading
   had the right font *weight* (`font-extrabold`) but no explicit font
   *family* — meaning every heading would have silently rendered in
   whatever the default body font is, not Manrope, despite matching Brand
   Strategy v1.2 on paper. Fixed by adding explicit `font-['Manrope']` to
   all 13 section headings (h2/h3/h4) and `font-['Inter']` to the 2
   hero-level h1s (homepage Hero, /workforce page header). **This assumes
   both fonts are already loaded globally** (e.g. via `next/font` in the
   root layout) — if they're not, these classes won't do anything. Confirm
   Manrope is actually loaded somewhere in the app; Inter likely already is
   from Phase 1.

2. **Invalid Tailwind spacing classes** (`gap-4.5`, `py-22`, etc.) that
   don't exist in the default scale — would have silently applied zero
   spacing. Caught and converted to arbitrary-value syntax before this
   README was even written. See git history / diff if you want to see
   exactly what changed.

Also improved while in here (not bugs, but worth doing):
- Added `role="log"` / `aria-live="polite"` to the Workshop Demo chat
  region so screen readers announce new messages as they appear
- Marked the decorative traffic-light dots `aria-hidden` since the
  adjacent text already conveys the same status
- Removed an unnecessary `'use client'` directive from `Hero.tsx` — it
  uses no hooks itself; only the nested `LogoMark` needs the client
  boundary, and Next.js handles that fine without forcing the parent in too

## Still open — not fixed, flagged for Quinn/Blake judgment

- No mobile-specific override for the 112px logo mark — per earlier
  decision this is left as Blake/Darcy's call, not re-litigated here
- Haven't verified Manrope is actually loaded in the app — see point 1
  above, this is the one item that could make the Manrope fix a no-op if
  the font isn't registered anywhere
