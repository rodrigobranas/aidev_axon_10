# Task 3.0: End-to-End Weather Flow

## Overview

Add deterministic browser-level coverage for the completed Weather Dashboard flow using the frontend and backend together, without depending on live Open-Meteo availability.

<skills>
### Conformance with Skills

- `create-tasks`: task structure, deliverables, success criteria, and test coverage expectations.
- `frontend-design`: E2E verification should confirm the implemented dashboard remains usable and visually coherent across key flows.
</skills>

<rules>
### Conformance with Rules

- `.codex/rules/code-standards.md`
- `.codex/rules/test.md`
- `.codex/rules/react.md`
- `.codex/rules/http.md`
- `.codex/rules/folder-structure.md`
- `DESIGN.md`
</rules>

<requirements>

- Add Playwright browser-level testing for the core weather dashboard workflows.
- Use deterministic fixtures, backend test mode, or request interception so E2E tests do not require live Open-Meteo responses.
- Cover successful city search from the user interface through visible current weather and seven forecast entries.
- Cover empty input validation without making a weather search request.
- Cover geolocation denial and confirm manual city search remains available.
- Include final project verification commands for lint, typecheck, build, backend unit/integration tests, frontend tests, and E2E tests.

</requirements>

## Subtasks

- [x] 3.1 Add Playwright configuration and scripts in the appropriate project location.
- [x] 3.2 Add deterministic weather fixtures or request interception for successful city weather responses.
- [x] 3.3 Add E2E coverage for searching a valid city and seeing current weather plus exactly seven forecast entries.
- [x] 3.4 Add E2E coverage for submitting empty input and seeing validation without a weather network search.
- [x] 3.5 Add E2E coverage for simulated geolocation denial and verify manual city search remains usable.
- [x] 3.6 Add documentation or package scripts for running the E2E suite consistently.
- [x] 3.7 Run final verification for lint, typecheck, build, unit tests, integration tests, and E2E tests.

## Implementation Details

Reference `tasks/prd-weather-dashboard/techspec.md` sections:

- `Testing Approach`
- `Development Sequencing`
- `Technical Dependencies`
- `Known Risks`
- `Conformance with Rules`

## Success Criteria

- E2E tests validate the highest-value user workflows without relying on live Open-Meteo availability.
- Empty validation is proven to happen client-side without triggering a weather search request.
- Geolocation denial is recoverable and does not block manual city search.
- The final verification command set gives developers a clear way to confirm backend, frontend, and browser-level behavior before delivery.
- E2E coverage protects the business goal that users can complete weather lookup flows in the integrated application.

## Task Tests

- [x] E2E test for successful valid city search with current weather and seven forecast entries.
- [x] E2E test for empty city validation without network search.
- [x] E2E test for geolocation denial with manual search still available.
- [x] Final verification run covering lint, typecheck, build, unit tests, integration tests, and E2E tests.

## Relevant Files

- `tasks/prd-weather-dashboard/prd.md`
- `tasks/prd-weather-dashboard/techspec.md`
- `frontend/playwright.config.ts`
- `frontend/tests/e2e/*`
- `frontend/package.json`
- `backend/package.json`
- `backend/src/index.ts`
- `frontend/src/App.tsx`
- `frontend/src/views/WeatherDashboardView.tsx`
- `frontend/src/services/weatherApi.ts`
