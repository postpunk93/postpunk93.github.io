# Landing Copy Refresh Implementation Plan

> **For agentic workers:** Use `superpowers:executing-plans` for Native execution or `superpowers:subagent-driven-development` for Subagent-driven execution. Follow the selected workflow task by task.

**Goal:** Replace inaccurate and repetitive copy on both portfolio editions, show all eight editorial publications with correctly labelled public counters, and remove unsupported automation claims.

**Architecture:** Keep copy and work data in `src/content/`. Extend `Work` with optional per-item format, task, and metric label fields; render those fields in the shared proof and works components. Update page metadata and tests to match the runtime content without changing the existing visual system.

**Tech Stack:** React 19, TypeScript, Vite 8, Tailwind CSS 4, Vitest 5.

**Spec:** `docs/superpowers/specs/2026-12-07-landing-copy-refresh-design.md`

## Global Constraints

- Keep `/` and `/ai/` separate: do not mix editorial and automation evidence or copy.
- Preserve the existing design system, palette, page routing, favicons, contacts, and primary Telegram CTA.
- Do not show client names in visible copy, disclose private registration/subscription results, or promise the result of an individual article.
- Editor role and lead: `Редактор для IT и B2B` and `Пишу статьи под задачи бизнеса. Помогаю привлекать заявки, регистрации и подписки.`
- Automation role and lead: `AI-автоматизатор` and `Наблюдаю за работой команды, нахожу повторяющиеся задачи и собираю для них инструменты. Проверяю их вместе с коллегами, которые будут ими пользоваться.`
- Use the eight article counter snapshots dated `2026-12-07`; label Habr values `Охват и читатели` and VC values `Счётчик страницы`.
- Do not reintroduce “четыре лонгрида в месяц”, “4 ч → 10 мин”, or “5 дней → 4 дня”.
- Preserve user-edited tool metadata in `src/content/shared.ts`: `Python · Playwright`, `Python · ffmpeg · Claude`, and `Python · SQLite`.
- Do not finalize the process copy in this change; remove only the universal claim “Одна статья занимает примерно неделю” and use the qualified timing from the spec.
- Keep the listed verification commands: `npm test`, `npm run build`, and `npm run lint`.

## Review Focus

1. **Mixed publication metrics:** Habr and VC rows must show their own metric labels, not a shared “просмотры” unit. Pin with assertions for all eight rows in `src/App.test.tsx`.
2. **Featured publication repeated in the list:** The lead item must still show its format and task when it also appears in the hero. Pin in `src/App.test.tsx`.
3. **Tool rows without article counters:** Automation tools must not inherit article metric labels or a “просмотров” suffix. Pin in `src/App.test.tsx`.
4. **Long titles and descriptors on narrow screens:** Eight rows must wrap without horizontal overflow or a displaced counter at 320, 420, and 760 px. Verify the rendered pages at those widths.
5. **Client names and private outcomes:** Visible article descriptors must not add client names or private performance figures. Retain and update the content-level assertion in `src/content.test.ts`.

---

### Task 1: Update content types and approved copy

**Files:**
- Modify: `src/content/types.ts`
- Modify: `src/content/shared.ts`
- Modify: `src/content/editor.ts`
- Modify: `src/content/automation.ts`
- Test: `src/content.test.ts`
- Test: `src/content/shared.test.ts`

**Interfaces:**
- Produces `Work.format?: string`, `Work.task?: string`, and `Work.metricLabel?: string` for item-specific publication display.
- Makes `SiteContent.worksFoot` optional so the editor edition can drop its obsolete footer without rendering an empty sheet foot. Automation may continue to supply its current footer.
- Keeps existing `Work.meta` and `Work.summary` for tool metadata and descriptions.

- [ ] **Step 1: Update content tests first**

Update or rename the existing test `держит четыре публикации и три инструмента` to `держит восемь публикаций и три инструмента`, and update the existing content tests to assert:
- Eight editorial works in the spec’s order, with the exact URLs, rounded values, per-item format/task, and Habr/VC metric labels.
- Editor role and lead match the approved copy; section title is `Публикации` and its note is `Счётчики на 7 декабря 2026`.
- Automation lead matches the approved copy; tool values are `8 площадок`, `Сценарий → черновой таймлайн`, and `Поиск → отбор → черновики откликов`.
- Editor experience contains the editor and web-development roles but no ongoing Telegram-channel block; automation experience contains only the two approved periods and no generated-code claim.
- Existing contact, cross-link, process-step count, and no-client-name guarantees remain.
- Existing user-edited tool metadata is unchanged.

- [ ] **Step 2: Run the targeted content tests and confirm they fail**

Run: `npm test -- src/content.test.ts src/content/shared.test.ts`

Expected: FAIL because the current content has four stale article entries, outdated counters and tool values, and old copy.

- [ ] **Step 3: Extend the content model and update runtime data**

Add the optional `Work` fields above in `src/content/types.ts`. Update the eight text entries in `src/content/shared.ts` to match the approved table in the spec, including values `161K`, `128K`, `111K`, `29K`, `8.5K`, `9.7K`, `7.6K`, and `22K`. Use `Охват и читатели` for Habr and `Счётчик страницы` for VC. Preserve the existing three tool metadata strings while replacing their unverified values and updating the vacancy-hunter summary so it describes drafting, not sending, applications.

Update both edition files with the approved leads, role/section copy, experience, and qualified process timing. Do not rewrite process steps beyond the timing correction.

- [ ] **Step 4: Run the targeted content tests and confirm they pass**

Run: `npm test -- src/content.test.ts src/content/shared.test.ts`

Expected: PASS with all eight items, approved copy, preserved metadata, and no client names in visible content.

### Task 2: Render per-item publication details and responsive rows

**Files:**
- Modify: `src/components/Works.tsx`
- Modify: `src/components/Hero.tsx`
- Modify: `src/index.css`
- Test: `src/App.test.tsx`

**Interfaces:**
- Consumes the `Work.format`, `Work.task`, and `Work.metricLabel` fields from Task 1.
- Text works display title, format, task, source, value, and that item’s metric label.
- Tool works keep their summary and metadata and do not render an article metric label.

- [ ] **Step 1: Update page-rendering tests first**

Update `src/App.test.tsx` with tests such as `рендерит восемь публикаций с форматом, задачей и счётчиком` and `не показывает счётчики публикаций для инструментов`, asserting:
- Editor heading and works section use the approved role and `Публикации`.
- All eight article titles, format/task details, and counters render; Habr and VC labels are correct.
- The lead article retains format/task in the works list even though it is also featured.
- The hero proof uses the lead item’s format and metric label, with no stale “просмотров у лучшей статьи” copy.
- Automation cards show the three approved results and no article-view suffix or unsupported time comparison.
- Existing edition separation, CTA, section order, and cross-links remain intact.

- [ ] **Step 2: Run the targeted page test and confirm it fails**

Run: `npm test -- src/App.test.tsx`

Expected: FAIL on stale headings, metrics, and missing per-item information.

- [ ] **Step 3: Update the shared Works and Hero rendering**

In `Works.tsx`, replace the global `просмотры` heading with an edition-appropriate generic heading (`Показатель` for text, `Результат` for tools). Render format and task for every text item, display `metricLabel` with that item’s value, preserve tool summary/meta behavior, and render `worksFoot` only when supplied.

In `Hero.tsx`, derive the text proof mast/caption from the lead item’s `source`, `format`, and `metricLabel`. Remove hardcoded “просмотров у лучшей статьи”, “лонгрид”, and “на раскладку статьи” strings. Do not repeat the featured value in a second statement note; keep the existing role, CTA, and proof link.

- [ ] **Step 4: Repair narrow-screen ledger layout**

Update `src/index.css` so the row grid at `<=420px` remains compatible with the mobile row placement used at `<=760px`; remove the conflicting four-column override. Keep the existing visual tokens, type roles, and paper/mat styling. Allow long titles, format/task text, and metric labels to wrap without overlap.

- [ ] **Step 5: Run the targeted page test and confirm it passes**

Run: `npm test -- src/App.test.tsx`

Expected: PASS with per-item labels/details, correct automation proof, and no stale copy.

- [ ] **Step 6: Inspect both editions at desktop and narrow widths**

Run the app and inspect `/` and `/ai/` at 1440 px, 760 px, 420 px, and 320 px. Confirm the eight publication rows and counters remain readable, no row content overlaps, and neither edition has horizontal overflow.

### Task 3: Update page metadata and run full verification

**Files:**
- Modify: `index.html`
- Modify: `ai/index.html`
- Test: `src/pages.test.ts`
- Verify: all changed runtime, UI, and test files

- [ ] **Step 1: Update metadata tests first**

Update `src/pages.test.ts` with tests `использует актуальные метаданные редакторской версии` and `использует актуальные метаданные версии автоматизатора`. Assert editor `<title>` is `Александр Кузакин — редактор для IT и B2B`, its description contains the approved editor lead and no false counts, and the automation description contains the approved automation lead and no `4 ч → 10 мин`. Preserve edition attributes, colors, routes, and favicons.

- [ ] **Step 2: Run the targeted page metadata tests and confirm they fail**

Run: `npm test -- src/pages.test.ts`

Expected: FAIL on the old title and descriptions.

- [ ] **Step 3: Update HTML metadata**

Update only copy-related `<title>`, description, and Open Graph description text in `index.html` and `ai/index.html`. Set the editor title to `Александр Кузакин — редактор для IT и B2B`; use the approved editor lead for its description and OG description. Keep the existing automation title and use the approved automation lead for its description and OG description. Preserve theme colors, routes, and favicon references.

- [ ] **Step 4: Run the targeted page metadata tests and confirm they pass**

Run: `npm test -- src/pages.test.ts`

Expected: PASS; existing color, routing, edition, and favicon assertions remain unchanged.

- [ ] **Step 5: Run the full test suite, build, and linter**

Run: `npm test`

Expected: PASS with no failing tests.

Run: `npm run build`

Expected: TypeScript and Vite build complete successfully.

Run: `npm run lint`

Expected: no lint errors.

- [ ] **Step 6: Run the Impeccable detector on changed UI targets**

Run: `/home/alex/.config/opencode/skills/impeccable/scripts/impeccable detect --json src/components/Hero.tsx src/components/Works.tsx src/index.css index.html ai/index.html`

Expected: review every finding and address any issue relevant to the changed UI before reporting completion.
