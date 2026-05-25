# TechSpec: Improve Seven-Day Forecast Icons

## Executive Summary

Implement the compact seven-day forecast as a frontend-only presentation change. The backend already returns the required `DailyForecast` data, including `weekday`, `highCelsius`, `lowCelsius`, `conditionCode`, and `conditionLabel`, so the API contract remains unchanged.

The primary trade-off is keeping icon derivation in the frontend instead of normalizing icon categories in the backend. This avoids unnecessary API churn for a visual concern, but the frontend will own a small Open-Meteo-code-to-icon mapping with a label-based fallback.

## System Architecture

### Component Overview

- `backend/src/services/weatherService.ts` continues producing seven `DailyForecast` entries from Open-Meteo daily data.
- `frontend/src/types/weather/DailyForecast.ts` remains the forecast contract consumed by the dashboard.
- `frontend/src/components/weather/ForecastList.tsx` owns the compact card rendering.
- A frontend helper maps `conditionCode` first, then `conditionLabel`, to a lucide-react icon and accessible condition label.
- No database, storage, route, or provider changes are required.

## Implementation Design

### Core Interfaces

The implementation is TypeScript. This Go struct mirrors the existing JSON contract for template compliance:

```go
type DailyForecast struct {
    Date            string   `json:"date"`
    Weekday         string   `json:"weekday"`
    HighCelsius     float64  `json:"highCelsius"`
    LowCelsius      float64  `json:"lowCelsius"`
    ConditionCode   *int     `json:"conditionCode,omitempty"`
    ConditionLabel  string   `json:"conditionLabel"`
}
```

Frontend icon helper shape:

```ts
interface ForecastConditionIcon {
  Icon: LucideIcon
  label: string
  tone: 'clear' | 'cloudy' | 'rain' | 'storm' | 'snow' | 'fog' | 'default'
}

function getForecastConditionIcon(day: DailyForecast): ForecastConditionIcon
```

### Data Models

No backend or API model changes.

`DailyForecast.conditionCode` remains the primary input for icon selection. `DailyForecast.conditionLabel` remains the accessible label and fallback source when `conditionCode` is missing or unknown.

### API Endpoints

No endpoint changes.

- `GET /city-weather-reports`
- `GET /coordinate-weather-reports`

Both continue returning the existing `WeatherReport` shape.

## Integration Points

Open-Meteo integration remains unchanged. The app already requests daily `weather_code`, and the backend already forwards it as `conditionCode`.

## Impact Analysis

| Component | Impact Type | Description and Risk | Required Action |
|-----------|-------------|----------------------|-----------------|
| `ForecastList.tsx` | modified | Replace date, condition pill, and rain text with icon-centered compact cards. Medium visual risk. | Update rendering and accessibility. |
| Forecast icon helper/constants | new/modified | Map weather codes to lucide-react icons with fallback behavior. Low logic risk. | Add focused mapping helper. |
| Frontend fixtures | modified | Forecast entries should include representative `conditionCode` values. Low risk. | Update fixture data. |
| `WeatherDashboardView.test.tsx` | modified | Existing assertions expect dates, rain text, and condition labels. Medium regression risk. | Assert removed text, icon labels, weekday, and temperatures. |
| Playwright weather dashboard spec | modified | E2E currently expects rain text in forecast cards. Medium regression risk. | Assert compact forecast cards and seven entries. |
| Backend service and routes | unchanged | Existing data is sufficient. Low risk. | No implementation change. |

## Testing Approach

### Unit Tests

Update Vitest coverage for the dashboard forecast behavior:

- Forecast cards render weekday and max/min temperature.
- Forecast cards do not visibly render calendar date, rain amount, precipitation text, or verbose condition labels.
- Weather icon meaning is available through the icon accessible label.
- Unknown or missing `conditionCode` falls back without breaking rendering.
- Unit-system switching still updates forecast temperatures.

### Integration Tests

Update Playwright coverage:

- City search renders exactly seven forecast cards.
- Compact forecast does not show removed forecast details.
- Forecast icons expose accessible condition names.
- Metric and imperial forecast temperatures still update without another request.
- Existing city search, location, language, and no-overflow checks remain valid.

## Development Sequencing

### Build Order

1. Add frontend forecast icon mapping helper - no dependencies.
2. Update frontend forecast fixtures with representative `conditionCode` values - depends on step 1's expected mapping categories.
3. Refactor `ForecastList.tsx` to render weekday, icon, and max/min temperature only - depends on steps 1 and 2.
4. Update Vitest assertions for compact forecast behavior and accessibility - depends on step 3.
5. Update Playwright assertions for the compact browser experience - depends on steps 3 and 4.
6. Run frontend validation: `npm run test`, `npm run typecheck`, and relevant E2E checks - depends on steps 4 and 5.

### Technical Dependencies

- Existing `lucide-react` dependency.
- Existing `DailyForecast.conditionCode` and `conditionLabel` data.
- Existing weather dashboard test fixtures.

## Monitoring and Observability

No new monitoring is required. This is a rendering change with no new backend behavior, persistence, external calls, logs, or operational alerts.

## Technical Considerations

### Key Decisions

- Decision: Derive forecast icons in the frontend.
- Rationale: The icon is a presentation concern and existing forecast data is sufficient.
- Trade-off: The frontend owns mapping logic that may move to the backend if other clients later need normalized icon metadata.
- Alternatives rejected: Backend `iconCategory` field and label-only tone reuse.

### Known Risks

- Unknown weather codes may render a generic icon.
  Mitigation: Provide a default icon and preserve the accessible `conditionLabel`.
- Icon meaning may be unclear visually.
  Mitigation: Use familiar lucide-react weather icons and test accessible labels.
- Removing rain text may break existing tests.
  Mitigation: Update assertions to match the approved MVP scope.

## Architecture Decision Records

- [ADR-001: Compact Visual Daily Forecast](adrs/adr-001.md) - Use weekday, weather icon, and max/min temperature only for each daily forecast item.
- [ADR-002: Frontend Forecast Icon Mapping](adrs/adr-002.md) - Derive forecast icons in the frontend from existing forecast condition data and keep the API unchanged.
