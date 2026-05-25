# Technical Specification

## Executive Summary

The Unit System Toggle will be implemented entirely in the Vite React frontend. The backend will continue returning the existing metric-normalized weather contract, and the frontend will hold the selected unit system in component/hook memory only. Display values will be derived from the latest `WeatherReport` plus the active `UnitSystem`, so switching units updates visible current and forecast data without a new API request.

The implementation should introduce a small unit formatting layer, a compact accessible segmented radio control, and targeted tests. Metric remains the default on every app load because no browser storage, server persistence, URL state, or profile setting will be introduced.

## System Architecture

### Component Overview

- `frontend/src/types/UnitSystem.ts`: new union type for `metric` and `imperial`.
- `frontend/src/constants/weatherUnits.ts`: new unit labels, conversion factors, and rounding precision constants.
- `frontend/src/utils/weatherUnitConversion.ts`: new pure conversion helpers for temperature, wind speed, precipitation, visibility, and future pressure support.
- `frontend/src/utils/weatherValueFormatter.ts`: new pure formatter that converts metric API values into display labels based on `UnitSystem`.
- `frontend/src/components/weather/UnitSystemToggle.tsx`: new segmented radio control with accessible group labeling and checked state.
- `frontend/src/hooks/useWeatherDashboard.ts`: modified to own `unitSystem` state near dashboard behavior and expose `setUnitSystem`.
- `frontend/src/views/WeatherDashboardView.tsx`: modified to render the toggle before and after searches and pass `unitSystem` to display components.
- `frontend/src/components/weather/*`: modified weather metric and forecast components to render formatted display models instead of hard-coded metric labels.
- `frontend/src/App.tsx`: modified only as needed to keep routing/composition pointing at the dashboard view.

Data flow: backend returns metric `WeatherReport`; the dashboard hook stores the raw report and active unit system; formatter utilities derive display values during render; presentational components receive already formatted labels and values; the radio control updates only frontend memory.

## Implementation Design

### Main Interfaces

Frontend unit state:

```ts
type UnitSystem = 'metric' | 'imperial';
```

Toggle component boundary:

```ts
interface UnitSystemToggleProps {
  value: UnitSystem;
  onChange(input: { unitSystem: UnitSystem }): void;
}
```

Formatter boundary:

```ts
interface FormatWeatherValueInput {
  value: number | undefined;
  sourceUnit: MetricWeatherUnit;
  unitSystem: UnitSystem;
}
```

Dashboard hook boundary:

```ts
interface WeatherDashboardState {
  unitSystem: UnitSystem;
  setUnitSystem(input: { unitSystem: UnitSystem }): void;
  weatherReport?: WeatherReport;
}
```

### Data Models

No backend data model changes are required. The existing API remains the source of raw metric values:

- `current.temperatureCelsius`, `current.feelsLikeCelsius`
- `current.windSpeedKmh`
- `current.precipitationMm`
- `forecast.highCelsius`, `forecast.lowCelsius`
- `forecast.precipitationMm`
- percentage fields such as humidity and precipitation probability remain unchanged

New frontend-only display models may be added when useful:

- `FormattedWeatherValue`: `valueLabel`, `unitLabel`, and optional `ariaLabel`.
- `FormattedCurrentWeather`: converted display fields for current conditions.
- `FormattedDailyForecast`: converted display fields for forecast entries.

Future-supported metrics should be represented in formatter utilities but not added to UI or backend responses in this feature. Visibility should convert from kilometers/meters to miles when it exists later. Pressure should display as `hPa` in metric and `inHg` in imperial when pressure exists later, using weather-familiar labels.

### API Endpoints

No API endpoint changes are required.

Existing endpoints continue unchanged:

- `GET /city-weather-reports?city={city}`: returns one metric `WeatherReport`.
- `GET /coordinate-weather-reports?latitude={latitude}&longitude={longitude}`: returns one metric `WeatherReport`.

The frontend must not add unit query parameters, and the backend must not request imperial Open-Meteo units for this release.

## Integration Points

No new external integrations are required. Open-Meteo remains isolated behind the existing Express backend, and the frontend continues using the backend weather API only.

Unit conversion should use fixed local constants based on recognized metric-to-U.S.-customary conversion expectations:

- Celsius to Fahrenheit: `(celsius * 9) / 5 + 32`.
- Kilometers per hour to miles per hour: multiply by approximately `0.621371`.
- Millimeters to inches: divide by `25.4`.
- Kilometers to miles: multiply by approximately `0.621371`.
- Hectopascals to inches of mercury for future pressure: multiply by approximately `0.02953`.

Errors from weather lookup remain unchanged. Unit switching is synchronous UI state and should not introduce loading or failure states.

## Testing Approach

### Unit Tests

Add frontend Vitest coverage for pure utilities and component behavior:

- conversion helpers for Celsius/Fahrenheit, km/h/mph, mm/in, km/mi, and future hPa/inHg pressure;
- rounding rules for readable display without false precision;
- unchanged percentage values for humidity and precipitation probability;
- unavailable values staying unavailable instead of showing converted placeholders;
- `UnitSystemToggle` default checked state, accessible name, keyboard operation, and `onChange` calls;
- dashboard behavior where switching units after a report is loaded updates visible labels without calling the weather API again.

Mock only frontend API boundaries where dashboard behavior needs loaded weather data.

### Integration Tests

Frontend integration/component tests should render the dashboard view or hook-backed component with a deterministic `WeatherReport` fixture and verify metric and imperial values across current conditions and forecast rows. Backend integration tests do not need changes because the backend API contract does not change.

### E2E Tests

Add Playwright coverage for the browser-level toggle flow:

- load the dashboard and verify `Metric` is selected by default;
- search with deterministic weather data and verify metric labels are visible;
- switch to `Imperial` and verify current temperature, wind speed, precipitation, and forecast temperatures update without a second search submission;
- refresh the page and verify the active unit resets to `Metric`;
- use keyboard navigation to operate the radio control.

Use deterministic backend test mode, request interception, or mocked API responses so E2E tests do not depend on live Open-Meteo availability.

## Development Sequencing

### Build Order

1. Add `UnitSystem` type, unit constants, conversion helpers, and formatter utilities first because display components should consume one stable formatting contract.
2. Add unit tests for conversion and formatting before wiring UI to lock down precision and unavailable-value behavior.
3. Add `UnitSystemToggle` as a standalone accessible segmented radio control.
4. Extend the dashboard hook/view state with `unitSystem`, defaulting to `metric` and avoiding persistence.
5. Update current weather and forecast rendering to consume formatted display values.
6. Add component/integration tests for dashboard unit switching.
7. Add Playwright E2E coverage for default state, switching, keyboard use, and refresh reset.
8. Run frontend lint, typecheck, build, unit tests, and E2E tests.

### Technical Dependencies

- Existing weather dashboard implementation from `prd-weather-dashboard` must provide frontend weather API, dashboard hook/view, and display components before this feature can be fully implemented.
- Playwright must be available or added to frontend test tooling if not already installed.
- No backend, database, infrastructure, or external weather provider changes are blocking this feature.

## Monitoring and Observability

No backend metrics or logs are required because the feature is frontend-only and does not change API traffic when switching units.

Frontend observability should remain lightweight:

- Preserve existing lookup error handling and status messaging.
- Do not log unit selections as analytics or persist them.
- During development, tests should verify that unit switching does not trigger additional weather API calls.

If product analytics are introduced later, unit-system changes can be tracked as non-sensitive UI events, but that is outside this release.

## Technical Considerations

### Main Decisions

- Frontend-only conversion is chosen to satisfy the no-backend-contract-change constraint and keep the raw API response stable.
- Raw `WeatherReport` data should remain metric in memory; converted strings should be derived during render or through pure formatters to avoid duplicate state and synchronization bugs.
- A segmented radio group is chosen because the control has exactly one active state out of two options and exposes checked state naturally to assistive technologies.
- `Metric` and `Imperial` labels should be used in the toggle; concrete units such as `°C`, `°F`, `km/h`, `mph`, `mm`, and `in` should appear beside values.
- Metric pressure remains future `hPa`; imperial pressure should be future `inHg`, which is familiar in U.S. weather contexts.
- The implementation should not use Open-Meteo imperial query parameters because the backend would then need request/contract branching and the PRD excludes backend API changes.

### Known Risks

- The frontend dashboard components do not yet exist in the current repository snapshot. Mitigation: specify integration points against the intended dashboard structure from the existing weather dashboard TechSpec.
- Rounding can make small precipitation values appear as `0 in`. Mitigation: define precision constants and consider displaying values below the visible threshold as `< 0.01 in`.
- Hidden native radio inputs can become inaccessible if styled incorrectly. Mitigation: prefer semantic radio inputs or fully implement the WAI-ARIA radio pattern with keyboard tests.
- Future pressure and visibility fields may arrive with different base units. Mitigation: keep source units explicit in formatter inputs instead of inferring from field names.

### Conformance with Rules

- `.codex/rules/code-standards.md`: conversion constants must avoid magic numbers, functions must use verb-based camelCase names, and mapping objects should be preferred over `switch/case`.
- `.codex/rules/test.md`: new conversion, formatter, component, integration, and E2E behavior must be covered with independent Arrange/Act/Assert tests.
- `.codex/rules/react.md`: use functional TypeScript components, keep state close to the dashboard view/hook, pass explicit props, keep components focused, and use Tailwind utilities.
- `.codex/rules/folder-structure.md`: place types, constants, utils, hooks, components, services, and views in their prescribed frontend directories.
- `DESIGN.md`: the toggle should follow the dark Spotify-inspired direction, compact pill geometry, sufficient contrast, and functional green accent for the active state without relying on color alone.
- `.codex/rules/http.md`: no endpoint changes are required; existing JSON read endpoints remain unchanged.

### Conformance with Skills

- `.codex/skills/create-techspec`: this document follows the required template, is derived from `tasks/prd-unit-system-toggle/prd.md`, includes project analysis and clarifications, and is saved as `tasks/prd-unit-system-toggle/techspec.md`.
- `.codex/skills/frontend-design`: applicable during implementation because the feature changes visible React UI and must follow `DESIGN.md`.
- `.codex/skills/ui-ux-pro-max`: applicable as optional UI/UX review guidance for accessible segmented controls, responsive behavior, and visual polish.

### Relevant and Dependent Files

- `tasks/prd-unit-system-toggle/prd.md`
- `tasks/prd-unit-system-toggle/techspec.md`
- `tasks/prd-weather-dashboard/techspec.md`
- `DESIGN.md`
- `.codex/rules/code-standards.md`
- `.codex/rules/test.md`
- `.codex/rules/react.md`
- `.codex/rules/http.md`
- `.codex/rules/folder-structure.md`
- `backend/src/services/types/WeatherReport.ts`
- `backend/src/services/types/CurrentWeather.ts`
- `backend/src/services/types/DailyForecast.ts`
- `backend/src/routes/weatherRoutes.ts`
- `frontend/src/App.tsx`
- `frontend/src/components/ui/button.tsx`
- `frontend/src/index.css`
- `frontend/package.json`
- `frontend/vite.config.ts`
