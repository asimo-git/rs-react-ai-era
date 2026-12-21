# Decision log — Character Catalog (Task 2)

## 2026-12-14 — Router choice

- **Did:** Chose the routing library (no code yet).
- **Options considered:** React Router, TanStack Router; compared route definition, search params typing, data loading, learning cost.
- **Decision & justification:** React Router: its features cover all task requirements, it is a mature ecosystem with great documentation, a lighter dependency, and good practice in type checking myself (TanStack takes that over).
- **Concepts explained:** Differences between the two routers.
- **TODO:** Install `react-router`.

## 2026-12-14 — React Router mode

- **Did:** Chose the router mode (no code yet).
- **Options considered:** Declarative mode, Data mode.
- **Decision & justification:** Data mode: it lets me manage loading and work with server requests.
- **Concepts explained:** Loaders and actions; loaders run in the browser in an SPA.
- **TODO:** Decide the URL schema.

## 2026-12-14 — URL schema, route tree and file structure

- **Did:** Drafted the route tree (root layout, nested detail route, 404), planned the file structure, renamed `App` to `Layout` and renamed its test accordingly.
- **Options considered:** Everything in the query string; `/:page/:id` with search in the query; mixed `/details/:id?page=2&search=rick`.
- **Decision & justification:** Mixed schema: the other two are inconvenient or do not meet the task requirements; this is the only one where every requirement is met with built-in React Router features, without manual workarounds.
- **Decision & justification (structure):** A page is a standalone screen. `Details` is a panel rendered only in the `CatalogPage` outlet and meaningless without it, so it lives next to its owner. `components/` is only for things shared by several pages.
- **Concepts explained:** Nested routes, `Outlet`.
- **TODO:** Implement the route tree and layout.

## 2026-12-14 — Base styles and header

- **Did:** AI drafted minimal vanilla CSS with color variables at the student's request; the student reworked it (removed unused page-specific classes, added `.flex-container`, `box-sizing` reset and transitions). The student built the header in `Layout` with `nav` and `NavLink`.
- **Options considered:** Styling: not part of the task requirements. Header links: `Link` vs `NavLink`.
- **Decision & justification:** Styling draft delegated to AI to stay focused on the task; minimal styles in a Rick and Morty palette, then adjusted by the student.
- **Decision & justification (links):** Chose `NavLink`. Justification still owed.
- **Concepts explained:** `NavLink` active class, semantic `nav`.
- **Decision & justification (links):** `NavLink`: it is semantically more correct, and I use it to style the active link.
- **Tests:** Wrapped the `Layout` smoke test in `MemoryRouter` so it does not fail; real tests will come later.
- **TODO:** Build the catalog page.

## 2026-12-14 — Catalog page plan

- **Did:** Planned the catalog page: `SearchBar`, card list with loading and error states, pagination, outlet for details.
- **Options considered:** Component state with fetching in components vs route loader with `useLoaderData`.
- **Decision & justification:** No component state; data is loaded via a loader, and search uses React Router `Form`, which changes the URL so the router reacts with a request. The URL is the single source of truth.
- **Concepts explained:** `useNavigation`, `HydrateFallback`, empty search response of the API.
- **TODO:** Loader and types, list, search, pagination.

## 2026-12-14 — Catalog loader and search

- **Did:** Added `catalogLoader` with types and a response type guard, redirect to a normalized `page`, and `SearchBar` based on React Router `Form`.
- **Options considered:** `return redirect` vs `throw redirect`.
- **Decision & justification:** `throw`, so the loader's return type does not change and there is no extra type to filter out; the function is simply interrupted.
- **Concepts explained:** `response.json()` returns `any`; remounting an input via `key`; `navigation.location`.
- **TODO:** Card list with loading and error states, pagination, `HydrateFallback` (after the list exists).
- **Skills used:** /review

## 2026-12-14 — Card list, search refinements

- **Did:** Added `CharactersList` with loading, error and empty states; moved search parameter parsing into pure helpers; `SearchBar` skips a submit when the query did not change (unless the last load failed).
- **Options considered:** Hooks next to the page vs a shared `hooks/` directory; nested ternary vs early returns/ifs for list states; where to parse search params.
- **Decision & justification:** Hooks live in `hooks/`: they are always kept in a separate directory so page folders are not cluttered. Nested ternary kept: it is the most compact option and reads better than many ifs. Search params parsing: pure helper functions. No request when the query is unchanged: the server should not be hit for the same data.
- **Concepts explained:** `useNavigation` vs location, `status` role for loading indicators, repeated parsing logic.
- **Skills used:** /review
- **TODO:** Pagination, `HydrateFallback`.

## 2026-12-14 — Pagination

- **Did:** Added `Pagination` with `Link`s, a page window helper, out-of-range page handling in the loader (redirect to the last page), pagination stays visible during loading; styles for the disabled state adjusted by the student.
- **Options considered:** Links vs buttons with navigation.
- **Decision & justification:** Links: the page lives in the URL, so `<Link>` gives opening in a new tab, history and accessibility without extra code.
- **Decision & justification (page window):** The last page is always reachable, so the user sees how many pages exist; page 1 appears only near the end of the list, so the user can jump back to the start from the last pages. It is not needed in the middle.
- **Decision & justification (paging closes details):** Changing the page closes the open details: this seems the more logical and expected behavior for the user.
- **Concepts explained:** `aria-disabled`, `aria-current`, API 404 on out-of-range pages.
- **Skills used:** /review
- **TODO:** Check an empty search combined with an out-of-range page, `HydrateFallback`, details route.

## 2026-12-14 — Details panel

- **Did:** Added `detailLoader` returning a promise and the `Details` panel rendered in the catalog outlet, with a loading indicator and a close link that keeps `page` and `search`; registered the details route with its loader. Made `isCharacter` check every field of the `Character` type.
- **Options considered:** Loader vs fetching inside the component; close via a `Link` vs `navigate(-1)`; how to keep the `Character` type and its runtime check consistent.
- **Decision & justification:** Loader that returns a promise, so the loading indicator can be shown in the component where it is more logical.
- **Decision & justification (close control):** `Link`: semantic, predictable, needs no handlers, and navigation works correctly.
- **Decision & justification (type guard):** The guard checks all fields of the type, so the type and the runtime check say the same thing; extra defensive checks were removed from the component. I do not want to rely 100% on the server response, so validation stays at the boundary.
- **Decision & justification (catalog loading approach):** Deferred by student — awaiting in the loader vs returning a promise (`Await` / `use`); revisit in the next commit.
- **Concepts explained:** Returning promises from loaders, `Suspense`, `Await`, type predicates.
- **Skills used:** /options, /review
- **TODO:** Loading indicator accessibility, focus after closing the details, catalog loading approach.

## 2026-12-16 — Route error handling

- **Did:** Added `ErrorPage` and two error boundaries: one around all routes inside the layout, one on the details route. Reworked the 404 page; removed the apostrophe from its text and the dash from the error title.
- **Options considered:** One boundary for everything; boundaries per route; wrapping the layout/header too.
- **Decision & justification:** Two boundaries: the details have their own request to the server, so an error there should not replace the whole page. The header is not wrapped by a boundary: it is only three lines of markup. The look of the error screens is fine as it is.
- **Concepts explained:** `errorElement` bubbling, `useRouteError`, `isRouteErrorResponse`; loaders here return errors as data, so boundaries catch render errors and thrown responses.
- **Skills used:** /review
- **TODO:** Tests for both boundaries (later, by student), catalog loading approach, loading indicator accessibility.

## 2026-12-16 — Catalog loading approach

- **Did:** Kept awaiting data in `catalogLoader`; added `HydrateFallback` with a loading indicator for the first load of the catalog route.
- **Options considered:** A) await in the loader, indicator from `useNavigation`; B) loader returns a promise, `Await` + `Suspense`; C) loader returns a promise, `use` + `Suspense`.
- **Decision & justification:** A. In B and C every consumer would have to wait for the promise itself (`Pagination` needs `totalPages`, `SearchBar` needs `error`), the redirect to the last page can only happen after the response, and there would be either no indicator or a separate skeleton, while I want to stay with minimal code. Having both loader styles (details use a promise, catalog awaits) is also fine for a learning project.
- **Concepts explained:** `HydrateFallback` vs `useNavigation` (initial load vs later navigations).
- **TODO:** Check the first-load behavior manually (header visible, no layout jump).

## 2026-12-17 — About page

- **Did:** Built the About page with author info, an about text, a skills list and links (portfolio, RS School React course); content is kept in constants at the top of the file. Fixed the apostrophe, removed the extra `nav` landmark around the links, added a new-tab note to the list label, set image dimensions and removed a duplicated skill.
- **Options considered:** None; there is no decision point for this page in the task.
- **Decision & justification:** n/a by design — no decision gate applies to static content.
- **Concepts explained:** Landmarks and `nav`, opening links in a new tab and accessibility.
- **Skills used:** /review
- **TODO:** None for this page.

## 2026-12-17 — Unit tests

- **Did:** Extracted `routes` from `router.tsx` for testing; wrote route-tree tests with mocked pages and loaders. Wrote loader tests with a stubbed `fetch` (page normalization and redirects, empty search, API errors, malformed response, detail not found) and component tests for `Pagination`, `Details`, `CatalogPage`, `CharactersList`, `SearchBar`, `CatalogHydrateFallback`, `AboutPage`, `ErrorPage` and `NotFoundPage` through a memory router with stub loaders; moved the interfaces into a types file. Replaced the mocked `useCatalogLoading` with a real router and a loader held by a gate, and added tests for the hook itself. Coverage: 86.95% statements, 78.07% branches.
- **Options considered:** Mocked components vs real components with a mocked network vs a mix; stubbing `fetch` vs MSW; tests next to the source vs a `tests` folder.
- **Decision & justification:** A mix. The router test only checks path → expected page and stays small, because the mocks live only there; pages are tested as real components through what the user sees and does, so refactoring components does not break the router test and a broken router is not masked by page behavior. MSW is not needed: there are only two endpoints.
- **Decision & justification (test location):** Tests live in a `tests` folder inside `CatalogPage`: with many files, the page folder stays cleaner. Justification still owed for why `Layout`, router and the other pages' tests stay next to the source.
- **Decision & justification (coverage):** Not every branch is covered on purpose: the goal is to meet the coverage threshold (80% statements), not to cover all logic.
- **Concepts explained:** `createMemoryRouter`, `RouterProvider`, what mocks hide, how to tell whether a test can actually fail, holding a loader to observe loading states.
- **Skills used:** /review
- **TODO:** Optionally cover the unchanged-search submit, the next arrow and the page window helper; check the About course link `href` in the test.

## 2026-12-17 — E2E tests: structure, search, pagination, details and 404

- **Did:** Wrote a mock API helper (`page.route`, deterministic dataset of 60 characters, 404 for empty results as in the real API) and E2E specs for search, pagination, details (open, close, direct link, unknown character) and the 404 page; removed the example smoke spec. Files: `details.spec.ts`, `not-found.spec.ts`, `pagination.spec.ts`, `search.spec.ts`, `mock-api.ts`.
- **Options considered:** Real API vs mocked API in E2E; page-object helpers vs inline selectors; one spec file per scenario vs one big file; which journeys to cover.
- **Decision & justification (structure):** One spec file per scenario, with a shared mock helper; the scenarios themselves are listed in the task, so there is nothing to choose there.
- **Decision & justification (mocked API):** Mocked: tests crashed because of too frequent requests to the real API. I should not test the server, that is not my responsibility; if it breaks the contract, the app shows a readable error, which is covered by unit tests of the loaders.
- **Concepts explained:** `page.route`, auto-waiting, strict mode, `aria-disabled` and actionability, why `toBeHidden` passes for missing elements.
- **Skills used:** /review
- **TODO:** Run `pnpm e2e` against the built app and report the result; optionally check page content in pagination, the details panel next to the list, and page preserved in the details links.

## 2026-12-18 — Deployment

- **Did:** Deployed the app to Vercel; added `vercel.json` with a rewrite of all routes to `index.html` (SPA fallback), so direct visits to nested URLs and reloads work.
- **Options considered:** Not a decision point in the task; the task only requires a deployed app with the SPA fallback.
- **Decision & justification:** Vercel, with the documented rewrite for Vite SPAs.
- **Concepts explained:** SPA fallback; static files are resolved before rewrites.
- **TODO:** Check direct visits to `/about`, an unknown route and `/details/1?page=2` on the live URL; add the live link to the PR description.

> **2026-12-18 — Note:** `CHANGELOG.md` was edited outside this session (`2026-12-18 — Deployment` entry added while `vercel.json` is currently empty on disk).

## 2026-12-18 — CSS polish and layout-shift prevention

- **Did:** Reserved square image dimensions (`aspect-ratio: 1`) on character cards and details in `src/index.css` to prevent layout shift while loading; merged the unused `.details-card` styles into `.details`, simplified the grid rule (`minmax(150px, 1fr)`), removed redundant `header` flex-wrap, grouped list resets, and added `position: relative` to `.catalog`.
- **Options considered:** Not a gated task requirement — styling was delegated to AI to keep focus on routing and tests.
- **Decision & justification:** Student requested minimal CSS fixes in `src/index.css` to reserve image sizes and trim unused rules without spending time on styling.
- **Concepts explained:** Layout shift prevention via `aspect-ratio: 1` and full-width grid items.
- **TODO:** Choose an approach for broken-image fallback before implementing it in components.

## 2026-12-18 — Broken-image fallback (`SafeImage`)

- **Did:** Added `SafeImage` (`src/components/SafeImage.tsx`) with unit tests (`SafeImage.test.tsx`), wired it into `CharactersList` and `Details`, and added `.image-fallback` styles in `src/index.css` preserving `aspect-ratio: 1`.
- **Options considered:** 1) `onError` swapping `src` to a fallback image/data-URI; 2) wrapper component with error state rendering a styled placeholder; 3) CSS-only without JS. Criteria: avoiding `onError` loops, resetting on `src` change, visual control/accessibility, and reuse across list and details.
- **Decision & justification:** Option 2 (`SafeImage`): it does not loop, needs no extra image file, gives full control over the styled text placeholder, and keeps the square proportions.
- **Concepts explained:** Tracking the failed `src` in state (`failedSrc === src`) so the fallback resets automatically when `src` changes without an effect; keeping `aria-hidden="true"` on decorative/redundant fallback text inside character links.
- **TODO:** Commit, verify direct nested URLs on the live Vercel deploy, and open the PR into `routing`.

## 2026-12-21 — Details polish and layout

- **Did:** Details no longer show `unknown` values (status, species, gender); the info line is omitted when nothing is left. Added a `SafeImage` component for the details image. Adjusted styles so the pagination stays at the bottom of the screen.
- **Options considered:** Showing the API values as they are vs hiding `unknown` ones.
- **Decision & justification:** Hide `unknown` values: they carry no information for the user and make the panel look noisy.
- **Concepts explained:** None.
- **TODO:** Re-run `pnpm test`, `pnpm lint`, `pnpm format` and `pnpm e2e` after the change.
