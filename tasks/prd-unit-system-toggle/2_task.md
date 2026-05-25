# Task 2.0: Weather Display Conversion and End-to-End Flow

## Overview

Update the weather dashboard display surfaces so current weather and forecast values render consistently in the active unit system, then add integration and browser-level coverage for the complete unit toggle flow.

<skills>
### Conformance with Skills

- `create-tasks`: task structure, deliverables, success criteria, and test coverage expectations.
- `frontend-design`: applicable because this task updates visible weather dashboard UI and must preserve the dark Spotify-inspired design direction.
- `ui-ux-pro-max`: applicable as optional UI/UX review guidance for responsive layout, accessible state communication, and polished control behavior.
</skills>

<rules>
### Conformance with Rules

- `.codex/rules/code-standards.md`
- `.codex/rules/test.md`
- `.codex/rules/react.md`
- `.codex/rules/folder-structure.md`
- `DESIGN.md`
</rules>

<requirements>

- Update current weather summary display values to use the formatter utilities and active unit system.
- Update forecast display values to use the formatter utilities and active unit system.
- Convert all supported visible weather metrics together without mixing metric and imperial units while one unit system is active.
- Preserve weather condition labels, dates, times, icons, location names, humidity percentages, loading states, empty states, validation states, and error states.
- Switching units after current weather or forecast results are loaded must update visible values without requiring a new search.
- Switching units before a search must determine how future loaded results are displayed during the current session.
- Refreshing the page must reset the active unit system to metric.
- Add unit, integration, and E2E tests that prove the complete display and browser interaction behavior.

</requirements>

## Subtasks

- [x] 2.1 Update current weather components to render formatted temperature, feels-like, wind, precipitation, and any other supported visible weather values.
- [x] 2.2 Update forecast components to render formatted high temperature, low temperature, precipitation, and any other supported visible forecast values.
- [x] 2.3 Preserve unchanged display content for humidity, condition labels, dates, times, icons, location names, and unavailable values.
- [x] 2.4 Add unit tests for any display-model builders or component helpers introduced while wiring formatted values into weather components.
- [x] 2.5 Add integration tests with deterministic weather report fixtures that verify metric and imperial values across current weather and forecast rows.
- [x] 2.6 Add integration tests verifying loading, empty, validation, and error states remain understandable with either active unit system.
- [x] 2.7 Add Playwright E2E coverage for default Metric selection, deterministic search results, visible metric labels, switching to Imperial, and updated current and forecast values.
- [x] 2.8 Add Playwright E2E coverage proving unit switching does not submit a second search, page refresh resets to Metric, and keyboard navigation can operate the radio control.
- [x] 2.9 Run the relevant frontend lint, typecheck, build, unit/integration tests, and E2E tests documented by the project tooling.

## Implementation Details

Reference `tasks/prd-unit-system-toggle/techspec.md` sections:

- `System Architecture`
- `Implementation Design`
- `Data Models`
- `API Endpoints`
- `Testing Approach`
- `Development Sequencing`
- `Technical Considerations`
- `Known Risks`
- `Conformance with Rules`

## Success Criteria

- Current weather and forecast displays update between metric and imperial units consistently from the same loaded weather report.
- Supported converted metrics never mix metric and imperial labels while a single unit system is active.
- Existing search, loading, empty, validation, error, condition, date/time, icon, location, and humidity behavior remains unchanged.
- Browser-level tests prove the business goal that users can switch to familiar units, see loaded results update immediately, use the control by keyboard, and return to metric after refresh.
- The frontend verification commands pass or any remaining failures are documented with concrete blockers.

## Task Tests

- [x] Unit tests for display-model builders or component helpers used to connect formatted values to current weather and forecast components.
- [x] Integration tests for metric and imperial current weather values, forecast values, unchanged humidity and descriptive fields, unavailable values, and non-result dashboard states.
- [x] E2E tests for default metric state, deterministic search display, imperial switching, no second search submission, refresh reset, and keyboard operation.

## Relevant Files

- `tasks/prd-unit-system-toggle/prd.md`
- `tasks/prd-unit-system-toggle/techspec.md`
- `tasks/prd-weather-dashboard/techspec.md`
- `DESIGN.md`
- `.codex/rules/code-standards.md`
- `.codex/rules/test.md`
- `.codex/rules/react.md`
- `.codex/rules/folder-structure.md`
- `frontend/src/App.tsx`
- `frontend/src/views/WeatherDashboardView.tsx`
- `frontend/src/hooks/useWeatherDashboard.ts`
- `frontend/src/components/weather/*`
- `frontend/src/utils/weatherValueFormatter.ts`
- `frontend/src/utils/weatherUnitConversion.ts`
- `frontend/package.json`
- `frontend/vite.config.ts`
