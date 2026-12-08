# Editor Process and Automation Results Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace premature editor ETAs with an estimate-after-scoping lead and shorten the automation table results to the agreed copy.

**Architecture:** Keep copy in the existing content modules. Update content and rendering assertions before changing runtime content; no component or CSS changes are expected.

**Tech Stack:** React, TypeScript, Vitest, Testing Library.

**Spec:** `docs/superpowers/specs/2026-12-08-editor-process-and-ai-results-design.md`

## Global Constraints

- Editor process lead: «Сначала оцениваю тему, объём и материалы. Срок и этапы согласуем до начала работы.»
- Automation results, in order: «Автовёрстка», «Черновой таймлайн», «Снял рутину».
- Preserve tool descriptions, URLs, summaries, layout, and accessible behavior.

## Review Focus

- The editor page no longer renders a fixed duration for article types; it tells readers that scope and timing are agreed before work begins.
- The automation results column renders the three concise labels without changing the explanatory summaries or links.
- Existing tests reflect the already-committed manual copy and experience ordering; no unrelated runtime copy is changed to satisfy stale assertions.

---

### Task 1: Update copy and pin expectations

**Files:**
- Modify: `src/content.test.ts`
- Modify: `src/App.test.tsx`
- Modify: `src/content/editor.ts`
- Modify: `src/content/shared.ts`

**Interfaces:**
- Consumes: Existing `SiteContent` and `Work` data.
- Produces: The agreed process lead and tool result values, with regression coverage.

- [x] **Step 1: Align stale assertions and pin the requested behavior**

  Update assertions that still expect pre-commit copy or ordering to match the committed content. Assert the exact new editor process lead and exact result values; assert the automation page renders «Автовёрстка», «Черновой таймлайн», and «Снял рутину».

- [x] **Step 2: Run focused tests and verify RED**

  Run: `npm test -- --run src/content.test.ts src/App.test.tsx`

  Expected: The pre-existing failures are gone; assertions for the new lead and result values fail because runtime content is unchanged.

- [x] **Step 3: Update runtime copy**

  Set `editor.process.lead` and the three `tools[].value` strings to the exact values in the spec. Leave all summaries and other content unchanged.

- [x] **Step 4: Run focused tests and verify GREEN**

  Run: `npm test -- --run src/content.test.ts src/App.test.tsx`

  Expected: PASS.

- [x] **Step 5: Run full verification**

  Run: `npm test`, `npm run lint`, and `npm run build`.

  Expected: All commands exit successfully.
