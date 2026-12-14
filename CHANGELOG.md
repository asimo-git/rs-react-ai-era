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
