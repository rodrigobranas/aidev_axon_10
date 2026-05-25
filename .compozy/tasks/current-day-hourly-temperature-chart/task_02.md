---
status: completed
title: Add Frontend Hourly Weather Contract And Copy
type: frontend
complexity: medium
dependencies:
  - task_01
---

# Task 2: Add Frontend Hourly Weather Contract And Copy

## Overview
Prepare the frontend to consume the backend `hourlyTemperatures` field and localize chart copy before the chart UI is introduced. This task keeps rendering changes minimal while updating type contracts, fixtures, translation keys, and tests that prove the dashboard can carry the new data through existing flows.

<critical>
- ALWAYS READ the PRD and TechSpec before starting
- REFERENCE TECHSPEC for implementation details — do not duplicate here
- FOCUS ON "WHAT" — describe what needs to be accomplished, not how
- MINIMIZE CODE — show code only to illustrate current structure or problem areas
- TESTS REQUIRED — every task MUST include tests in deliverables
</critical>

<requirements>
- MUST add a frontend `HourlyTemperature` type and include `hourlyTemperatures` on `WeatherReport`.
- MUST export the new frontend hourly type through the existing weather type barrel.
- MUST update frontend unit and E2E fixtures to include 24 hourly temperature entries.
- MUST add English and Spanish translation keys for chart heading, summary, unavailable state, and exact hourly point labels.
- MUST keep existing weather API endpoints and frontend fetch behavior unchanged.
- SHOULD verify loaded weather data can switch units and language without triggering another weather request.
- MUST maintain at least 80% coverage for touched frontend code.
</requirements>

## Subtasks
- [x] 2.1 Add frontend hourly weather types and update the weather report contract.
- [x] 2.2 Update shared frontend weather fixtures with complete hourly temperature data.
- [x] 2.3 Add chart copy keys to English and Spanish weather translations.
- [x] 2.4 Extend dashboard copy construction with chart-specific labels and label builders.
- [x] 2.5 Update API, translation, and dashboard tests to cover the new contract and copy.
- [x] 2.6 Update E2E weather report fixtures to match the backend response shape.
- [x] 2.7 Verify frontend typecheck, lint, unit tests, and coverage for touched files.

## Implementation Details
Follow the TechSpec "Core Interfaces", "Impact Analysis", and "Testing Approach" sections. This task should not build the SVG chart; it should create the typed and localized surface that task 03 will render.

### Relevant Files
- `frontend/src/types/weather/WeatherReport.ts` — Frontend response contract that must include `hourlyTemperatures`.
- `frontend/src/types/weather/HourlyTemperature.ts` — New frontend type file for hourly temperature entries.
- `frontend/src/types/weather/index.ts` — Existing type barrel that must export the new hourly type.
- `frontend/src/constants/weatherTranslations.ts` — English and Spanish translation map requiring matching keys.
- `frontend/src/utils/weatherTranslation.ts` — Translation utility used by dashboard copy builders.
- `frontend/src/views/WeatherDashboardView.tsx` — Dashboard copy builder that should expose chart copy for task 03.
- `frontend/src/test/weatherFixtures.ts` — Unit-test fixture source that must include hourly data.
- `frontend/tests/e2e/weatherReportFixture.ts` — E2E API fixture that must include hourly data.
- `frontend/src/services/weatherApi.test.ts` — API client tests that should preserve payload fields.
- `frontend/src/views/WeatherDashboardView.test.tsx` — Dashboard tests for language/unit state continuity.
- `.codex/rules/react.md` — React component and TypeScript conventions.
- `.codex/rules/test.md` — Frontend test expectations.
- `DESIGN.md` — Dark Spotify-inspired design direction that future chart copy and layout must support.

### Dependent Files
- `frontend/src/components/weather/HourlyTemperatureChart.tsx` — Task 03 will consume the typed hourly data and chart copy.
- `frontend/src/components/weather/HourlyTemperatureChart.test.tsx` — Task 03 will test chart rendering and accessibility.
- `frontend/tests/e2e/weatherDashboard.spec.ts` — Task 03 will assert chart order, interaction, and responsive behavior.

### Related ADRs
- [ADR-001: Interactive Full-Day Temperature Chart](adrs/adr-001.md) — Requires exact hourly values and current-day chart labeling.
- [ADR-002: Native Hourly Temperature Data Flow](adrs/adr-002.md) — Requires mirrored frontend/backend contracts and local unit conversion.

## Deliverables
- Frontend weather types include `HourlyTemperature` and `WeatherReport.hourlyTemperatures`.
- Frontend unit and E2E fixtures include complete hourly temperature data.
- English and Spanish translations include chart heading, summary, unavailable message, and hourly point labels.
- Existing frontend fetch behavior remains unchanged and preserves backend payload fields.
- Unit tests with 80%+ coverage **(REQUIRED)**
- Integration tests for frontend weather API payload and dashboard copy behavior **(REQUIRED)**

## Tests
- Unit tests:
  - [x] Frontend weather fixtures expose 24 `hourlyTemperatures` entries.
  - [x] Weather API city response preserves `hourlyTemperatures` from backend JSON.
  - [x] Weather API coordinate response preserves `hourlyTemperatures` from backend JSON.
  - [x] English dashboard copy includes chart heading, summary, unavailable message, and point label builder.
  - [x] Spanish dashboard copy includes chart heading, summary, unavailable message, and point label builder.
  - [x] Unit selection still changes loaded weather state without another backend request.
- Integration tests:
  - [x] E2E weather report fixture includes `hourlyTemperatures` in the mocked backend response.
  - [x] Existing dashboard search flow still renders current conditions and seven-day forecast with the updated fixture.
- Test coverage target: >=80%
- All tests must pass

## Success Criteria
- All tests passing
- Test coverage >=80%
- Frontend typecheck and lint pass.
- Frontend weather contract mirrors the backend hourly field from task 01.
- Translation maps remain complete for both supported languages.
- No chart rendering dependency or direct third-party weather call is introduced.
