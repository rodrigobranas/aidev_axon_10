# Task 2.0: Localize Dashboard UI and Validate User Flows

## Overview

Wire the language foundation into the Weather Dashboard UI by adding the accessible compact `EN/ES` header toggle, passing translated copy into dashboard components, and validating end-to-end user behavior across English and Spanish. This task must preserve existing weather search, geolocation, forecast, unit, and provider-data behavior.

<skills>
### Conformance with Skills

- `create-tasks`: this task file follows the project task template and is derived from `tasks/prd-language-toggle/prd.md` and `tasks/prd-language-toggle/techspec.md`.
- `execute-task`: applicable when this task is later implemented from the generated task file.
- `frontend-design`: required during implementation because this task changes visible React UI, header controls, responsive layout, and component copy.
- `ui-ux-pro-max`: applicable during implementation review for accessible toggle behavior, state indication, responsive Spanish copy, and visual polish.
- `execute-qa`: applicable after implementation to validate PRD and tech spec acceptance coverage.
</skills>

<rules>
### Conformance with Rules

- `.codex/rules/code-standards.md`: keep implementation names clear, avoid duplicating literal UI strings, and preserve existing behavior boundaries.
- `.codex/rules/test.md`: add component, integration, and E2E coverage for user-visible behavior and business goals.
- `.codex/rules/react.md`: use focused functional components, explicit props, Tailwind utilities, and state-driven rendering.
- `.codex/rules/folder-structure.md`: place new and updated weather UI files in the prescribed frontend directories.
- `DESIGN.md`: keep the compact dashboard control consistent with the dark Spotify-inspired dashboard direction, with sufficient contrast and active state that does not rely on color alone.
</rules>

<requirements>

- Add a compact `EN/ES` language switch in the dashboard header.
- Make the language switch available before and after weather searches.
- Make the active language visually identifiable without relying on color alone.
- Make the active language programmatically identifiable to assistive technologies.
- Ensure the language switch is keyboard operable and has an accessible name.
- Localize all visible application-controlled dashboard labels, buttons, headings, empty states, loading states, validation messages, error messages, current-weather labels, and forecast labels.
- Ensure language switching updates already-loaded results without a new search.
- Ensure language switching does not clear current city input or displayed weather results.
- Ensure language switching does not change weather values, units, icons, location names, condition labels, dates, or provider-sourced data.
- Ensure loading, empty, validation, and error states use the active language whenever displayed.
- Ensure the dashboard does not mix English and Spanish for application-controlled UI text while one language is active.
- Ensure Spanish copy remains readable and does not overlap or truncate important meaning on mobile or desktop.
- Do not add backend language parameters, backend localization, persistence, browser-locale detection, or additional languages.

</requirements>

## Subtasks

- [x] 2.1 Add the `LanguageToggle` weather component with accessible name, selected-state semantics, and keyboard support.
- [x] 2.2 Update `WeatherHeader` to render the compact `EN/ES` control and active-language state.
- [x] 2.3 Derive localized dashboard copy in `WeatherDashboardView` from the translation helpers.
- [x] 2.4 Pass translated props into weather dashboard presentational components.
- [x] 2.5 Localize search, geolocation, empty, loading, validation, error, current-weather, metric, and forecast UI copy.
- [x] 2.6 Verify provider-sourced labels, locations, dates, units, icons, and weather values remain unchanged.
- [x] 2.7 Add component tests for `LanguageToggle` accessibility, selected state, keyboard operation, and callbacks.
- [x] 2.8 Add frontend integration tests for initial English, Spanish switching, switching back to English, translated dashboard states, preserved loaded results, and provider data remaining unchanged.
- [x] 2.9 Add Playwright tests for default English, visible header control before and after search, Spanish switching, no extra weather request, refresh reset, keyboard operation, and mobile/desktop layout integrity.
- [x] 2.10 Run frontend lint, typecheck, build, unit tests, integration tests, and E2E tests.

## Implementation Details

Follow the technical design in `tasks/prd-language-toggle/techspec.md`, especially the sections "Component Overview", "Data Models", "Integration Points", "Testing Approach", "Development Sequencing", "Technical Considerations", and "Relevant and Dependent Files".

## Success Criteria

- Users can switch between English and Spanish from the dashboard header.
- English is shown by default and after switching back from Spanish.
- All application-controlled dashboard UI text updates immediately when the active language changes.
- Loaded weather results and user input survive language switches.
- Language switching does not create weather API traffic.
- Provider-sourced weather data remains untranslated and unchanged.
- The `EN/ES` control is discoverable, keyboard operable, and screen-reader understandable.
- Spanish text fits the responsive dashboard layout on mobile and desktop.
- All task-specific component, integration, and E2E tests pass.

## Task Tests

- [x] Unit/component tests for `LanguageToggle` accessibility, keyboard behavior, selected state, and callbacks.
- [x] Integration tests for English default, Spanish switching, switching back to English, translated validation/loading/empty/error/result states, loaded result preservation, and provider data remaining unchanged.
- [x] E2E tests for browser refresh reset, no extra API requests during language switch, keyboard operation, and responsive mobile/desktop Spanish layout.
- [x] Existing frontend tests remain passing.

## Relevant Files

- `tasks/prd-language-toggle/prd.md`
- `tasks/prd-language-toggle/techspec.md`
- `DESIGN.md`
- `frontend/src/App.tsx`
- `frontend/src/components/weather/LanguageToggle.tsx`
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
- `frontend/src/constants/weatherTranslations.ts`
- `frontend/src/hooks/useWeatherDashboard.ts`
- `frontend/src/utils/weatherTranslation.ts`
- `frontend/src/views/WeatherDashboardView.tsx`
- `frontend/src/views/WeatherDashboardView.test.tsx`
- `frontend/src/hooks/useWeatherDashboard.test.tsx`
- `frontend/tests/e2e/weatherDashboard.spec.ts`
- `frontend/src/test/weatherFixtures.ts`
- `frontend/tests/e2e/weatherReportFixture.ts`
