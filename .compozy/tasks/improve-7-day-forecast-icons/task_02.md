---
status: completed
title: Render compact seven-day forecast cards
type: frontend
complexity: medium
dependencies:
  - task_01
---

# Task 2: Render compact seven-day forecast cards

## Overview
Refactor the seven-day forecast presentation so each daily card shows only weekday, weather icon, and high/low temperature. This removes repeated low-priority text while preserving the forecast meaning through accessible icon labels and existing unit-system behavior.

<critical>
- ALWAYS READ the PRD and TechSpec before starting
- REFERENCE TECHSPEC for implementation details — do not duplicate here
- FOCUS ON "WHAT" — describe what needs to be accomplished, not how
- MINIMIZE CODE — show code only to illustrate current structure or problem areas
- TESTS REQUIRED — every task MUST include tests in deliverables
</critical>

<requirements>
- MUST remove visible calendar date, rain amount, precipitation text, and verbose condition label from each daily forecast card.
- MUST keep weekday and max/min temperature visible for every forecast entry.
- MUST render the forecast condition icon using the helper delivered by task 01.
- MUST expose the icon condition meaning to assistive technology without restoring visible condition-label clutter.
- MUST preserve metric and imperial forecast temperature formatting without triggering additional weather requests.
- SHOULD keep the backend, weather service, and API response contract unchanged.
</requirements>

## Subtasks
- [x] 2.1 Update the forecast list component to render compact daily cards with weekday, icon, and high/low temperature only.
- [x] 2.2 Remove now-unused rain label plumbing from the forecast card path if it is no longer needed.
- [x] 2.3 Update Vitest coverage for compact forecast content, removed visible details, accessible icon meaning, and unit switching.
- [x] 2.4 Update Playwright coverage for seven compact forecast cards, accessible icon labels, removed details, and no horizontal overflow.
- [x] 2.5 Confirm current weather summary and current precipitation metric behavior remain unchanged.

## Implementation Details
Modify `ForecastList.tsx` according to the TechSpec "Implementation Design" and "Testing Approach" sections. Keep the component focused and Tailwind-based per project React rules, and limit the change to frontend presentation and tests.

### Relevant Files
- `frontend/src/components/weather/ForecastList.tsx` — Owns seven-day forecast card rendering and the visible details that must be simplified.
- `frontend/src/views/WeatherDashboardView.tsx` — Passes forecast labels and may need cleanup if rain-label props become unused.
- `frontend/src/views/WeatherDashboardView.test.tsx` — Contains current forecast assertions that expect dates, rain text, and visible condition labels.
- `frontend/tests/e2e/weatherDashboard.spec.ts` — Contains browser assertions for forecast count, rain text, unit switching, language behavior, and overflow.
- `frontend/src/components/weather/WeatherMetricGrid.tsx` — Current precipitation display should remain unchanged outside forecast cards.

### Dependent Files
- `frontend/src/utils/forecastConditionIcon.ts` — Provides the icon metadata required by compact forecast cards after task 01.
- `frontend/src/test/weatherFixtures.ts` — Supplies forecast data for React tests.
- `frontend/tests/e2e/weatherReportFixture.ts` — Supplies forecast data for Playwright tests.
- `frontend/src/constants/weatherTranslations.ts` — Provides existing dashboard copy; visible forecast condition translations are not part of this MVP.

### Related ADRs
- [ADR-001: Compact Visual Daily Forecast](adrs/adr-001.md) — Requires weekday, weather icon, and max/min temperature only.
- [ADR-002: Frontend Forecast Icon Mapping](adrs/adr-002.md) — Requires frontend icon derivation and accessible labels without API changes.

## Deliverables
- Compact forecast cards that visibly show only weekday, icon, and high/low temperature.
- Removed forecast-card date, rain amount, precipitation text, and verbose condition label from the primary display.
- Updated React tests covering compact content, removed content, accessibility, and unit-system behavior.
- Updated Playwright tests covering the compact browser experience and layout safety.
- Unit tests with 80%+ coverage **(REQUIRED)**
- Integration tests for compact seven-day forecast rendering **(REQUIRED)**

## Tests
- Unit tests:
  - [x] City search renders forecast cards with weekday and metric high/low temperatures.
  - [x] Forecast cards do not visibly render dates matching `2026-05-*`.
  - [x] Forecast cards do not visibly render `Rain 1.2 mm`, `Rain Not reported`, or precipitation text.
  - [x] Forecast cards do not visibly render verbose forecast condition labels such as `Overcast` or `Slight rain`.
  - [x] Forecast icons expose accessible names matching their forecast condition meaning.
  - [x] Switching to imperial updates forecast high/low temperatures without another weather request.
- Integration tests:
  - [x] Browser city search renders exactly seven compact forecast cards.
  - [x] Browser forecast cards expose accessible condition icon names and exclude removed visible details.
  - [x] Browser metric-to-imperial switching updates forecast temperatures without a second city weather request.
  - [x] Spanish mobile and desktop forecast layouts avoid horizontal overflow after the compact card change.
- Test coverage target: >=80%
- All tests must pass

## Success Criteria
- All tests passing
- Test coverage >=80%
- Each forecast day visibly contains weekday, weather icon, and high/low temperature only.
- The forecast remains accessible through icon labels while condition text remains visually absent.
- Existing city search, location-based reports, language controls, and unit-system behavior continue to work.
