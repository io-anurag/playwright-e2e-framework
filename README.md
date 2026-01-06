# Playwright E2E Framework (UI + API)

Enterprise-grade end-to-end automation starter with Playwright Test + TypeScript. Unified layer for UI and API, multi-environment configs, artifacts, and CI-ready defaults.

## Project Layout

- `playwright.config.ts` — root Playwright settings (artifacts, reporters, projects).
- `src/config` — config hierarchy: default + environment overrides + CLI/env-variable overrides.
- `src/fixtures` — shared fixtures wiring pages, API clients, and config into tests.
- `src/pages` — page objects for UI flows.
- `src/api` — reusable API client layer built on `APIRequestContext`.
- `src/utils` — shared helpers (logger, waits).
- `tests/ui` — UI specs using the POM.
- `tests/api` — API specs using typed clients.
- `.github/workflows/ci.yml` — GitHub Actions example with headless CI defaults.

## Configuration Model

1. **Base**: `src/config/default.ts`
2. **Environment override**: `ENVIRONMENT=dev|qa|stage|prod` maps to `src/config/env.<env>.ts`
3. **CLI/env overrides**: env vars take precedence (examples below)

Supported env vars:
`ENVIRONMENT`, `UI_BASE_URL`, `API_BASE_URL`, `BROWSER`, `HEADLESS`, `RETRIES`, `WORKERS`, `ACTION_TIMEOUT`, `NAVIGATION_TIMEOUT`, `TEST_TIMEOUT`, `EXPECT_TIMEOUT`, `SCREENSHOTS`, `TRACE`, `VIDEO`, `AUTH_TOKEN`, `LOG_LEVEL`.

Artifact modes:

- `SCREENSHOTS=on|only-on-failure|off`
- `TRACE=on|retain-on-failure|off`
- `VIDEO=on|retain-on-failure|off`

## Install

```bash
npm install
npx playwright install
```

## Run Tests

- All tests: `npm test`
- UI only: `npm run test:ui`
- API only: `npm run test:api`
- Headed: `npm run test:headed`
- Show HTML report: `npm run test:report`

### Examples with overrides

```bash
ENVIRONMENT=qa SCREENSHOTS=only-on-failure npx playwright test
HEADLESS=false BROWSER=chromium TRACE=on npx playwright test tests/ui
API_BASE_URL=https://jsonplaceholder.typicode.com npx playwright test tests/api
```

## Samples

- **UI**: `tests/ui/sample-ui.spec.ts` uses `HomePage` POM to navigate docs and search.
- **API**: `tests/api/sample-api.spec.ts` uses `UsersClient` against JSONPlaceholder to fetch/list/create users.

## Reporting & Artifacts

- **Reporter**: `line` + Playwright `html` output under `reports/html` (emailable).
- **Artifacts directory**: `reports/artifacts` (screenshots, traces, videos per config).

## CI

`./.github/workflows/ci.yml` runs on push/PR to main with headless defaults, installs browsers, executes tests, and uploads the HTML report.

## Architectural Notes

- **Unified fixtures**: `src/fixtures/test-fixtures.ts` injects config, pages, and API clients so UI and API tests share setup.
- **Config hierarchy**: default → environment file → env vars; deep-merge avoids hard-coded values.
- **Extensible clients**: `BaseApiClient` centralizes HTTP calls; specific clients (e.g., `UsersClient`) add domain methods.
- **POM**: `BasePage` supplies common navigation/assert helpers; feature pages extend it.
- **Browser selection**: single project chosen from `config.browser.name` (chromium|firefox|webkit); override with `BROWSER` env var.
- **Reliability**: explicit waits (`waiters.ts`), no sleeps; sensible timeouts.

## Documentation

For a detailed guide on the architecture and how to create tests, please refer to the documentation:

[**Architecture & Test Creation Guide**](docs/architecture-and-test-guide.md)

- Quick test creation recipes for UI/API are inside the guide.

## Next Steps (optional)

- Add domain pages/clients for your app and wire auth in `src/config`.
- Integrate Allure or custom email step if you prefer non-Playwright reports.
- Add linting/formatting (ESLint/Prettier) for team standards.
