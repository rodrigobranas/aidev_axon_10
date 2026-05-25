---
status: completed
title: Add Backend Hourly Temperature Data
type: backend
complexity: high
dependencies: []
---

# Task 1: Add Backend Hourly Temperature Data

## Overview
Extend the backend weather report pipeline so every successful report can include current-day hourly temperatures. This task keeps the existing city and coordinate endpoints unchanged while adding provider request support, response types, normalization, and backend tests for complete and malformed hourly data.

<critical>
- ALWAYS READ the PRD and TechSpec before starting
- REFERENCE TECHSPEC for implementation details — do not duplicate here
- FOCUS ON "WHAT" — describe what needs to be accomplished, not how
- MINIMIZE CODE — show code only to illustrate current structure or problem areas
- TESTS REQUIRED — every task MUST include tests in deliverables
</critical>

<requirements>
- MUST add Open-Meteo hourly temperature request support through the existing backend client flow.
- MUST add backend `HourlyTemperature` and `WeatherReport.hourlyTemperatures` contracts using the project one-type-per-file convention.
- MUST normalize exactly 24 provider-local current-day hourly temperature records from midnight through 23:00.
- MUST filter hourly records by provider-local timestamp date rather than server or browser date.
- MUST return `hourlyTemperatures: []` when hourly provider arrays are missing, mismatched, short, malformed, or contain non-numeric temperatures.
- MUST preserve existing current-weather, seven-day forecast, business-error, and infrastructure-error behavior.
- MUST cover backend service and route behavior with automated tests and maintain at least 80% coverage.
</requirements>

## Subtasks
- [x] 1.1 Extend the backend Open-Meteo forecast contract to request and represent hourly temperature data.
- [x] 1.2 Add the backend hourly temperature response type and update the weather report contract.
- [x] 1.3 Add current-day hourly temperature normalization to the weather service.
- [x] 1.4 Update backend weather fixtures to include complete 24-hour hourly data.
- [x] 1.5 Add service tests for complete, extra-day, missing, mismatched, short, and non-numeric hourly data.
- [x] 1.6 Add route tests proving both report endpoints can return `hourlyTemperatures`.
- [x] 1.7 Verify backend build, tests, and coverage.

## Implementation Details
Modify the existing backend data flow described in the TechSpec "Implementation Design", "API Endpoints", and "Development Sequencing" sections. Keep endpoint paths unchanged and preserve the existing dependency-injected `OpenMeteoClient` pattern.

### Relevant Files
- `backend/src/data/openMeteoClient.ts` — Existing Open-Meteo forecast request builder that must include hourly temperature variables.
- `backend/src/services/weatherService.ts` — Existing weather normalization service that must add current-day hourly temperature normalization.
- `backend/src/services/types/OpenMeteoForecast.ts` — Provider forecast contract that must represent hourly arrays.
- `backend/src/services/types/WeatherReport.ts` — Backend API response contract that must include `hourlyTemperatures`.
- `backend/src/services/types/HourlyTemperature.ts` — New backend type file for normalized hourly temperature entries.
- `backend/src/test/weatherTestFixtures.ts` — Shared backend fixture source for complete provider hourly data.
- `backend/src/services/weatherService.test.ts` — Service-level tests for normalization and fallback behavior.
- `backend/src/routes/weatherRoutes.test.ts` — Route-level response shape tests.
- `.codex/rules/code-standards.md` — Code style requirements for naming, magic numbers, and shallow conditionals.
- `.codex/rules/test.md` — Test structure and coverage expectations.

### Dependent Files
- `frontend/src/types/weather/WeatherReport.ts` — Frontend contract will mirror the backend field in task 02.
- `frontend/src/test/weatherFixtures.ts` — Frontend fixtures will need the backend response field in task 02.
- `frontend/tests/e2e/weatherReportFixture.ts` — E2E API fixture will need the backend response field in task 02.

### Related ADRs
- [ADR-001: Interactive Full-Day Temperature Chart](adrs/adr-001.md) — Establishes the requirement for all 24 hours and exact inspection.
- [ADR-002: Native Hourly Temperature Data Flow](adrs/adr-002.md) — Defines the backend data-flow decision, empty-array fallback, and provider-local timestamp filtering.

## Deliverables
- Backend Open-Meteo requests include hourly temperature data.
- Backend `WeatherReport` responses include `hourlyTemperatures`.
- Backend normalization returns 24 provider-local current-day entries when complete data is available.
- Backend malformed-hourly scenarios degrade to `hourlyTemperatures: []` without failing valid current and daily data.
- Unit tests with 80%+ coverage **(REQUIRED)**
- Integration tests for city and coordinate weather report responses **(REQUIRED)**

## Tests
- Unit tests:
  - [x] City weather report with a complete provider forecast returns 24 hourly temperatures from `00:00` through `23:00`.
  - [x] Hourly provider data containing previous-day and next-day records returns only the 24 current-day records.
  - [x] Missing `hourly` object returns `hourlyTemperatures: []` while current and forecast data remain valid.
  - [x] Mismatched `hourly.time` and `hourly.temperature_2m` arrays return `hourlyTemperatures: []`.
  - [x] Short current-day hourly arrays return `hourlyTemperatures: []`.
  - [x] Non-numeric hourly temperature values return `hourlyTemperatures: []`.
  - [x] Existing malformed required current or daily data still maps to the existing infrastructure error.
- Integration tests:
  - [x] `GET /city-weather-reports?city=Berlin` returns a JSON body containing `hourlyTemperatures`.
  - [x] `GET /coordinate-weather-reports?latitude=52.52&longitude=13.41` returns a JSON body containing `hourlyTemperatures`.
- Test coverage target: >=80%
- All tests must pass

## Success Criteria
- All tests passing
- Test coverage >=80%
- Backend build succeeds.
- Existing backend endpoint paths and error status behavior remain unchanged.
- Valid hourly data produces exactly 24 normalized entries for the provider-local current day.
- Hourly-only provider data issues do not block current conditions or seven-day forecast responses.
