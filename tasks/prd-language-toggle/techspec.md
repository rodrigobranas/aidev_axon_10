# Technical Specification

## Executive Summary

The Language Toggle will be implemented entirely in the Vite React frontend. The backend weather API, Open-Meteo integration, and persisted data model remain unchanged. The selected language will be stored only in React memory, defaulting to English on every fresh app load and resetting on refresh, tab close, or a new visit.

The implementation should introduce a small typed translation layer, a compact accessible `EN/ES` header control, and language-aware rendering across existing dashboard components. Weather reports remain raw API data; only application-controlled UI strings are translated. Weather condition labels, location names, dates, units, and provider-sourced values remain unchanged for this release.

## System Architecture

### Component Overview

- `frontend/src/types/weather/Language.ts`: new union type for supported dashboard languages, `en` and `es`.
- `frontend/src/types/weather/TranslationKey.ts`: new type derived from the translation dictionary keys if needed for typed lookups.
- `frontend/src/constants/weatherTranslations.ts`: new English and Spanish dictionaries for application-controlled dashboard UI text, status text, validation messages, and error copy.
- `frontend/src/utils/weatherTranslation.ts`: new pure helpers for language fallback and parameter interpolation for dynamic messages.
- `frontend/src/components/weather/LanguageToggle.tsx`: new compact header control labeled `EN/ES`, with visible active state and programmatic current-language state.
- `frontend/src/components/weather/WeatherHeader.tsx`: modified to receive active language, translated copy, and render `LanguageToggle`.
- `frontend/src/hooks/useWeatherDashboard.ts`: modified to own `language`, expose `setLanguage`, and store status/error state as codes or translation keys rather than fixed English strings where practical.
- `frontend/src/views/WeatherDashboardView.tsx`: modified to pass translation output and language state into presentational components.
- `frontend/src/components/weather/*`: modified existing presentational components to receive translated labels, headings, placeholders, action text, and messages through explicit props.
- `frontend/src/App.tsx`: modified only if needed to provide a root-level language effect or wrapper for setting the app/document language.

Data flow: `useWeatherDashboard` owns the active `Language` in memory and defaults to `en`; `WeatherDashboardView` derives localized UI strings from translation helpers; components render explicit translated props; `LanguageToggle` updates only frontend state; language switching re-renders visible UI without clearing input, clearing reports, or calling the weather API.

## Implementation Design

### Main Interfaces

Supported language:

```ts
type Language = 'en' | 'es'
```

Translation lookup boundary:

```ts
interface TranslateInput {
  language: Language
  key: TranslationKey
  values?: Record<string, string>
}
```

Dashboard language state:

```ts
interface WeatherDashboardState {
  language: Language
  setLanguage(language: Language): void
}
```

Toggle component boundary:

```ts
interface LanguageToggleProps {
  language: Language
  onLanguageChange(language: Language): void
}
```

Translated weather component boundary:

```ts
interface WeatherCopy {
  searchLabel: string
  searchPlaceholder: string
  searchAction: string
  forecastHeading: string
}
```

### Data Models

No backend data models, database schemas, or API response models change.

The existing `WeatherReport`, `CurrentWeather`, `DailyForecast`, `DashboardError`, and `WeatherDashboardState` types remain the weather data source. The dashboard state should be extended with frontend-only `language`.

The translation dictionary should be a typed nested object or flattened key map that includes:

- static labels: dashboard title, subtitle, input label, buttons, headings, metric labels, state headings;
- dynamic status messages: initial status, loading city, loading location, updated location;
- validation and error messages: empty city, geolocation unavailable, geolocation denied, provider unavailable, unknown error;
- accessibility labels: language control name, active-language announcement, and root/header control descriptions.

English is the canonical fallback. Spanish must define every key for the release, but the lookup helper should fall back to English when a key is missing to satisfy PRD fallback behavior.

Dynamic messages should use named placeholders, such as `{city}` and `{location}`, instead of string concatenation so Spanish word order can differ from English.

### API Endpoints

No API endpoint changes are required.

Existing endpoints continue unchanged:

- `GET /city-weather-reports?city={city}`: returns one weather report.
- `GET /coordinate-weather-reports?latitude={latitude}&longitude={longitude}`: returns one weather report.

The frontend must not add a language query parameter. The backend must not localize error messages, weather condition labels, location names, dates, or provider data for this release.

## Integration Points

No new external integrations are required. The frontend continues using the existing backend weather API through `frontend/src/services/weatherApi.ts`.

The only browser integration is the document or app-root language attribute. When the active language changes, the app should update the relevant root `lang` value to `en` or `es` for assistive technology pronunciation and language semantics. This update must be derived from React state only and must not use local storage, session storage, cookies, URL state, user accounts, or backend persistence.

Weather condition labels should remain as delivered by the current weather report contract. The frontend may still use condition labels for visual tone classification through `getConditionTone`, but it must not translate those labels in the first release.

## Testing Approach

### Unit Tests

Add frontend Vitest coverage for translation helpers and component behavior:

- English is selected by default.
- Spanish translations exist for all required keys.
- missing Spanish keys fall back to English.
- named interpolation supports city and location messages.
- `LanguageToggle` exposes an accessible name and current selected language.
- `LanguageToggle` is keyboard operable and calls `onLanguageChange`.
- root/app `lang` update follows the active language and resets to English on a fresh render.
- translated validation, loading, empty, error, current weather, and forecast labels render in the active language.

Dashboard hook tests should verify language switching does not clear `city`, `report`, `error`, `geolocationStatus`, or `lastSubmittedCity`, and does not call `weatherApi`.

### Integration Tests

Frontend integration tests should render `WeatherDashboardView` with deterministic `WeatherApi` mocks and verify:

- initial dashboard copy is English;
- clicking the `EN/ES` control switches application-controlled UI text to Spanish;
- switching back restores English;
- loaded weather results remain visible across language switches;
- active language affects future validation and error states;
- provider-sourced location and condition labels remain unchanged.

Backend integration tests do not need changes because the API contract and provider behavior remain unchanged.

### E2E Tests

Add Playwright coverage for browser-level behavior:

- load the dashboard and verify English is the default language;
- verify the compact `EN/ES` control is visible in the header before and after a search;
- switch to Spanish and verify header, search, empty/loading/error, metric labels, and forecast headings update;
- search with mocked weather data, switch language, and verify no extra city-weather request is triggered;
- refresh the page and verify the UI returns to English;
- operate the language control with keyboard navigation;
- verify mobile and desktop layouts do not overlap or truncate important Spanish copy.

Use existing request interception and deterministic weather fixtures so E2E tests do not depend on live Open-Meteo availability.

## Development Sequencing

### Build Order

1. Add `Language` type, typed translation dictionary, and translation helper first so all components consume one stable copy source.
2. Add helper unit tests for fallback and interpolation before wiring translated UI.
3. Refactor dashboard status/error handling to preserve codes or translation keys where needed, avoiding stale English strings after language changes.
4. Add `language` and `setLanguage` to `useWeatherDashboard`, defaulting to `en` without persistence.
5. Add `LanguageToggle` and place it in `WeatherHeader`.
6. Pass translated strings through `WeatherDashboardView` into existing weather components with explicit props.
7. Add the root `lang` update tied to active language state.
8. Update component, hook, and Playwright tests for switching, reset, accessibility, and no extra API requests.
9. Run frontend lint, typecheck, build, unit tests, and E2E tests.

### Technical Dependencies

- Existing weather dashboard components and tests must remain in place.
- React state and props are sufficient; no i18n package is required for the first two-language, frontend-only release.
- Playwright is already available in the frontend test tooling.
- No backend, database, infrastructure, authentication, or external provider dependency blocks this feature.

## Monitoring and Observability

No backend metrics, logs, or Grafana dashboard changes are required because language switching is frontend-only and must not create API traffic.

Frontend observability should remain test-driven:

- preserve existing screen-reader status updates through `DashboardShell`;
- ensure status text is recomputed in the active language;
- avoid analytics or event logging for language selection;
- verify with tests that language switching does not trigger weather API calls.

If product analytics are introduced later, language toggles could be tracked as non-sensitive UI events, but analytics are outside this release.

## Technical Considerations

### Main Decisions

- Dashboard hook ownership is chosen for `language` because the weather dashboard is the only translated surface in scope and the state must reset naturally with a fresh app load.
- A typed in-repo translation dictionary is chosen over adding an i18n dependency because this release supports only English and Spanish, no persistence, no route localization, and no plural/date/number localization.
- English fallback is implemented in the translation helper so missing Spanish copy never breaks visible UI.
- Dynamic status/error strings should be represented as keys plus values where practical. This prevents stale English text when a user switches to Spanish after validation or after results are loaded.
- A compact `EN/ES` header control is required. The visual design should show both labels and mark the active language with text treatment, shape, or an explicit selected indicator, not color alone.
- Root `lang` updates are included for accessibility, but the value is not persisted outside React memory.
- Weather condition labels stay untranslated because they are part of the weather report contract and the PRD excludes provider/weather-data translation.

### Known Risks

- Some current dashboard strings are hard-coded inside presentational components. Mitigation: move those strings to explicit translated props without changing weather behavior.
- Error state currently stores an English message string. Mitigation: preserve stable error codes or translation keys and derive localized messages during render.
- The `EN/ES` control can become ambiguous to screen readers if only visual state is used. Mitigation: provide an accessible name, selected-state semantics, and tests for keyboard operation and state exposure.
- Spanish copy may be longer than current English labels. Mitigation: use responsive layout checks, avoid fixed text widths, and add E2E coverage for mobile and desktop.
- Updating `document.documentElement.lang` directly can leak across tests. Mitigation: isolate the effect and restore or assert default language in test setup.

### Conformance with Rules

- `.codex/rules/code-standards.md`: new identifiers remain English, functions use verb-based camelCase names, constants avoid magic numbers, and translation maps avoid `switch/case`.
- `.codex/rules/test.md`: new behavior requires independent unit, integration, and E2E coverage using clear Arrange/Act/Assert structure.
- `.codex/rules/react.md`: use functional TypeScript components, keep state close to the dashboard, pass explicit props, keep components focused, and use Tailwind utilities.
- `.codex/rules/folder-structure.md`: place types, constants, utilities, hooks, components, and views in the prescribed frontend directories.
- `.codex/rules/http.md`: no endpoint changes are required; existing JSON read endpoints remain unchanged.
- `DESIGN.md`: the language control should follow the dark Spotify-inspired dashboard direction, compact pill geometry, sufficient contrast, and a functional active state that does not rely on color alone.

### Conformance with Skills

- `.codex/skills/create-techspec`: this document follows the required template, is derived from `tasks/prd-language-toggle/prd.md`, includes project analysis and clarifications, and is saved as `tasks/prd-language-toggle/techspec.md`.
- `.codex/skills/frontend-design`: applicable during implementation because the feature changes visible React UI and must follow `DESIGN.md`.
- `.codex/skills/ui-ux-pro-max`: applicable as optional UI/UX review guidance for accessible language controls, responsive Spanish copy, and visual polish.

### Relevant and Dependent Files

- `tasks/prd-language-toggle/prd.md`
- `tasks/prd-language-toggle/techspec.md`
- `tasks/prd-unit-system-toggle/techspec.md`
- `DESIGN.md`
- `.codex/rules/code-standards.md`
- `.codex/rules/test.md`
- `.codex/rules/react.md`
- `.codex/rules/http.md`
- `.codex/rules/folder-structure.md`
- `frontend/src/App.tsx`
- `frontend/src/components/weather/WeatherHeader.tsx`
- `frontend/src/components/weather/CitySearchForm.tsx`
- `frontend/src/components/weather/GeolocationButton.tsx`
- `frontend/src/components/weather/CurrentWeatherSummary.tsx`
- `frontend/src/components/weather/ForecastList.tsx`
- `frontend/src/components/weather/WeatherMetricGrid.tsx`
- `frontend/src/components/weather/EmptyWeatherState.tsx`
- `frontend/src/components/weather/ErrorWeatherState.tsx`
- `frontend/src/components/weather/LoadingWeatherState.tsx`
- `frontend/src/components/weather/DashboardShell.tsx`
- `frontend/src/constants/weather.ts`
- `frontend/src/hooks/useWeatherDashboard.ts`
- `frontend/src/types/weather/WeatherDashboardState.ts`
- `frontend/src/types/weather/DashboardError.ts`
- `frontend/src/utils/weatherFormatting.ts`
- `frontend/src/views/WeatherDashboardView.tsx`
- `frontend/src/views/WeatherDashboardView.test.tsx`
- `frontend/src/hooks/useWeatherDashboard.test.tsx`
- `frontend/tests/e2e/weatherDashboard.spec.ts`
- `frontend/src/test/weatherFixtures.ts`
- `frontend/tests/e2e/weatherReportFixture.ts`
