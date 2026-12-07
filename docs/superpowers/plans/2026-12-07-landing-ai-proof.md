# Landing AI Proof and Experience Separation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Clarify the lead AI tool on the automation landing page and keep project proof separate from career experience.

**Architecture:** Reuse `lead.summary` in the existing hero proof component and suppress only the matching summary in the Works row. Keep experience presentation data-driven with an explicit ongoing-activity marker; remove the repository-list entry from automation experience and style the editor's current activity separately.

**Tech Stack:** React 19, TypeScript, Vite, Vitest, Testing Library, CSS.

**Spec:** `docs/superpowers/specs/2026-12-07-landing-ai-proof-design.md`

## Global Constraints

- Keep the page order, first-screen composition, role-coded palettes, typography, and content split between `/` and `/ai/`.
- Reuse existing text only; do not write or rewrite copy, add claims, or introduce shared content between editions.
- Focus on desktop. Do not redesign the mobile layout; retain responsive behavior.

## Review Focus

- Editor lead has no summary: no empty or invented description appears in its hero proof. Test with the default edition and assert `.proof-summary` is absent.
- Automation lead summary is lengthy: it appears in the hero proof once, not again in the matching Works row. Test exact existing summary placement and absence from the lead ledger row.
- Non-leading automation projects retain their descriptions: the `video-factory` summary remains visible in Works. Assert it in the automation edition.
- Automation employment history excludes portfolio inventory but retains the two dated roles. Assert the repository entry is absent and both role entries remain.
- The editor's ongoing Telegram activity is distinct from dated employment, while dated roles remain ordinary rows. Assert the ongoing class on Telegram and its absence on a dated role.

---

### Task 1: Clarify proof and separate ongoing activity

**Files:**
- Modify: `src/App.test.tsx`
- Modify: `src/components/Hero.tsx`
- Modify: `src/components/Works.tsx`
- Modify: `src/components/Experience.tsx`
- Modify: `src/content/types.ts`
- Modify: `src/content/automation.ts`
- Modify: `src/content/editor.ts`
- Modify: `src/index.css`

**Interfaces:**
- `Hero` consumes the existing `lead: Work` from `useSite()`; render its optional `summary` only when present.
- `Works` consumes `lead` and `works` from `useSite()`; suppress a row summary only when `work.href === lead.href`.
- Extend `ExperienceItem` with optional `ongoing?: boolean`; `Experience` maps it to the `cv-row--ongoing` class. Set it only on the editor's existing Telegram-channel item.

- [ ] **Step 1: Add failing assertions in `src/App.test.tsx`**

  Add these tests:

  - `it('does not render a summary for the editor lead and separates current activity')`: assert `.proof-summary` is absent; the `.cv-row` containing `Telegram-каналы` has `cv-row--ongoing`; the row containing `Шеф-редактор` does not.
  - `it('places the automation lead summary in the proof, not its Works row')`: assert the exact existing `article-layout` summary is inside `.proof` and absent inside the first `.ledger-row`.
  - `it('keeps secondary automation summaries and separates projects from experience')`: assert the `video-factory` summary remains visible; `Три репозитория на GitHub` is absent; `Восемь лет веб-разработки` and `Два года шеф-редактором` remain.

  Use `within()` from Testing Library for the proof/row-scoped assertions.

- [ ] **Step 2: Run the focused test and confirm it fails**

  Run: `npm test -- src/App.test.tsx`
  Expected: FAIL on the new assertions because the hero does not render the summary, the repository row is still present, and no ongoing row class exists.

- [ ] **Step 3: Implement the lead summary placement**

  In `Hero.tsx`, render `lead.summary` as `.proof-summary` after the title when available. In `Works.tsx`, omit the summary only for the item whose `href` matches `lead.href`; preserve summaries for other works.

- [ ] **Step 4: Implement the experience distinction**

  In `types.ts`, add optional `ongoing?: boolean` to `ExperienceItem`. Set it on the editor's existing Telegram-channel entry in `editor.ts`. In `Experience.tsx`, add `cv-row--ongoing` only for marked items. Remove the “Три репозитория на GitHub” item from `automation.ts`.

- [ ] **Step 5: Style the proof summary and ongoing row**

  In `src/index.css`, give `.proof-summary` readable body-text styling consistent with the paper sheet. At the existing tablet grid breakpoint, keep it in the proof title column; retain natural flow in the current mobile flex layout. Distinguish `.cv-row--ongoing` from dated rows with spacing and the existing role accent token, without adding a label or changing other experience rows.

- [ ] **Step 6: Run the focused test and confirm it passes**

  Run: `npm test -- src/App.test.tsx`
  Expected: PASS, including assertions for both editions, optional summaries, retained secondary descriptions, and ongoing-row classification.

- [ ] **Step 7: Run project verification**

  Run: `npm test && npm run lint && npm run build`
  Expected: all tests pass, lint exits successfully, and TypeScript/Vite production build completes.

- [ ] **Step 8: Check layout quality**

  Run: `/home/alex/.config/opencode/skills/impeccable/scripts/impeccable detect --json --scope layout src/components/Hero.tsx src/components/Works.tsx src/components/Experience.tsx src/index.css`
  Expected: no unexplained layout findings. Inspect the desktop page at 1440×900 and confirm the proof summary fits without displacing its metric or open link; check that the existing mobile flow remains intact. If browser rendering is unavailable, report that limitation and verify the corresponding source/CSS rules instead.

- [ ] **Step 9: Commit the implementation**

  ```bash
  git add src/App.test.tsx src/components/Hero.tsx src/components/Works.tsx src/components/Experience.tsx src/content/types.ts src/content/automation.ts src/content/editor.ts src/index.css
  git commit -m "refine landing proof and experience sections"
  ```
