# Decision log — Mini-shop (Task 3)

## 2026-12-21 — State library and styling

- **Did:** Chose Zustand for the cart and Tailwind for styling; no code written yet.
- **Options considered:** Redux Toolkit vs Zustand (structure, subscriptions, immutability, tooling and persistence, testing, Task 4 pairing); reading: `docs/state-management.md`.
- **Decision & justification:** Zustand, because it fits the size of the task: the cart is the only shared state in the store, one file keeps data and actions together, no Provider, separate actions or dispatch, built-in `persist`, and the store can be tested without rendering. Tailwind, because "I don't want to spend much time on styles, it's more convenient for me".
- **Concepts explained:** How Redux Toolkit and Zustand are structured.
- **TODO:** Router decision; store shape.
- **Skills used:** /options

## 2026-12-21 — Header structure and theme state

- **Did:** Planned the header: title, cart button (no behaviour yet), theme switch.
- **Options considered:** Context vs store for the theme; reading: `docs/context-api.md`.
- **Decision & justification:** Theme lives in Context: "it's the standard; it is one value and one action, so a separate store would be excessive".
- **Concepts explained:** None.
- **TODO:** Expand the Context vs store rationale (Feature 6).

## 2026-12-21 — Header and theme implementation

- **Did:** Student wrote the header, cart button placeholder, theme context, provider, switch and base styles; review done.
- **Options considered:** Whether the theme should survive a reload.
- **Decision & justification:** Unresolved (not student's call) — theme persistence is implemented, but its reason has not been discussed yet.
- **Concepts explained:** None.
- **TODO:** Fix the smoke test; review accessibility and asset path findings; explain why the theme is persisted.
- **Skills used:** /review

## 2026-12-21 — Review fixes and theme persistence

- **Did:** Student wrapped the smoke test in `ThemeProvider`, guarded `localStorage` access with `try/catch`, and moved the header out of `<main>`.
- **Options considered:** Following the system theme vs keeping a saved theme for this site.
- **Decision & justification:** A manually chosen theme is saved for this site: it is "not connected to the system theme", and the site has no "system" option.
- **Concepts explained:** The difference between saving on first visit and saving only a manual choice.
- **TODO:** Confirm tests and lint pass; decide whether the first-visit save is intended; cart icon path, cart button accessible name, button hover styles.
- **Skills used:** /review

## 2026-12-22 — Product list markup review

- **Did:** Student wrote the product list markup (`ProductCard`, `CardButtonBar`) with a placeholder instead of cart state; review done.
- **Options considered:** None at this step; cart item shape is still open.
- **Decision & justification:** Unresolved (not student's call) — markup-only step, no design decision to record yet.
- **Concepts explained:** Visual hiding vs. accessibility tree; toggle button naming.
- **TODO:** Accessible name of the cart toggle; disclosure pattern for the price; contrast check; `alt` text; reduced motion; list semantics; asset paths for deployment; cart item shape.
- **Skills used:** /review, /a11y-review

## 2026-12-22 — Markup accessibility fixes

- **Did:** Student made the cart toggle name include its visible text, hid the collapsed price block from assistive tech, marked the image decorative, added reduced-motion variants, and passed `id` to `CardButtonBar`.
- **Options considered:** Toggle state via `aria-pressed` vs state in the button text; reading: ARIA button and disclosure patterns.
- **Decision & justification:** State carried by the visible button text with a visually hidden product name; justification in student's words still owed.
- **Concepts explained:** Label in name; visual vs accessibility-tree hiding.
- **TODO:** Link the price button to its panel; check hover colours on state buttons; asset paths for deployment; header cart button name; cart item shape.
- **Skills used:** /review, /a11y-review
