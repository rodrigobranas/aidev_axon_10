# Task 2.0: Frontend Weather Dashboard

## Overview

Build the Vite React weather dashboard experience with a typed backend API client, local dashboard state hook, optional browser geolocation flow, accessible state messaging, and responsive dark-theme UI components for current weather and seven-day forecast results.

<skills>
### Conformance with Skills

- `create-tasks`: task structure, deliverables, success criteria, and test coverage expectations.
- `frontend-design`: dashboard UI implementation must follow `DESIGN.md` and create a polished production-grade frontend experience.
- `ui-ux-pro-max`: optional review guidance for responsive, accessible, and usable dashboard UI decisions.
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

- Add a typed frontend API service that calls only the backend weather endpoints.
- Add focused frontend weather types, constants, and any small utilities needed by the dashboard.
- Add `useWeatherDashboard` for city search, loading state, validation state, duplicate-submit prevention, successful results, recoverable errors, geolocation, and assistive status messaging.
- Add UI components for city search, geolocation action, empty state, loading state, error state, current weather summary, weather metrics, and seven-day forecast list.
- Replace the placeholder application screen with `WeatherDashboardView`.
- Keep manual city search available before and after geolocation attempts.
- Treat browser geolocation as optional, permission-based data and do not persist coordinates.
- Follow the dark Spotify-inspired design direction in `DESIGN.md` with compact typography, rounded controls, restrained accent usage, responsive layout, and accessible contrast.
- Ensure form controls have accessible names and validation/errors/status changes are available to assistive technologies.

</requirements>

## Subtasks

- [x] 2.1 Add frontend weather response, UI state, geolocation, current weather, and forecast type files.
- [x] 2.2 Add weather constants for metric labels, request timeout values, condition display values, and user-facing messages where appropriate.
- [x] 2.3 Add the typed weather API service using `VITE_API_BASE_URL` with a local development default.
- [x] 2.4 Add `useWeatherDashboard` to manage manual city search, loading, duplicate submissions, errors, results, geolocation, and assistive status text.
- [x] 2.5 Add presentational weather components for search, geolocation, empty/loading/error states, current summary, metrics, and forecast entries.
- [x] 2.6 Add `WeatherDashboardView` to compose the hook and components into the final dashboard experience.
- [x] 2.7 Replace the current `App.tsx` placeholder with the weather dashboard while preserving health/API status only if it remains useful and unobtrusive.
- [x] 2.8 Add frontend unit tests for API client request/error behavior.
- [x] 2.9 Add hook and component tests for empty input validation, duplicate-submit prevention, loading and updated-result status messaging, geolocation unsupported/denied/success paths, current metrics rendering, and seven forecast entries.
- [x] 2.10 Verify responsive and accessible rendering for mobile and desktop states.

## Implementation Details

Reference `tasks/prd-weather-dashboard/techspec.md` sections:

- `System Architecture`
- `Implementation Design`
- `Data Models`
- `Integration Points`
- `Testing Approach`
- `Development Sequencing`
- `Conformance with Rules`
- `DESIGN.md` as referenced by the tech spec and project instructions

## Success Criteria

- Users can search by city, receive a normalized weather result from the backend, and perform a new search after results display.
- Users see current temperature, feels-like temperature, humidity, wind speed, precipitation, condition label, update time, and seven readable forecast entries.
- Empty, loading, validation, not-found, provider-error, geolocation-denied, geolocation-unsupported, and initial empty states are clear and recoverable.
- Manual search remains fully usable when geolocation is denied, ignored, unsupported, or fails.
- The dashboard is keyboard usable, screen-reader aware, responsive on mobile and desktop, and visually aligned with `DESIGN.md`.
- Frontend tests cover the business goal that users can obtain and understand weather results without relying on direct third-party API access.

## Task Tests

- [x] Unit tests for the frontend weather API client and error mapping.
- [x] Unit tests for `useWeatherDashboard` state transitions and geolocation flows.
- [x] Component tests for form validation, loading/status messaging, rendered current metrics, rendered seven-day forecast, and accessible error text.
- [ ] E2E tests are not part of this task; they are covered by Task 3.0.

## Relevant Files

- `tasks/prd-weather-dashboard/prd.md`
- `tasks/prd-weather-dashboard/techspec.md`
- `DESIGN.md`
- `frontend/src/App.tsx`
- `frontend/src/views/WeatherDashboardView.tsx`
- `frontend/src/components/weather/*`
- `frontend/src/hooks/useWeatherDashboard.ts`
- `frontend/src/services/weatherApi.ts`
- `frontend/src/types/weather/*`
- `frontend/src/constants/weather.ts`
- `frontend/src/index.css`
- `frontend/src/components/ui/button.tsx`
- `frontend/src/lib/utils.ts`
- `frontend/package.json`
- `frontend/tsconfig.json`
- `frontend/vite.config.ts`
- `frontend/eslint.config.js`
