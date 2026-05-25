# Task 1.0: Unit System Foundation and Toggle State

## Overview

Create the frontend-only unit system foundation for the weather dashboard, including unit types, conversion and formatting utilities, the accessible Metric/Imperial toggle, and dashboard state wiring that defaults to metric without persistence.

<skills>
### Conformance with Skills

- `create-tasks`: task structure, deliverables, success criteria, and test coverage expectations.
- `frontend-design`: applicable because this task introduces a visible, accessible dashboard control that must follow the project design direction.
- `ui-ux-pro-max`: applicable as optional UI/UX guidance for accessible segmented controls, responsive behavior, and interaction states.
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

- Add the frontend unit system type and unit conversion constants in the folders prescribed by the project structure rules.
- Add pure conversion and formatting utilities for all supported display values described in the PRD and tech spec.
- Keep raw weather report data metric in memory and derive converted display values from the active unit system.
- Add a compact accessible Metric/Imperial segmented radio control with a programmatically identifiable active state.
- Extend dashboard state so the unit system defaults to metric on every fresh app load.
- Keep unit selection in frontend memory only, with no browser storage, URL state, backend state, or API contract changes.
- Make the unit toggle available before and after a successful weather search.
- Ensure switching units is synchronous UI state and does not introduce loading or failure states.
- Add unit and integration/component tests that prove the conversion, formatting, accessibility, default state, and no-extra-request behaviors.

</requirements>

## Subtasks

- [x] 1.1 Add `UnitSystem` and related frontend-only unit type definitions.
- [x] 1.2 Add weather unit labels, conversion factors, and rounding precision constants.
- [x] 1.3 Add pure conversion helpers for temperature, wind speed, precipitation, visibility, and future pressure support.
- [x] 1.4 Add formatter utilities that return display labels for metric and imperial weather values while preserving unavailable-data behavior.
- [x] 1.5 Add unit tests for conversion formulas, rounding, unchanged percentage values, unavailable values, and unit labels.
- [x] 1.6 Add the accessible `UnitSystemToggle` component using the segmented radio behavior defined in the tech spec.
- [x] 1.7 Add component tests for accessible name, checked state, keyboard operation, contrast-independent selected state, and `onChange` behavior.
- [x] 1.8 Extend the dashboard hook/view state to own `unitSystem`, default to `metric`, expose a setter, and avoid persistence.
- [x] 1.9 Add integration tests proving metric is the default, switching updates frontend state, switching before a search affects future formatting state, and switching does not call the weather API.

## Implementation Details

Reference `tasks/prd-unit-system-toggle/techspec.md` sections:

- `System Architecture`
- `Implementation Design`
- `Data Models`
- `Integration Points`
- `Testing Approach`
- `Development Sequencing`
- `Technical Considerations`
- `Conformance with Rules`

## Success Criteria

- Frontend unit conversion and formatting utilities cover every supported weather metric from the PRD without changing backend data contracts.
- The unit toggle is visible, keyboard operable, has an accessible name, and exposes the selected unit system to assistive technologies.
- The dashboard starts in metric units on each fresh load and stores the selected unit system only in current frontend memory.
- Unit changes do not trigger weather API calls, loading states, or backend behavior changes.
- Unit and integration/component tests demonstrate the business goal that users can choose a familiar unit system without breaking the existing weather lookup flow.

## Task Tests

- [x] Unit tests for Celsius/Fahrenheit, km/h/mph, mm/in, km/mi, future hPa/inHg conversion, rounding rules, unit labels, unchanged percentages, and unavailable values.
- [x] Integration/component tests for `UnitSystemToggle` accessibility, keyboard operation, dashboard default metric state, in-memory state changes, pre-search state behavior, and no additional weather API request on unit switching.
- [ ] E2E tests are not part of this task; browser-level coverage is handled by Task 2.0.

## Relevant Files

- `tasks/prd-unit-system-toggle/prd.md`
- `tasks/prd-unit-system-toggle/techspec.md`
- `DESIGN.md`
- `.codex/rules/code-standards.md`
- `.codex/rules/test.md`
- `.codex/rules/react.md`
- `.codex/rules/folder-structure.md`
- `frontend/src/types/UnitSystem.ts`
- `frontend/src/constants/weatherUnits.ts`
- `frontend/src/utils/weatherUnitConversion.ts`
- `frontend/src/utils/weatherValueFormatter.ts`
- `frontend/src/components/weather/UnitSystemToggle.tsx`
- `frontend/src/hooks/useWeatherDashboard.ts`
- `frontend/src/views/WeatherDashboardView.tsx`
- `frontend/package.json`
- `frontend/vite.config.ts`
