# Technical Specification

## Executive Summary

The Weather Dashboard will add a normalized weather API to the Express backend and replace the current placeholder React screen with a compact dashboard experience. The frontend will never call Open-Meteo directly. It will use typed frontend services that call backend weather resources, while the backend owns city resolution, coordinate-based forecast retrieval, upstream error handling, and response normalization.

The implementation should introduce the project folder boundaries that are currently missing: backend routes, services, and data integrations; frontend views, hooks, services, types, constants, and utilities. Weather values will be standardized to metric units for v1. No persistent storage is required, and browser geolocation data must remain in component state only long enough to request coordinate-based weather.

## System Architecture

### Component Overview

- `backend/src/index.ts`: keep application bootstrap, middleware, health route registration, weather route registration, and central error middleware.
- `backend/src/routes/weatherRoutes.ts`: define weather resource endpoints and translate service results/errors to HTTP responses.
- `backend/src/services/weatherService.ts`: validate inputs, orchestrate geocoding/forecast calls, normalize weather payloads, and map business/infrastructure failures.
- `backend/src/data/openMeteoClient.ts`: isolate Open-Meteo HTTP calls for geocoding and forecast data, including timeouts and upstream response checks.
- `backend/src/services/weatherCodeMapper.ts`: map Open-Meteo weather codes to human-readable condition labels without `switch/case`.
- `backend/src/services/types/*`: split backend weather service contracts, normalized response models, provider DTOs, and error models into focused type files.
- `frontend/src/views/WeatherDashboardView.tsx`: page-level dashboard composition.
- `frontend/src/components/weather/*`: focused presentational components for search, current summary, detail metrics, forecast list, empty/loading/error states, and geolocation control.
- `frontend/src/hooks/useWeatherDashboard.ts`: local dashboard state machine for searches, geolocation, duplicate-submit prevention, and assistive status messaging.
- `frontend/src/services/weatherApi.ts`: typed API client for backend weather resources.
- `frontend/src/types/weather/*`: split frontend API response, UI state, geolocation, and forecast/current weather types into focused files with an index export if useful.
- `frontend/src/constants/weather.ts`: metric labels, request timeout values, and condition display constants.

Data flow: user input or browser coordinates enter the React view, the hook calls `weatherApi`, the backend route validates request shape, the weather service resolves city or coordinates, the Open-Meteo client fetches upstream data, the service normalizes it, and the frontend renders the typed response.

## Implementation Design

### Main Interfaces

Backend service boundary:

```ts
interface WeatherService {
  getWeatherByCity(input: CityWeatherInput): Promise<WeatherReport>;
  getWeatherByCoordinates(input: CoordinateWeatherInput): Promise<WeatherReport>;
}
```

Backend upstream client boundary:

```ts
interface OpenMeteoClient {
  searchLocations(input: GeocodingSearchInput): Promise<GeocodingLocation[]>;
  getForecast(input: ForecastInput): Promise<OpenMeteoForecast>;
}
```

Frontend API client boundary:

```ts
interface WeatherApi {
  getWeatherByCity(city: string): Promise<WeatherReport>;
  getWeatherByCoordinates(input: Coordinates): Promise<WeatherReport>;
}
```

### Data Models

`WeatherReport` should be the backend response shape and the frontend display contract. Define weather-related types in individual files rather than a single large type file. Backend type files should live near the service boundary under `backend/src/services/types/`; frontend type files should live under `frontend/src/types/weather/`.

- `location`: `name`, optional `region`, `country`, `latitude`, `longitude`, `timezone`.
- `current`: `temperatureCelsius`, `feelsLikeCelsius`, `humidityPercent`, `windSpeedKmh`, `precipitationMm`, `conditionCode`, `conditionLabel`, `observedAt`.
- `forecast`: exactly seven `DailyForecast` items with `date`, `weekday`, `highCelsius`, `lowCelsius`, optional `precipitationProbabilityPercent`, `precipitationMm`, `conditionCode`, and `conditionLabel`.
- `source`: minimal metadata such as `provider: "open-meteo"` and `retrievedAt`.

Error responses should follow one shape across weather endpoints:

- `error.code`: stable application code such as `CITY_REQUIRED`, `CITY_NOT_FOUND`, `INVALID_COORDINATES`, `WEATHER_PROVIDER_UNAVAILABLE`.
- `error.message`: safe user-facing message.

No database schema is needed. The feature must not store searches, preferences, or geolocation coordinates.

### API Endpoints

- `GET /city-weather-reports?city={city}`: resolves a city through Open-Meteo Geocoding and returns one normalized weather report for the best match.
- `GET /coordinate-weather-reports?latitude={latitude}&longitude={longitude}`: returns one normalized weather report for browser-provided coordinates. The display location may use the coordinate location plus timezone/country context available from upstream forecast data; reverse geocoding is not required for v1.

Both endpoints return `200` for success, `422` for validation/business errors, and `500` for upstream or unexpected infrastructure errors. Responses are JSON and should not expose raw Open-Meteo payloads.

## Integration Points

The backend integrates with Open-Meteo Geocoding and Forecast APIs over HTTPS. No API key is required for the intended v1 usage. The geocoding request should use the city name with a small result count and language `en`. The forecast request should use metric units, `timezone=auto`, `forecast_days=7`, current variables for temperature, apparent temperature, relative humidity, precipitation, weather code, and wind speed, plus daily variables for high/low temperature, precipitation, and weather code.

The Open-Meteo client should set explicit request timeouts using `AbortController`. Failed fetches, non-OK upstream responses, malformed upstream payloads, and missing required forecast arrays should be treated as infrastructure failures and returned as the project's `500` error category. Empty geocoding results and invalid user inputs remain business errors with `422`.

Browser geolocation is a frontend-only integration through `navigator.geolocation.getCurrentPosition`. It must be triggered by an explicit user action, handle unsupported/denied/timeout states, and continue to allow manual city search.

## Testing Approach

### Unit Tests

Add Vitest for frontend and backend unit tests. Backend unit tests should cover:

- city validation, coordinate validation, and whitespace handling;
- city-not-found behavior when geocoding returns no results;
- weather code mapping with known, unknown, and missing codes;
- normalization of current and seven-day forecast data;
- upstream failure classification without leaking raw provider details.

Frontend unit/component tests should cover:

- empty input validation and accessible error text;
- duplicate submit prevention while loading;
- rendering current metrics and seven forecast entries;
- geolocation unsupported, denied, and success paths with mocked browser APIs;
- status messaging for loading and updated results.

Mock only external boundaries: Open-Meteo client on the backend and fetch/geolocation on the frontend.

### Integration Tests

Add Supertest for backend API integration tests against the Express app without binding a network port. To support this, split app creation from server listening, for example `createApp()` plus a separate listen entrypoint. Cover:

- `GET /city-weather-reports` success with mocked Open-Meteo client;
- `422` for missing city and no geocoding matches;
- `GET /coordinate-weather-reports` success;
- `422` for invalid latitude/longitude;
- `500` for upstream timeout or malformed provider response.

### E2E Tests

Add Playwright for one browser-level flow using the frontend and backend together:

- search for a valid city and see current weather plus seven forecast entries;
- submit empty input and see validation without network search;
- simulate geolocation denial and confirm manual search remains available.

Use a deterministic backend test mode or request interception so E2E tests do not depend on live Open-Meteo availability.

## Development Sequencing

### Build Order

1. Split backend app bootstrap from listener and add test tooling, because route integration tests need an importable Express app.
2. Add backend Open-Meteo data client with typed request/response parsing and timeout behavior.
3. Add backend weather service normalization, weather code mapping, and business/infrastructure error types.
4. Add backend weather routes and wire them into the app.
5. Add backend and frontend weather type files, keeping each file focused on one contract group.
6. Add frontend constants and API service.
7. Add dashboard hook and presentational components.
8. Replace `App.tsx` placeholder with `WeatherDashboardView` while preserving health/API status only if it remains useful and unobtrusive.
9. Add unit, integration, and E2E coverage, then run lint, typecheck, build, and tests.

### Technical Dependencies

- Node runtime must provide global `fetch` and `AbortController`, which is compatible with the current TypeScript target and modern Node usage.
- Open-Meteo availability is required in production-like runtime, but tests should not require live upstream calls.
- Vite client configuration should use a `VITE_API_BASE_URL` value with a default suitable for local development.

## Monitoring and Observability

There is no existing Prometheus or Grafana infrastructure in this repository. The implementation should still make future observability straightforward:

- Log backend weather request failures at `warn` for business errors and `error` for infrastructure failures.
- Include sanitized context only: endpoint, error code, upstream status when available, and duration. Do not log raw coordinates unless needed for debugging and never persist them.
- Add lightweight duration measurement around Open-Meteo calls.
- If metrics infrastructure is introduced later, expose counters for weather requests by endpoint/status/error code and histograms for upstream latency.

## Technical Considerations

### Main Decisions

- Separate city and coordinate endpoints were chosen to keep browser geolocation flow explicit and avoid an overloaded endpoint with mutually exclusive query parameters.
- Metric-only units were chosen for v1 to keep normalization, labels, and tests simple.
- Backend response normalization is required so the frontend renders one stable contract and remains independent of Open-Meteo field names.
- Open-Meteo access remains in `backend/src/data` instead of routes or frontend code, matching project boundaries and keeping third-party failure handling centralized.
- Weather code labels should use a mapping object to satisfy the project rule that avoids `switch/case`.
- Adding Vitest, Supertest, and Playwright is justified because the current scaffold has no working automated tests and this feature spans UI, HTTP, and external integration boundaries.

### Known Risks

- Open-Meteo schemas can omit optional fields. Mitigation: validate required fields and treat optional precipitation probability as absent rather than failing the full response.
- City ambiguity may choose a location the user did not intend. Mitigation: display region/country clearly and keep the search editable for follow-up.
- Browser geolocation may be denied, unavailable, or require secure context. Mitigation: manual search remains the primary path and geolocation errors are non-blocking.
- Live upstream calls can make tests flaky. Mitigation: mock provider boundaries and use deterministic E2E fixtures.
- The current app uses direct `http://localhost:3000/health` in React. Mitigation: centralize API base URL in a frontend service and type `VITE_API_BASE_URL`.

### Conformance with Rules

- `.codex/rules/code-standards.md`: use English identifiers/messages, camelCase/PascalCase naming, named constants for limits/timeouts, guard clauses, object parameters, no `switch/case`, verb-based function names, and small functions.
- `.codex/rules/test.md`: add focused tests for new behavior, keep tests independent, use Arrange/Act/Assert or Given/When/Then consistently, mock time where relevant, and clean up mocks/timers.
- `.codex/rules/react.md`: use functional TypeScript components, keep state in the dashboard hook/view boundary, pass explicit props, keep components small, and use Tailwind utilities.
- `.codex/rules/http.md`: use JSON responses, `GET` for read-only resources, plural kebab-case resource names, `200` success, `422` business errors, and `500` infrastructure errors.
- `.codex/rules/folder-structure.md`: place routes, services, data clients, views, hooks, services, types, constants, utils, and components in their prescribed directories.
- Type organization preference: split weather types into individual files for both frontend and backend instead of consolidating all contracts into one file.
- `DESIGN.md`: use the dark Spotify-inspired direction, compact typography, pill controls, restrained green accent for primary actions, and accessible contrast.

### Conformance with Skills

- `.codex/skills/create-techspec`: this document follows the required template, is derived from `tasks/prd-weather-dashboard/prd.md`, and is saved as `tasks/prd-weather-dashboard/techspec.md`.
- `.codex/skills/frontend-design`: applicable during implementation of the dashboard UI because the feature includes a frontend experience and must follow `DESIGN.md`.
- `.codex/skills/ui-ux-pro-max`: applicable as optional design-review guidance for responsive and accessible dashboard UI decisions.

### Relevant and Dependent Files

- `tasks/prd-weather-dashboard/prd.md`
- `tasks/prd-weather-dashboard/techspec.md`
- `DESIGN.md`
- `.codex/rules/code-standards.md`
- `.codex/rules/test.md`
- `.codex/rules/react.md`
- `.codex/rules/http.md`
- `.codex/rules/folder-structure.md`
- `backend/src/index.ts`
- `backend/package.json`
- `backend/tsconfig.json`
- `frontend/src/App.tsx`
- `frontend/src/main.tsx`
- `frontend/src/index.css`
- `frontend/src/components/ui/button.tsx`
- `frontend/src/lib/utils.ts`
- `frontend/package.json`
- `frontend/tsconfig.json`
- `frontend/vite.config.ts`
- `frontend/eslint.config.js`
