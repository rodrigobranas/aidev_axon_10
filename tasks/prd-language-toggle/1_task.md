# Task 1.0: Build Language Infrastructure and State

## Overview

Create the frontend language foundation for the Weather Dashboard, including supported language types, typed translations, translation helpers, in-memory dashboard language state, and root language semantics. This task must not change backend contracts or persist language preferences.

<skills>
### Conformance with Skills

- `create-tasks`: this task file follows the project task template and is derived from `tasks/prd-language-toggle/prd.md` and `tasks/prd-language-toggle/techspec.md`.
- `execute-task`: applicable when this task is later implemented from the generated task file.
- `frontend-design`: applicable during implementation because root language behavior supports the translated frontend experience.
- `ui-ux-pro-max`: applicable during implementation review for accessibility and language-state UX.
</skills>

<rules>
### Conformance with Rules

- `.codex/rules/code-standards.md`: use English identifiers, typed constants, clear helper names, and avoid magic strings outside the translation dictionary.
- `.codex/rules/test.md`: add isolated unit and hook tests with clear Arrange, Act, Assert structure.
- `.codex/rules/react.md`: keep dashboard state close to the dashboard, use functional TypeScript React patterns, and expose explicit state boundaries.
- `.codex/rules/folder-structure.md`: place new types, constants, utilities, and hook updates in the prescribed frontend folders.
</rules>

<requirements>

- Add typed support for English and Spanish dashboard languages.
- Add a typed translation dictionary for application-controlled dashboard text.
- Add translation lookup behavior with English fallback for missing non-English copy.
- Add named interpolation support for dynamic status, validation, and error messages.
- Store the active language only in React memory.
- Default the dashboard language to English on every fresh app load.
- Expose language state and update behavior from the dashboard hook.
- Ensure switching language does not clear city input, weather reports, dashboard errors, geolocation status, or last submitted city.
- Ensure switching language does not trigger weather API requests.
- Update the root or app language attribute from React state only.
- Do not use local storage, session storage, cookies, URL state, backend data, or user accounts for language preference.
- Do not change backend API contracts or weather provider behavior.

</requirements>

## Subtasks

- [x] 1.1 Add `Language` and translation-key typing for supported dashboard languages.
- [x] 1.2 Add English and Spanish translation dictionaries for application-controlled dashboard copy.
- [x] 1.3 Add pure translation helpers for fallback and named interpolation.
- [x] 1.4 Refactor dashboard status and error state to use stable codes or translation keys where needed.
- [x] 1.5 Extend `useWeatherDashboard` with `language` and `setLanguage`, defaulting to English without persistence.
- [x] 1.6 Add root or app-level `lang` updates derived from active React language state.
- [x] 1.7 Add unit tests for default English, Spanish key coverage, English fallback, and interpolation.
- [x] 1.8 Add hook tests proving language changes preserve dashboard state and do not call weather APIs.
- [x] 1.9 Add tests proving root language semantics follow active language and reset to English on fresh render.

## Implementation Details

Follow the technical design in `tasks/prd-language-toggle/techspec.md`, especially the sections "System Architecture", "Implementation Design", "Data Models", "Integration Points", "Testing Approach", and "Development Sequencing".

## Success Criteria

- Translation infrastructure is typed and reusable by dashboard components.
- English is the initial and fallback language.
- Spanish contains complete copy coverage for the first release.
- Dynamic messages use named interpolation rather than string concatenation.
- Language selection is held in memory only and naturally resets on a fresh app load.
- Language switching preserves all weather dashboard data and does not cause network requests.
- Root language semantics reflect the active language during the current session.
- All task-specific unit and hook tests pass.

## Task Tests

- [x] Unit tests for translation dictionaries, fallback behavior, and interpolation.
- [x] Unit tests for root language semantics and fresh-render English reset.
- [x] Hook tests for default language, language switching, state preservation, and no weather API calls.
- [x] Integration tests are not required for this infrastructure task unless needed to verify root `lang` behavior in the app boundary.
- [x] E2E tests are deferred to Task 2.0.

## Relevant Files

- `tasks/prd-language-toggle/prd.md`
- `tasks/prd-language-toggle/techspec.md`
- `frontend/src/App.tsx`
- `frontend/src/constants/weatherTranslations.ts`
- `frontend/src/hooks/useWeatherDashboard.ts`
- `frontend/src/hooks/useWeatherDashboard.test.tsx`
- `frontend/src/types/weather/Language.ts`
- `frontend/src/types/weather/TranslationKey.ts`
- `frontend/src/types/weather/WeatherDashboardState.ts`
- `frontend/src/types/weather/DashboardError.ts`
- `frontend/src/utils/weatherTranslation.ts`
- `frontend/src/views/WeatherDashboardView.tsx`
- `frontend/src/views/WeatherDashboardView.test.tsx`
- `frontend/src/test/weatherFixtures.ts`
