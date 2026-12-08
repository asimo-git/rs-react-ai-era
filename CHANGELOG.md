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
