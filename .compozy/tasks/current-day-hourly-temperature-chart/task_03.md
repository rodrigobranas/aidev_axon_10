---
status: completed
title: Render Accessible Hourly Temperature Chart
type: frontend
complexity: high
dependencies:
  - task_02
---

# Task 3: Render Accessible Hourly Temperature Chart

## Overview
Render the current-day hourly temperature chart in the dashboard between current conditions and the seven-day forecast. The chart must use a dependency-free native SVG, support exact hourly inspection by keyboard and assistive technologies, respect unit and language changes, and remain readable on mobile and desktop.

<critical>
- ALWAYS READ the PRD and TechSpec before starting
- REFERENCE TECHSPEC for implementation details — do not duplicate here
- FOCUS ON "WHAT" — describe what needs to be accomplished, not how
- MINIMIZE CODE — show code only to illustrate current structure or problem areas
- TESTS REQUIRED — every task MUST include tests in deliverables
</critical>

<requirements>
- MUST render the hourly chart after `CurrentWeatherSummary` and before `ForecastList`.
- MUST show all 24 current-day hourly temperature values when data is available.
- MUST expose exact hourly values through keyboard-accessible and screen-reader-accessible labels.
- MUST use the active unit system and update metric/imperial values without refetching weather data.
- MUST update chart copy when switching between English and Spanish without refetching weather data.
- MUST show a clear non-blocking unavailable state when `hourlyTemperatures` is empty.
- MUST follow the existing dark, compact, Spotify-inspired dashboard visual language from `DESIGN.md`.
- MUST avoid adding a chart library or new runtime dependency.
- MUST maintain responsive layout without horizontal viewport overflow on mobile and desktop.
- MUST maintain at least 80% coverage for touched frontend code.
</requirements>

## Subtasks
- [x] 3.1 Create the hourly temperature chart component and any focused chart helper utilities needed to keep React components small.
- [x] 3.2 Render all 24 hourly values as a native SVG trend with sparse visual labels and exact accessible labels.
- [x] 3.3 Add the unavailable chart state for empty hourly data.
- [x] 3.4 Insert the chart into the dashboard result flow between current weather and forecast.
- [x] 3.5 Add component and view tests for accessibility, unit switching, language switching, and unavailable data.
- [x] 3.6 Update E2E tests for chart order, chart presence, unit switching, language switching, and mobile/desktop overflow.
- [x] 3.7 Verify frontend typecheck, lint, unit tests, coverage, build, and feasible E2E checks.

## Implementation Details
Follow the TechSpec "Component Overview", "Testing Approach", and "Technical Considerations" sections. Keep the SVG implementation focused and dependency-free, and split pure calculations into utilities only if needed to satisfy React component-size and readability standards.

### Relevant Files
- `frontend/src/components/weather/HourlyTemperatureChart.tsx` — New chart component that renders data, exact labels, focus targets, and unavailable state.
- `frontend/src/components/weather/HourlyTemperatureChart.test.tsx` — New component tests for chart behavior and accessibility.
- `frontend/src/views/WeatherDashboardView.tsx` — Existing dashboard flow where the chart must be inserted.
- `frontend/src/views/WeatherDashboardView.test.tsx` — View tests for section order, language, units, and unavailable state.
- `frontend/src/utils/weatherValueFormatter.ts` — Existing weather value formatter for metric and imperial temperature display.
- `frontend/src/utils/weatherUnitConversion.ts` — Existing unit conversion utilities used by value formatting.
- `frontend/src/constants/weatherTranslations.ts` — Chart copy keys added in task 02.
- `frontend/src/test/weatherFixtures.ts` — Unit-test fixture source with hourly data.
- `frontend/tests/e2e/weatherDashboard.spec.ts` — E2E dashboard flow, order, unit, language, and responsive assertions.
- `frontend/tests/e2e/weatherReportFixture.ts` — E2E mocked backend payload with hourly data.
- `.codex/rules/react.md` — React component size, functional component, and Tailwind requirements.
- `.codex/rules/test.md` — Test standards and coverage expectations.
- `DESIGN.md` — Required dark, compact, Spotify-inspired visual direction.

### Dependent Files
- `frontend/src/types/weather/HourlyTemperature.ts` — Data contract consumed by the chart.
- `frontend/src/types/weather/WeatherReport.ts` — Report field consumed by dashboard insertion.
- `frontend/src/components/weather/CurrentWeatherSummary.tsx` — Preceding dashboard section used for ordering tests.
- `frontend/src/components/weather/ForecastList.tsx` — Following dashboard section used for ordering tests.

### Related ADRs
- [ADR-001: Interactive Full-Day Temperature Chart](adrs/adr-001.md) — Defines the MVP chart interaction and exact-value requirements.
- [ADR-002: Native Hourly Temperature Data Flow](adrs/adr-002.md) — Requires native SVG rendering, empty-array unavailable state, and no chart dependency.

## Deliverables
- Native SVG hourly temperature chart rendered in the dashboard flow.
- Exact hourly values are inspectable by keyboard and assistive technologies.
- Chart displays metric and imperial temperatures based on the active unit system.
- Chart copy updates for English and Spanish language selection.
- Empty hourly data shows a non-blocking unavailable message.
- Responsive chart layout avoids horizontal viewport overflow.
- Unit tests with 80%+ coverage **(REQUIRED)**
- Integration tests for dashboard flow, chart accessibility, unit/language switching, and responsive behavior **(REQUIRED)**

## Tests
- Unit tests:
  - [x] Chart with 24 entries renders the chart heading and all exact hourly accessible labels.
  - [x] Chart hourly points can receive keyboard focus.
  - [x] Chart displays Celsius labels when metric units are active.
  - [x] Chart displays Fahrenheit labels when imperial units are active.
  - [x] Chart unavailable state appears when `hourlyTemperatures` is empty.
  - [x] Dashboard renders current summary before the hourly chart and the hourly chart before the seven-day forecast.
  - [x] Dashboard language switching updates chart heading and point labels without another weather request.
  - [x] Dashboard unit switching updates chart values without another weather request.
- Integration tests:
  - [x] E2E city search renders the hourly chart between current conditions and seven-day forecast.
  - [x] E2E unit switching updates hourly chart temperature values and keeps request count unchanged.
  - [x] E2E language switching updates hourly chart copy and keeps request count unchanged.
  - [x] E2E mobile and desktop viewport checks confirm no horizontal overflow with the chart visible.
- Test coverage target: >=80%
- All tests must pass

## Success Criteria
- All tests passing
- Test coverage >=80%
- Frontend typecheck, lint, and build pass.
- The chart renders all 24 current-day hourly temperature values when data is present.
- Exact hourly values are available without relying only on visual position or color.
- Empty hourly data does not block current weather or seven-day forecast rendering.
- No chart library or new runtime dependency is added.
