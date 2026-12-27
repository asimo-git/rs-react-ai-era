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

## 2026-12-23 — Cart store shape

- **Did:** Reworked `ProductCard` and `CardButtonBar` (quantity controls, live status, placeholder local state); store not written yet.
- **Options considered:** Cart item as id + quantity vs product copy; items as array vs object keyed by id; product list in a module vs in the store. Criteria: derived values, persisted data, add/decrease/zero handling, per-card subscription, store testing, types. Reading: `docs/state-management.md`, Zustand docs (updating state, TypeScript, testing).
- **Decision & justification:** A (id + quantity): "product data isn't duplicated, so prices and names in the cart never go stale". D (object by id): "items are found, updated and removed by key without searching, and duplicates are impossible". E (products in a plain module): "products don't change while the app runs, so the store has no reason to manage them". Totals and count are selectors over `items` and module prices; `localStorage` holds only ids and quantities; tests call actions via `getState()` and reset `items` and `localStorage` before each test.
- **Concepts explained:** Primitive selectors and re-renders; focus after removing an element.
- **TODO:** Decide `decrease` vs `remove` semantics; item order; validating persisted data; focus after removal; pass `id` to `CardButtonBar`.
- **Skills used:** /options

## 2026-12-24 — Cart store implementation

- **Did:** Student wrote `useCartStore` (Zustand + `persist`, `partialize` to `items`) with `addItem`, `decreaseItem`, `removeItem`, and `selectCount` / `selectTotal` selectors over the product module.
- **Options considered:** See "Cart store shape" entry; persistence via `persist` middleware.
- **Decision & justification:** Store holds only ids and quantities, "so that name and price are always taken from the current product list"; derived values are selectors; persistence via `persist`, as chosen earlier.
- **Concepts explained:** Persisted state is not validated by types; selectors returning primitives.
- **TODO:** Validation of rehydrated data; `version`/`migrate`; testing selectors independently of the real catalog; reset store and `localStorage` between tests; connect `CardButtonBar` to the store.
- **Skills used:** /review

## 2026-12-24 — Validation of persisted cart data

- **Did:** Student added rehydration validation to the cart store: `parseItems` with type guards, `merge` that keeps only known product ids with positive integer quantities, and `version: 1` with `migrate` that resets the cart.
- **Options considered:** Trusting persisted data vs validating on load; keeping or migrating old data on version change. Reading: Zustand persist docs (`merge`, `version`, `migrate`).
- **Decision & justification:** Validate on rehydration because "invalid ids and values are filtered out in merge"; on a version change the cart is reset to empty ("let it reset the cart on change").
- **Concepts explained:** Persisted data is `unknown` at runtime, so types do not protect it; `isInteger` vs `isSafeInteger`.
- **TODO:** Upper bound for quantity; verify behaviour with broken JSON and blocked storage; test `parseItems` via rehydration; decide how to test selectors independently of the real catalog; connect `CardButtonBar` to the store.
- **Skills used:** /review

## 2026-12-24 — Connecting the store to the UI

- **Did:** Switched quantity validation to `Number.isSafeInteger`; removed `selectCount`; header badge shows the number of distinct products in the cart; `CardButtonBar` now reads and updates the cart through `useCardCart` (per-item selector, add/decrease/remove, focus return to the main button after removal).
- **Options considered:** Count of distinct products vs total quantity in the header; where to handle removal at quantity 1 (store vs hook).
- **Decision & justification:** Header counts distinct products ("the header shows the number of items, not pieces"). Focus returns to the main button after removal via `ref.current?.focus()`: it changes no DOM structure, content or attributes, so it is not direct DOM manipulation under the task rules.
- **Concepts explained:** Primitive selectors; stable element positions with conditional siblings.
- **TODO:** Decide whether `focus()` via ref is acceptable under the DOM rule; announce removal; upper bound for quantity; tests for rehydration and selectors; move `useCardCart` to utils; flyout summary.
- **Skills used:** /review

## 2026-12-24 — Cart flyout

- **Did:** `CartFlyout` (native `popover="auto"` on a `<dialog>`, opened from the header via `popoverTarget`) shows line items, item count (pieces) and total; `selectCartItemsCount` restored.
- **Options considered:** Not discussed (declarative popover vs state-driven open/close).
- **Decision & justification:** Native popover attributes, so no DOM manipulation in code. Justification in the student's words still owed. The task text (Feature 4) requires "item count and totals" without defining the count, so the flyout shows pieces and the header badge shows distinct products.
- **Concepts explained:** Declarative popover invoker; jsdom limitation for popover tests.
- **TODO:** Share the flyout id between header and app; flyout tests (content via RTL, opening via Playwright).
- **Skills used:** /review

## 2026-12-24 — Router decision (open)

- **Did:** Nothing implemented; the app has a single view and the flyout sits outside the product list.
- **Options considered:** React Router, TanStack Router, or no router; criterion: what "persists across navigation" (Features 4 and 9) actually requires. Reading: `docs/router.md`.
- **Decision & justification:** Unresolved (not student's call) — the task text does not define which pages or navigation are required; the student asked the curators and has no answer yet.
- **Concepts explained:** None.
- **TODO:** Record the student's interpretation and its justification; name the E2E spec accordingly.

## 2026-12-25 — Cart store unit tests

- **Did:** Student wrote Vitest tests for `useCartStore`: actions (add, decrease, delete at zero, remove one product), selectors (empty cart, count and total) and persistence (only `items` saved, unknown ids skipped, invalid quantities skipped via rehydration).
- **Options considered:** Testing the store through `getState()` without rendering; resetting `items` and `localStorage` before each test. Reading: Zustand testing guide.
- **Decision & justification:** Store logic is tested without rendering by calling actions directly and rehydrating from `localStorage`, as decided earlier ("the store can be tested without rendering"). Expected totals are computed from catalog prices, not hardcoded.
- **Concepts explained:** Rehydration in tests; order of reset steps with `persist`.
- **TODO:** Tests for `Number.MAX_SAFE_INTEGER + 1`, version mismatch, non-object `items`, missing-id decrease/remove; component tests, theme context tests, flyout content test; check overall coverage with `pnpm coverage`.

## 2026-12-25 — Theme context unit tests

- **Did:** Student wrote Vitest + RTL tests for the theme: initial value (system dark, default light, saved theme preferred, invalid saved value ignored) and toggling (switch state, `data-theme` on `<html>`, `localStorage`).
- **Options considered:** Testing the theme through the rendered switch by role vs testing the context value directly.
- **Decision & justification:** Tests go through the rendered switch and assert user-visible state, matching the earlier choice to test behaviour rather than implementation. Justification in the student's words still owed.
- **Concepts explained:** Stubbing `matchMedia`; test isolation for global DOM state.
- **TODO:** Run `pnpm coverage`; component tests for card buttons and flyout; optional storage-error test.

## 2026-12-25 — Component test planning

- **Did:** Coverage run: 92.63% statements, 73.21% branches, threshold met; reviewed which branches are only executed by the smoke render. Listed behaviours worth testing for `CardButtonBar` and `CartFlyout` as Given/When/Then.
- **Options considered:** Behaviour through the real store vs mocking the store; unit tests (RTL) vs Playwright for popover opening.
- **Decision & justification:** Pending the student's choice of the first three tests.
- **Concepts explained:** Executed code vs verified behaviour; jsdom limits for the Popover API.
- **TODO:** Component tests for the card buttons and flyout; remaining store test cases; E2E journeys.
- **Skills used:** /test-ideas

## 2026-12-25 — CardButtonBar component tests

- **Did:** Student wrote Vitest + RTL tests for `CardButtonBar` with the real store: add / increase / decrease / remove flow with the live status, isolation between cards, quantity restored from `localStorage`, focus returning to the main button after "Remove" and after "Decrease" at quantity 1.
- **Options considered:** Real store vs mocked store; testing behaviour by role and accessible name vs implementation details (classes, structure). Reading: React Testing Library docs in `docs/README.md`.
- **Decision & justification:** The real store is used and elements are found by role and name, following the earlier choice to test user-visible behaviour. Justification in the student's words still owed.
- **Concepts explained:** Executed code vs verified behaviour; implicit `status` role of `<output>`.
- **TODO:** Assert that the first card changes in the isolation test; flyout and header badge tests; remaining store cases; E2E journeys; re-run `pnpm coverage`.
- **Skills used:** /test-ideas

## 2026-12-25 — CartFlyout component tests

- **Did:** Student wrote Vitest + RTL tests for `CartFlyout` with the real store: empty message, rows with per-line prices, items count and total, live update after a store action, unknown saved product ignored.
- **Options considered:** Real store vs mocked store; querying hidden popover content with `hidden: true`. Reading: React Testing Library docs in `docs/README.md`.
- **Decision & justification:** Real store, queries by role, expected values computed from catalog prices, following the earlier choice to test behaviour. Justification in the student's words still owed.
- **Concepts explained:** Accessibility-tree queries for closed popover content; `act` for store updates outside user events.
- **TODO:** Strengthen the live-update test; remove-item case; header badge test; re-run `pnpm coverage`; E2E journeys (add, change quantity, reload persistence, theme toggle, flyout opening).
- **Skills used:** /test-ideas

## 2026-12-27 — E2E tests (Playwright)

- **Did:** Student wrote Playwright specs: add a product, change quantity, remove a product, total in the cart summary (opened via the header button), cart persistence after reload, theme toggle and its persistence after reload.
- **Options considered:** Scope of journeys; whether to stub the network (no external API in this app, so nothing to stub); organisation with shared helpers and `beforeEach` rather than page objects. Reading: Playwright docs in `docs/README.md`.
- **Decision & justification:** Journeys follow the task text. The "persists across navigation" journey is not written: a curator confirmed that for a one-page app this requirement is not applicable, and persistence is covered by the reload specs. Justification for the structure in the student's words still owed.
- **Concepts explained:** Per-test browser context isolation; role-based locators.
- **TODO:** Pin `colorScheme` in the theme spec; run `pnpm e2e`; remove `example.spec.ts`; Context vs store rationale (Feature 6); deployment and asset paths; header badge test; re-run `pnpm coverage`.
- **Skills used:** /e2e-review

## 2026-12-27 — Context vs store rationale (Feature 6)

- **Did:** Wrote the written rationale for keeping the theme in Context and the cart in a Zustand store.
- **Options considered:** Context vs a global store for each piece of state. Criteria: how often the value changes, how many components read it, and whether consumers need only a part of it (selective subscription). Reading: `docs/context-api.md`.
- **Decision & justification:** The theme is in Context and the cart is in a Zustand store because their usage differs. Theme: changes rarely and is read by many components; Context fits distributing such a value through the tree, and extra re-renders on a theme change are not critical. Cart: changes often (add, remove, change quantity) and is read by different components that need different parts of the state. Context has no selective subscription: when the context value changes, its consumers re-render even if the part they need has not changed. Zustand lets a component subscribe only to the data or selector it needs, avoiding extra re-renders.
- **Concepts explained:** Selective subscription; why Context re-renders all consumers.
- **TODO:** Pin `colorScheme` in the theme E2E spec; run `pnpm e2e`; remove `e2e/example.spec.ts`; deployment, `base` and asset paths (`/card1.png`); optional header badge test.
