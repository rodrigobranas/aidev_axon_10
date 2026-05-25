# Technical Specification: Current-Day Hourly Temperature Chart

## Executive Summary

Extend the existing Weather Dashboard report flow so the backend returns current-day hourly temperature data with the existing current conditions and seven-day forecast. The backend will request Open-Meteo hourly temperature data, normalize exactly 24 provider-local current-day records into `hourlyTemperatures`, and preserve current API endpoints.

The frontend will render a native SVG hourly temperature chart between `CurrentWeatherSummary` and `ForecastList`. The primary trade-off is accepting small custom chart rendering code instead of adding a chart library; this keeps dependencies stable but requires focused SVG, accessibility, and responsive tests.

## System Architecture

### Component Overview

- `OpenMeteoClient`: add `hourly=temperature_2m` to the existing forecast request.
- `WeatherService`: normalize provider data into `WeatherReport.hourlyTemperatures`.
- `WeatherReport` types: add mirrored backend and frontend `HourlyTemperature` contracts.
- `WeatherDashboardView`: insert the chart between current conditions and forecast.
- `HourlyTemperatureChart`: render native SVG trend, focusable hourly points, exact values, and unavailable state.
- Translation and unit utilities: reuse existing i18n and Celsius-to-Fahrenheit formatting.

Data flow remains: frontend search/geolocation -> Express endpoint -> `WeatherService` -> Open-Meteo -> normalized `WeatherReport` -> React dashboard.

## Implementation Design

### Core Interfaces

```go
type HourlyTemperature struct {
	Time               string  `json:"time"`
	Hour               string  `json:"hour"`
	TemperatureCelsius float64 `json:"temperatureCelsius"`
}

type WeatherReport struct {
	Location           WeatherLocation      `json:"location"`
	Current            CurrentWeather       `json:"current"`
	Forecast           []DailyForecast      `json:"forecast"`
	HourlyTemperatures []HourlyTemperature  `json:"hourlyTemperatures"`
	Source             WeatherReportSource  `json:"source"`
}
```

Implementation will use TypeScript equivalents in backend and frontend type folders.

### Data Models

- `HourlyTemperature`
  - `time: string`: provider-local ISO-like timestamp from Open-Meteo, for example `2026-05-21T10:00`.
  - `hour: string`: two-digit hour label from the timestamp, for example `10:00`.
  - `temperatureCelsius: number`: normalized Celsius value from `hourly.temperature_2m`.

- `OpenMeteoForecast.hourly`
  - `time?: string[]`
  - `temperature_2m?: number[]`

- `WeatherReport`
  - Add `hourlyTemperatures: HourlyTemperature[]`.
  - Existing fields stay unchanged.

No database or persistent storage changes apply.

### API Endpoints

Existing endpoints stay unchanged:

- `GET /city-weather-reports?city={city}`
  - Returns `200` with `WeatherReport`, including `hourlyTemperatures`.
  - Existing `422` and `500` error behavior remains unchanged.

- `GET /coordinate-weather-reports?latitude={lat}&longitude={lng}`
  - Returns `200` with `WeatherReport`, including `hourlyTemperatures`.
  - Existing `422` and `500` error behavior remains unchanged.

Incomplete or malformed hourly provider data returns `hourlyTemperatures: []` while preserving current and daily forecast data.

## Integration Points

- Open-Meteo forecast API: add the existing forecast request parameter `hourly=temperature_2m`.
- Authentication: none; current provider integration remains unauthenticated.
- Retry strategy: unchanged. Existing timeout and infrastructure error behavior remains.
- Error handling: current/daily malformed data can still fail the report; hourly-only incompleteness degrades to an empty array.

## Impact Analysis

| Component | Impact Type | Description and Risk | Required Action |
|-----------|-------------|----------------------|-----------------|
| `backend/src/data/openMeteoClient.ts` | modified | Adds hourly forecast request parameter. Low risk. | Include hourly variable in request. |
| `backend/src/services/weatherService.ts` | modified | Adds current-day hourly normalization. Medium risk around timestamp filtering. | Add helper with tests for complete, missing, and malformed hourly data. |
| `backend/src/services/types/*` | modified/new | Extends response contract. Medium risk because frontend mirrors types. | Add `HourlyTemperature` and update exports/report type. |
| `frontend/src/types/weather/*` | modified/new | Mirrors backend response shape. Low risk. | Add `HourlyTemperature` and update report type/export. |
| `frontend/src/components/weather/HourlyTemperatureChart.tsx` | new | Adds custom SVG chart. Medium risk around accessibility and mobile layout. | Keep focused, tested, and Tailwind-styled. |
| `frontend/src/views/WeatherDashboardView.tsx` | modified | Inserts chart into dashboard flow. Low risk. | Render between current summary and forecast list. |
| `frontend/src/constants/weatherTranslations.ts` | modified | Adds English and Spanish chart copy. Low risk. | Add matching keys in both languages. |
| Tests and fixtures | modified | Existing fixtures need hourly data. Medium risk. | Update backend/frontend fixtures, unit tests, and E2E fixture. |

## Testing Approach

### Unit Tests

- Backend `weatherService.test.ts`
  - Returns 24 hourly temperatures for the provider-local current day.
  - Trims unrelated hourly records from previous/next days.
  - Returns `hourlyTemperatures: []` when hourly arrays are missing, short, mismatched, or non-numeric.
  - Keeps current and seven-day forecast behavior unchanged.

- Frontend component/view tests
  - Renders chart heading after current summary and before seven-day forecast.
  - Exposes exact hourly values through accessible labels.
  - Converts chart values when switching to imperial units without refetching.
  - Shows unavailable message when `hourlyTemperatures` is empty.
  - Updates chart copy when switching language.

### Integration Tests

- Backend route tests assert both report endpoints include `hourlyTemperatures`.
- Frontend service tests assert API payload parsing preserves the new field.
- E2E weather dashboard test fixture includes 24 hourly points and verifies chart presence, order, unit switching, and no mobile overflow.

## Development Sequencing

### Build Order

1. Backend hourly provider contract - no dependencies.
2. Backend `HourlyTemperature` and `WeatherReport` type updates - depends on step 1.
3. Backend normalization in `weatherService.ts` - depends on step 2.
4. Backend fixtures and tests - depends on step 3.
5. Frontend `HourlyTemperature` and `WeatherReport` type updates - depends on step 2.
6. Frontend translations and copy builder additions - depends on step 5.
7. `HourlyTemperatureChart` component - depends on steps 5 and 6.
8. Dashboard insertion in `WeatherDashboardView` - depends on step 7.
9. Frontend fixtures, unit tests, and E2E updates - depends on step 8.
10. Full validation with backend tests, frontend tests, typecheck, lint, and E2E where feasible - depends on steps 4 and 9.

### Technical Dependencies

- Open-Meteo hourly temperature availability.
- Existing backend proxy path and frontend weather API service.
- Existing unit conversion and translation utilities.
- No new npm runtime dependencies.

## Monitoring and Observability

No new production telemetry exists in the current codebase. Preserve existing error behavior and status text. During implementation, verify:

- Provider unavailable errors still map to existing error UI.
- Empty hourly data shows a non-blocking chart message.
- Search/geolocation flows still produce one frontend weather request.

## Technical Considerations

### Key Decisions

- Decision: extend `WeatherReport` with `hourlyTemperatures`.
  - Rationale: keeps a single dashboard data fetch and avoids endpoint proliferation.
  - Trade-off: response contract changes across backend and frontend.
  - Alternatives rejected: separate endpoint or nested forecast refactor.

- Decision: use provider-local timestamp date filtering.
  - Rationale: searched cities can be in different timezones than the server or browser.
  - Trade-off: depends on Open-Meteo timestamp format consistency.
  - Alternatives rejected: server date and browser date selection.

- Decision: native SVG chart without a chart library.
  - Rationale: one small chart does not justify a new dependency.
  - Trade-off: custom SVG math and accessibility handling are required.
  - Alternatives rejected: chart package and HTML-only strip/table.

- Decision: empty array for incomplete hourly data.
  - Rationale: current weather and seven-day forecast should remain available.
  - Trade-off: UI must render a distinct unavailable state.
  - Alternatives rejected: failing the whole request or rendering partial hourly data.

### Known Risks

- Risk: Hourly chart crowding on mobile.
  - Mitigation: sparse visual labels, fixed chart dimensions, horizontal readability, and accessible exact values.

- Risk: Custom SVG accessibility gaps.
  - Mitigation: focusable hourly points, aria labels, section heading, and screen-reader-readable exact values.

- Risk: Provider hourly arrays may be malformed.
  - Mitigation: validate all 24 required records and return an empty hourly array when incomplete.

## Architecture Decision Records

- [ADR-001: Interactive Full-Day Temperature Chart](adrs/adr-001.md) - Use an interactive 24-hour current-day chart that supports exact hourly temperature inspection.
- [ADR-002: Native Hourly Temperature Data Flow](adrs/adr-002.md) - Extend the existing weather report with provider-local hourly temperatures and render them with a dependency-free native SVG chart.
