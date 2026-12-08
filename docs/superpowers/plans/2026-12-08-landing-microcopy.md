# Landing Microcopy Cleanup Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remove redundant microcopy from both landing editions and make remaining labels more useful without changing the page structure or its proof.

**Architecture:** Keep copy in the existing content modules and conditional rendering in the existing React components. Add rendering/content assertions first, then make the smallest component and copy changes that satisfy them.

**Tech Stack:** React, TypeScript, Vitest, Testing Library, Vite.

**Spec:** `docs/superpowers/specs/2026-12-08-landing-microcopy-design.md`

## Global Constraints

- Preserve one portfolio page per role: `/` for editor, `/ai/` for AI automation.
- The main conversion remains writing in Telegram.
- Keep the featured editor metric caption «Охват и читатели»; remove visible metric captions from publication-table rows but expose «Охват: [значение]» to assistive technology.
- Do not change work metrics, links, visual design, or accessibility text.
- Preserve existing user changes in `content/editor.md`, `src/content/editor.ts`, and `src/content.test.ts`; edit only relevant copy/assertions.

## Review Focus

- The editor table must show the «Охват» column heading and no per-row metric captions, while the hero proof retains its metric caption.
- The automation work table must keep its «Результат» heading and project data unchanged.
- Removing optional section notes must not leave blank header text elements.
- The profile name must remain available in the header and image alt text after visible repeats are removed.
- Both edition-specific availability and experience copy must render correctly; Telegram links and cross-links must remain intact.
- Both page descriptions must no longer include the removed city, while titles and role descriptions remain intact.

---

### Task 1: Pin the copy and rendering behavior

**Files:**
- Modify: `src/App.test.tsx`
- Modify: `src/content.test.ts`
- Modify: `src/pages.test.ts`

**Interfaces:**
- Consumes: Current `SiteContent`, `Profile`, and `Work` data.
- Produces: Regression tests for agreed microcopy and table rendering.

- [x] **Step 1: Add failing rendering assertions**

Assert that the editor table heading is «Охват», editor ledger rows do not render visible `.ledger-unit` captions but expose «Охват: [значение]» in their accessible names, the hero proof still renders «Охват и читатели», and the automation table retains «Результат».

- [x] **Step 2: Run the focused tests**

Run: `npm test -- --run src/App.test.tsx src/content.test.ts`
Expected: FAIL on the old heading, visible row captions, and old microcopy.

- [x] **Step 3: Add failing copy assertions**

Assert the new availability, dates/experience summary, and ETA; assert the removed location, redundant identity lines, and vague section notes are absent from rendered pages. Keep assertions for image alt text and both Telegram CTAs. Assert both metadata descriptions omit Tomsk.

- [x] **Step 4: Run the focused tests**

Run: `npm test -- --run src/App.test.tsx src/content.test.ts`
Expected: FAIL on the not-yet-updated copy and visible elements.

### Task 2: Update copy and render only useful labels

**Files:**
- Modify: `src/components/Header.tsx`
- Modify: `src/components/Hero.tsx`
- Modify: `src/components/Contacts.tsx`
- Modify: `src/components/Footer.tsx`
- Modify: `src/components/Works.tsx`
- Modify: `src/components/Process.tsx`
- Modify: `src/components/Experience.tsx`
- Modify: `src/index.css`
- Modify: `index.html`
- Modify: `ai/index.html`
- Modify: `src/content/types.ts`
- Modify: `src/content/index.ts`
- Modify: `src/content/shared.ts`
- Modify: `src/content/editor.ts`
- Modify: `src/content/automation.ts`
- Modify: `content/editor.md`

**Interfaces:**
- Consumes: Existing two-edition content configuration.
- Produces: The approved copy and rendering behavior, with no change to links or work data.

- [x] **Step 1: Implement the minimum component changes**

Remove visible repeated identity/location/status and the generic header stamp; remove now-unused location/year data; make optional section notes render only when nonempty; use «Охват» for the editor table heading and suppress metric captions in editor ledger rows. Preserve the photo print with a 13px bottom paper margin after its caption is removed.

- [x] **Step 2: Update content strings**

Apply the exact copy and removals in the approved design, including both metadata descriptions and removing the redundant duration from editor experience text. Keep the hero metric label, CTA repetitions, work metrics/links, and existing unrelated working-tree edits. Update only the process-time and experience-duration lines in `content/editor.md`; do not synchronize unrelated legacy copy.

- [x] **Step 3: Run focused tests**

Run: `npm test -- --run src/App.test.tsx src/content.test.ts src/pages.test.ts`
Expected: PASS.

### Task 3: Verify both editions

**Files:**
- No additional changes expected.

- [x] **Step 1: Run the complete test suite**

Run: `npm test`
Expected: All tests pass.

- [x] **Step 2: Run lint**

Run: `npm run lint`
Expected: Exit successfully.

- [x] **Step 3: Run the production build**

Run: `npm run build`
Expected: TypeScript and Vite build exit successfully.
