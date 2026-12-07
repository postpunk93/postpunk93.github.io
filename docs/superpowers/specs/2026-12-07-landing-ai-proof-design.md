# Landing AI Proof and Experience Separation

## Intent

Help desktop-first recruiters quickly understand what the lead AI tool does, while keeping project evidence separate from employment history. Preserve the two role-specific landing pages and their existing editorial-desk visual identity.

## Approaches

1. **Targeted refinement (selected):** Use the existing `article-layout` summary in the `/ai/` hero proof and avoid repeating that summary in the corresponding Works row. Remove the repository-list entry from `/ai/` Experience. Keep the existing Telegram-channel activity on `/`, but visually distinguish it from dated roles as ongoing activity. This addresses both selected priorities without changing section order or adding copy.
2. **Resume-first order:** Move Experience above Works on both pages and leave the AI tool summary in the Works list. This foregrounds employment history, but delays project proof and leaves the lead tool unexplained in the hero.

## Scope and constraints

- Audience: Russian-speaking recruiters and hiring managers scanning the portfolio for a specific role.
- Keep the page order, first-screen composition, role-coded palettes, typography, and content split between `/` and `/ai/`.
- Reuse existing text only; do not write or rewrite copy, add claims, or introduce shared content between editions.
- Focus on desktop. Do not redesign the mobile layout; retain responsive behavior.
- `/ai/` Experience should contain career roles, not duplicate its GitHub portfolio.
- `/` keeps the Telegram-channel activity, visually separated from dated employment entries without adding a new label.

## Implementation direction

- In the `/ai/` lead proof, show the existing `article-layout` summary beside its title and impact metric. Keep the tool in Works, but suppress its repeated summary there.
- Remove the “Три репозитория на GitHub” Experience item from automation content; retain the existing dated web-development and editor roles.
- Style the existing “сейчас” Telegram-channel row on the editor edition as ongoing activity, distinct from dated roles.
- Keep current information architecture and link behavior otherwise unchanged.

## Verification

- Add or update tests to check the hero summary appears only once on `/ai/`, the repository summary is absent from automation Experience, and the editor’s ongoing activity remains present and distinguishable.
- Run the existing test, lint, and production build checks.
- Inspect the desktop rendering and run the Impeccable layout scan; preserve mobile layout and check that the new experience distinction does not cause overflow.
