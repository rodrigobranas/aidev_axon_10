# Task 1.0: Backend Weather API

## Overview

Build the Express backend weather resource that resolves city names or browser coordinates through Open-Meteo, normalizes current weather and seven-day forecast data, and exposes JSON endpoints consumed by the frontend only through internal API routes.

<skills>
### Conformance with Skills

- `create-tasks`: task structure, deliverables, success criteria, and test coverage expectations.
</skills>

<rules>
### Conformance with Rules

- `.codex/rules/code-standards.md`
- `.codex/rules/test.md`
- `.codex/rules/http.md`
- `.codex/rules/folder-structure.md`
</rules>

<requirements>

- Split Express app creation from server listening so Supertest can exercise the app without binding a network port.
- Keep all Open-Meteo access in backend data/service boundaries; the frontend must never call Open-Meteo directly.
- Add city and coordinate weather endpoints that return normalized JSON weather reports.
- Return `422` for validation and business-rule errors such as missing city, no city match, or invalid coordinates.
- Return `500` for provider, timeout, malformed payload, or unexpected infrastructure failures without leaking raw upstream payloads.
- Normalize weather responses to include location, current weather, exactly seven forecast entries, and minimal source metadata.
- Map Open-Meteo weather codes to human-readable labels without `switch/case`.
- Keep geolocation coordinates non-persistent and avoid logging sensitive raw coordinate values.

</requirements>

## Subtasks

- [ ] 1.1 Split backend app bootstrap into importable app creation and listener startup.
- [ ] 1.2 Add backend Vitest and Supertest configuration needed for unit and route integration tests.
- [ ] 1.3 Add focused backend weather type files for service inputs, normalized responses, provider DTOs, and error models.
- [ ] 1.4 Add the Open-Meteo data client for geocoding and forecast requests, including explicit timeouts and upstream response checks.
- [ ] 1.5 Add the weather code mapper using object-based mappings.
- [ ] 1.6 Add the weather service for city validation, coordinate validation, provider orchestration, error classification, and response normalization.
- [ ] 1.7 Add weather routes for `GET /city-weather-reports` and `GET /coordinate-weather-reports`.
- [ ] 1.8 Register weather routes and central error handling in the Express app.
- [ ] 1.9 Add backend unit tests for validation, city-not-found behavior, weather code mapping, normalization, and upstream failure classification.
- [ ] 1.10 Add backend integration tests for successful city lookup, missing city, no geocoding matches, successful coordinate lookup, invalid coordinates, and provider failure responses.

## Implementation Details

Reference `tasks/prd-weather-dashboard/techspec.md` sections:

- `System Architecture`
- `Implementation Design`
- `Data Models`
- `API Endpoints`
- `Integration Points`
- `Testing Approach`
- `Development Sequencing`
- `Conformance with Rules`

## Success Criteria

- Backend exposes both weather report endpoints with the HTTP statuses and JSON error shape defined in the tech spec.
- Weather reports contain normalized location, current weather, exactly seven daily forecast entries, and source metadata.
- Empty city, unresolved city, invalid latitude, and invalid longitude are handled as business errors.
- Open-Meteo timeout, failed fetch, non-OK response, malformed payload, and missing required forecast data are handled as infrastructure errors.
- Backend tests cover the business goal that valid users receive useful current weather and seven-day forecasts while invalid or unavailable cases produce safe recoverable errors.

## Task Tests

- [ ] Unit tests for weather service validation, normalization, code mapping, and error classification.
- [ ] Integration tests for both weather endpoints using Supertest with mocked Open-Meteo boundaries.
- [ ] E2E tests are not part of this task; they are covered by Task 3.0.

## Relevant Files

- `tasks/prd-weather-dashboard/prd.md`
- `tasks/prd-weather-dashboard/techspec.md`
- `backend/src/index.ts`
- `backend/src/routes/weatherRoutes.ts`
- `backend/src/services/weatherService.ts`
- `backend/src/services/weatherCodeMapper.ts`
- `backend/src/services/types/*`
- `backend/src/data/openMeteoClient.ts`
- `backend/package.json`
- `backend/tsconfig.json`
- `backend/vitest.config.ts`
