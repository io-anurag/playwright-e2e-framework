# Architecture & Test Creation Guide

## Overview

- Unified Playwright Test + TypeScript framework for UI and API.
- Strict TypeScript, SOLID-aligned separation: config, fixtures, pages, API clients, utilities, tests.
- CI-ready: GitHub Actions sample, HTML reporting, configurable artifacts (screenshots/video/trace).

## Layered Architecture

- **Configs (`src/config`)**: default + env overrides + env-var/CLI overrides. `loadConfig()` deep-merges and feeds Playwright.
- **Fixtures (`src/fixtures/test-fixtures.ts`)**: inject `config`, `homePage`, `apiContext`, `usersClient` into tests; single source of setup for UI and API.
- **Pages (`src/pages`)**: `BasePage` (navigation/title/url helpers), feature pages like `HomePage` use resilient locators.
- **API clients (`src/api`)**: `BaseApiClient` wraps `APIRequestContext`; domain client `UsersClient` adds typed methods.
- **Utils (`src/utils`)**: logger, waiters (explicit waits, no sleeps).
- **Tests (`tests/ui`, `tests/api`)**: sample specs show fixture usage and chaining.
- **Playwright runtime (`playwright.config.ts`)**: reporters, artifacts, projects (Chromium/Firefox/WebKit), timeouts, retries, workers.

```mermaid
graph TD
    Test["Spec (tests/ui)"] -->|uses| Fixture["Fixtures (test-fixtures.ts)"]
    Fixture -->|injects| Page["Page Objects (src/pages)"]
    Fixture -->|injects| API["API Clients (src/api)"]
    Fixture -->|injects| Config["Config (src/config)"]
    Page -->|uses| BasePage["BasePage"]
    API -->|uses| BaseAPI["BaseApiClient"]
    Config -->|loads| Env["Env Configs"]
```

## Configuration Model

1) Base: `src/config/default.ts`
2) Env override: `ENVIRONMENT=dev|qa|stage|prod` → `src/config/env.<env>.ts`
3) Env vars / CLI overrides (examples):
   - `UI_BASE_URL`, `API_BASE_URL`, `BROWSER`, `HEADLESS`, `RETRIES`, `WORKERS`
   - `ACTION_TIMEOUT`, `NAVIGATION_TIMEOUT`, `TEST_TIMEOUT`, `EXPECT_TIMEOUT`
   - `SCREENSHOTS=on|only-on-failure|off`, `TRACE=on|retain-on-failure|off`, `VIDEO=on|retain-on-failure|off`
   - `AUTH_TOKEN`, `LOG_LEVEL`

```mermaid
flowchart LR
    Default["Default (default.ts)"] -->|Merge| Env["Env Override (env.dev.ts)"]
    Env -->|Merge| CLI["CLI/Env Vars (process.env)"]
    CLI -->|Final| Final["Resolved Config"]
```

## Fixtures & Context

- `config` (worker scope) via `loadConfig()`
- `apiContext` (worker scope) uses `config.urls.apiBaseUrl`, optional auth headers.
- `usersClient` built on `apiContext`.
- `homePage` created per test with injected `page`.

## UI Testing Pattern

1) Use injected `homePage` (or your own page object) from fixtures.
2) Prefer role/text locators; avoid brittle CSS selectors.
3) Use explicit waits/helpers from `BasePage` and `waiters.ts`; avoid `page.waitForTimeout`.
4) Keep tests scenario-focused; push mechanics into page objects.

## API Testing Pattern

1) Use injected `usersClient` (or create new client) from fixtures.
2) Clients should be thin: build URL paths, call `get/post/put/delete`, and provide assertion helpers.
3) Share auth via `apiContext` (tokens/headers in config/env vars).
4) Chain flows: set up data via API, consume in UI tests if needed.

## Test Creation Guide

- **UI tests (recipe)**
  1. Create/extend a page object in `src/pages` with intent-based methods (no raw selectors in tests).
  2. If reusable, wire it via fixtures (`src/fixtures/test-fixtures.ts`) so tests get it injected.
  3. Add spec in `tests/ui`; import `{ test, expect }` from `src/fixtures/test-fixtures` to access fixtures.
  4. Use role/text locators; avoid sleeps; rely on `BasePage` helpers and `waiters.ts`.
  5. Keep assertions close to user value (titles, URLs, visible states, data shown).

- **API tests (recipe)**
  1. Add/extend a domain client in `src/api` (extend `BaseApiClient`); build path helpers there.
  2. Optionally expose it via fixtures for reuse; otherwise instantiate in the test using `apiContext`.
  3. Add spec in `tests/api`; import `{ test, expect }` from fixtures to get `apiContext`/clients.
  4. Use `assertSuccess` helpers; parse JSON via typed helpers; assert on status and payload shape.
  5. For chained flows (data setup for UI), create via API, then navigate UI and assert.

- **Data & configuration**
  - Drive endpoints/hosts via config/env vars, not literals in tests.
  - Use env vars for secrets/tokens; keep `.env` out of source control.
  - Prefer deterministic data (fixed fixtures) over random to reduce flakiness.

- **Structure & hygiene**
  - One scenario per test; short and isolated.
  - Name tests by user intent ("should purchase with valid card"), not mechanics.
  - Keep logs minimal; use `logger.debug` for optional detail.

## Artifacts & Reporting

- Configurable per env/CLI: screenshots, video, trace.
- HTML report at `reports/html` (emailable); artifacts at `reports/artifacts`.
- Open report: `npm run test:report` or `npx playwright show-report reports/html`.

## CI & Execution

- NPM scripts: `npm test` (all), `npm run test:ui`, `npm run test:api`, `npm run test:headed`, `npm run test:report`.
- GitHub Actions sample: `.github/workflows/ci.yml` installs deps/browsers, runs headless tests, uploads HTML report.
- Override env at runtime (examples):
  - `ENVIRONMENT=qa SCREENSHOTS=only-on-failure npx playwright test`
  - `HEADLESS=false TRACE=on npx playwright test tests/ui`
  - `API_BASE_URL=https://jsonplaceholder.typicode.com npx playwright test tests/api`

```mermaid
sequenceDiagram
    participant User
    participant Script as npm script
    participant Setup as cleanup & compile
    participant PW as Playwright
    participant Report as HTML Report
    
    User->>Script: npm test
    Script->>Setup: pretest (clean reports)
    Setup-->>Script: done
    Script->>PW: playwright test
    PW->>PW: Load Config & Fixtures
    PW->>PW: Run Tests (Parallel Workers)
    PW-->>User: Console Output
    PW->>Report: Generate Report
```

## Extensibility Checklist

- Add domain-specific clients under `src/api`; reuse `BaseApiClient`.
- Add new pages/components under `src/pages`; share cross-cutting helpers in `BasePage`.
- Extend fixtures when introducing new reusable objects (auth flows, data builders).
- Add lint/format hooks (ESLint/Prettier) as team policy.
- For secure APIs, wire tokens/headers in env configs; consider vault/secret store in CI.

## Quick Commands

- Install deps: `npm install && npx playwright install`
- Run all: `npm test`
- UI only: `npm run test:ui`
- API only: `npm run test:api`
- Show report: `npm run test:report`
