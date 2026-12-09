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
