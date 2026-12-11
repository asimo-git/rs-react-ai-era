# Decision log — Weather Dashboard (Task 1)

## 2026-12-08 — App + SearchBar: structure and state

- **Did:** Defined the UI structure (SearchBar, WeatherCard, SavedLocations). Implemented App
  (holds `WeatherParams | null`) and SearchBar (local `city` and `units` state; on submit it passes
  `{ city, units }` up to App). Added `types.ts`. Added accessible names to the form controls.
  Styling is vanilla CSS in a single file (draft by the assistant, adjusted by the student).
- **Options considered:** Context vs. passing props; lifting city/units into App right away vs.
  keeping them in the form until submit; clearing the fields after a search or not; a type guard vs.
  `as Units` for the select value; one or two empty-city checks; an object vs. primitive fields as
  `useEffect` dependencies.
- **Decision & justification:**
  - No Context: there are few components, so prop drilling won't happen.
  - city/units stay local to SearchBar; only the submitted value goes up to App.
  - Fields are not cleared after a search: the user can clear them if they want to.
  - `as Units` is kept: a type guard is possible but excessive in this context.
  - A single empty-city check is kept.
  - Effect dependencies will be `[weatherParams?.city, weatherParams?.units]` to avoid redundant requests.
  - Tests: Deferred by student. They will be written after the main functionality is done, when the
    whole picture is clear.
- **Concepts explained:** aria-label and role-based queries; object vs. primitive `useEffect` dependencies.
- **TODO:** remove the temporary `console.log`; decide how a repeated search with identical params
  should behave; `useState` vs. `useReducer` for the saved locations (SavedLocations deferred by the
  student); tests.
- **Skills used:** /review, /log-decision

## 2026-12-09 — API layer and fetch effect in App

- **Did:** Added two API functions: `getCoordinates` (Open-Meteo geocoding, first match only) and
  `getWeather` (current temperature + weather code in the chosen units). Both accept an AbortSignal
  and return typed responses (`GeocodingResult`, `ForecastResponse`).
- **Options considered:** Fetch effect location (App vs WeatherCard); custom hook vs inline effect;
  effect dependencies as `[city, units]` vs the whole `weatherParams` object; one state for
  weather/status/error vs separate ones.
- **Decision & justification:**
  - The effect lives in App and aborts the request in its cleanup (`controller.abort()`).
  - Dependency is `weatherParams` (revised from the earlier `[city, units]`): a repeated search for the
    same city after some time should refetch, because the weather may have changed.
  - No custom hook for now: behaviour is more explicit inside the component; will extract it if the
    component grows and gets hard to read.
  - Current weather is kept in a separate state together with its status and error.
  - First geocoding match is used; ambiguous city names are out of scope for the task.
- **Concepts explained:** Open-Meteo geocoding and forecast endpoints and response shapes; the WMO weather
  code table; AbortSignal passed to fetch.
- **TODO:** distinguish an aborted request from a real error in the effect; check StrictMode double
  invocation in the Network tab; remove the temporary `console.log`; `useState` vs `useReducer` for
  the saved locations; the student plans to change `weather.tempC` in `SavedLocation` — to be
  reconciled with the fixed shape in TASK.md; tests (deferred).
- **Skills used:** /explain, /review

## 2026-12-09 — Current weather display and SavedLocations design

- **Did:** Finished the current-weather flow: `WeatherCard` renders a discriminated union
  (`idle | loading | success | error`); `SearchBar` receives `isLoading` instead of the whole status;
  `SavedLocation` got `units: Units` back; `tempC` was replaced by `WeatherData` with the display units.
  The course curator confirmed that the `SavedLocation` interface was an example and may be changed.
- **Options considered:** useState vs useReducer for the saved collection; where per-item requests
  live (one effect in the list vs an effect in every item); where persistence lives (inline vs a
  custom hook); buttons passed to `WeatherCard` as children vs hard-coded.
- **Decision & justification:**
  - `useReducer` for the saved locations: it groups the different actions on one collection.
  - The reducer is the source of truth; localStorage is read only on page load and written on every change.
  - A separate custom hook for localStorage.
  - Each item in `SavedLocations` fetches inside its own `useEffect`, so items stay independent.
  - Action buttons are passed to `WeatherCard` as children.
- **Concepts explained:** Per-item lifecycle state; abort vs real errors; open questions on effect
  dependencies, persisted `loading` status and relation between hook and reducer.
- **TODO:** answer the open questions (what moves an item into `loading`; what is persisted; how the
  hook and the reducer relate; where coordinates/units/id come from when saving); tests (deferred).
- **Skills used:** /review

## 2026-12-09 — Saved locations: persistence, per-item refetch, removal

- **Did:**
  - Added `useLocalStorage(key, initialValue, { validate, normalize })`. It reads the stored value
    lazily once on page load, validates it with a type guard, normalizes it, and writes it back on
    every change. Invalid or unreadable data falls back to the initial value.
  - Added `savedLocationsReducer` as a pure function (`ADD_LOCATION`, `REMOVE_LOCATION`,
    `REFETCH_START`, `REFETCH_SUCCESS`, `REFETCH_ERROR`) plus validation (`isSavedLocationsArray`)
    and `normalizeSavedLocations`, which resets a persisted `loading` status to `idle` and clears
    its error. App wires it as `dispatch`, a thin wrapper over the hook's setter using the
    functional-update form.
  - Added `SavedLocations` (list) and `SavedLocationItem`. Each item owns an effect that fetches
    when its status becomes `loading`, aborts in its cleanup, and ignores aborted requests.
    Refetch and Remove buttons are passed to `WeatherCard` as children.
  - `getWeather` now returns `WeatherData` through `toWeatherData`, so the knowledge of the API
    response fields lives in one place instead of App and each item.
  - `WeatherCard` takes a generic `WeatherCardData` so the same card renders both the current
    search result and a saved location. The current-weather flow was moved into `useCurrentWeather`.
  - "Save location" appears on a successful current result and dispatches `ADD_LOCATION`.
- **Options considered:** `useReducer` vs `useState` plus a pure reducer function for the saved
  collection; where the localStorage key lives (inside the hook vs a parameter); one effect in the
  list vs one effect per item; buttons as children of `WeatherCard` vs hard-coded buttons; where
  the API-response mapping lives; what to do with a persisted `loading` status.
- **Decision & justification:**
  - Revised the earlier `useReducer` decision: the collection uses `useState` inside
    `useLocalStorage` plus a pure reducer function. Student's reason: a separate `useReducer`
    would keep the list in two places and need an extra `useEffect` to sync them.
  - The key is a parameter of the hook, so it stays reusable.
  - Each saved item fetches in its own effect so items stay independent.
  - Persisted `loading` is normalized to `idle` on load, so no item is stuck loading after a reload.
  - The API-response mapping was moved into the service after review feedback about the duplicate;
    the student's own justification was not recorded.
- **Concepts explained:** the reducer as a pure state-transition function; why an effect keyed on
  `status === 'loading'` does not loop; abort vs real error in `catch`; type guards for data read
  from outside; what a lazy `useState` initializer does.
- **TODO:**
  - Decide how `ADD_LOCATION` should behave when the same location is saved again (it currently
    replaces the existing entry, including its units).
  - Decide whether saved items should refetch after a page reload or show the cached value; it
    currently shows the cache with its `fetchedAt` time.
  - `WeatherCardData` no longer rules out impossible states (success without data, error without
    a message).
  - Give each Refetch / Remove button and each card region a name tied to its city.
  - Error Boundary with a test trigger (decision point not yet discussed).
  - Tests for the reducer, the hook and the components (Deferred by student: after the main
    functionality).
- **Skills used:** /review

## 2026-12-10 — Error Boundary

- **Did:**
  - Added `ErrorBoundary`, a class component that uses `getDerivedStateFromError` to switch to a
    fallback UI. Errors are logged once, through React's default reporting of caught errors; the
    extra `console.error` in `componentDidCatch` was removed after the student noticed each error
    was logged twice.
  - Placed one boundary around `<main>` in `App` and a second one around `<App />` in `main.tsx`.
    The fallback message uses `role="alert"`.
  - Added `ErrorTestButton`: it sets state in the click handler and throws during the next render,
    so the boundary actually catches it (an error thrown directly from `onClick` would not be caught).
- **Options considered:** boundary placement (whole app / `<main>` / around each card / several
  boundaries per block); recovery (reload / reset the boundary / message only); logging (console
  only / message plus console / details shown in the UI).
- **Decision & justification:**
  - The simplest setup, because the task only requires demonstrating the boundary (fallback UI,
    test trigger, logging).
  - The outer boundary around `App` is a last resort on top of the one around `<main>`, so the
    solution does not look lazy.
  - Recovery is a "reload the page" message, with no reset button.
  - In a real application the student would design it differently: boundaries around individual
    cards so they stay independent.
- **Concepts explained:** which errors a boundary catches (render errors) and which it does not
  (event handlers, async code); why it must be a class component; render-time throw vs throw in a
  click handler.
- **TODO:** tests for the boundary (silence `console.error` in the test so the output stays clean);
  tests for the reducer, hook and components (Deferred by student until now: the main functionality
  is done); deploy and add the link to the PR description.
- **Skills used:** /options, /review

## 2026-12-10 — Tests

- **Did:**
  - Wrote tests for the components (`SearchBar`, `WeatherCard`, `SavedLocationItem`, `ErrorBoundary`),
    the hooks (`useLocalStorage`, `useCurrentWeather`), the pure logic (`savedLocationsReducer`,
    `isSavedLocationsArray`, `normalizeSavedLocations`), the service layer (`weather.ts`) and an
    integration test of `App` (search, then save the result into the saved list).
  - Mocked the network at the service boundary for component and hook tests, and stubbed the global
    `fetch` for the service tests; `localStorage` is cleared before each test, and `console.error`
    is silenced in the Error Boundary test.
  - After review, `SavedLocationItem` tests no longer mock `WeatherCard` and assert what the user
    sees instead of props passed to a child. Added tests that a non-loading item does not request
    weather and that Refetch is disabled while loading.
  - Coverage after the tests: 92.81% statements, 87.37% branches, 98.03% functions, 96.29% lines.
- **Options considered:** What to test first (components / hooks and pure logic / the whole app);
  mocking a child component vs rendering the real one; mocking the network at `fetch` vs at the
  service module; testing only through the UI vs also testing pure logic directly.
- **Decision & justification:**
  - Behaviour is what is visible to the user; implementation is anything that can change without
    changing the behaviour. Tests assert behaviour.
  - Started with components because they are closest to what the user sees and does. Such tests
    barely depend on the internal structure, so they survive refactoring, and a single component
    test exercises a lot of code at once, which gives coverage quickly and finds errors at the
    seams between pieces.
  - Pure logic (reducer, validators, hooks) is also tested directly, because its edge cases are
    expensive to reach through the UI.
  - `ADD_LOCATION` with an id that already exists replaces the stored entry (including its units).
    Kept as intentional and documented by tests in the reducer and in `useCurrentWeather`; the
    student's own justification is not recorded.
  - Tests were deferred earlier ("Deferred by student") until the main functionality was complete;
    that deferral is now resolved.
- **Concepts explained:** querying by role and accessible name; `renderHook` with changing props;
  stubbing `fetch` and `localStorage`; why an Error Boundary test must silence `console.error`;
  why a child component should not be mocked when it can be rendered for real.
- **TODO:** optional test for `ErrorTestButton` (click renders the fallback); run lint, format,
  build and the harness check; deploy the app and add the link to the PR description; open the PR
  into `functional-components`.
- **Skills used:** /review

## 2026-12-10 — Weather card visibility rules and visual polish

- **Did:**
  - `WeatherCard` shows weather data only in two cases: `success` (fresh data) and `idle` (cached
    data, shown together with its update time, e.g. after a page reload). While loading or after
    an error it shows only the city name and the status message.
  - Heading levels were adjusted: page title h1, "Saved Locations" h2, city names h3.
  - Reworked the stylesheet: a new colour palette (including the 2027 colour-of-the-year accent
    added by the student), a loading spinner on the loading line only, card entrance animation,
    reserved card height so the layout does not jump between states, and a responsive layout
    for narrow screens.
- **Options considered:** Keep showing the last known weather during a refetch and after an error
  vs show only fresh data; how a saved location in `idle` status (a `loading` one normalized after
  a page reload) should look.
- **Decision & justification:**
  - Show only fresh data during loading and after an error: the student's reason is that stale
    weather next to a loading indicator or an error is worse than nothing, because nobody needs
    old weather.
  - Show cached data in `idle` so that a restored saved location keeps its last known weather,
    labelled with its update time.
- **Concepts explained:** how `aria-busy` and `role="alert"` interact with the visible states;
  why a class on the loading line is more reliable than a selector on every paragraph in the card.
- **TODO:** a test for `idle` with cached weather (the card shows the stored data); the optional
  `ErrorTestButton` test; the page's heading structure (the current-weather card sits right under
  the h1, so the h2 level is skipped there).
- **Skills used:** None.
