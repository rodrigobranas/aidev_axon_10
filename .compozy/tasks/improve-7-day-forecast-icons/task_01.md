---
status: completed
title: Add forecast condition icon mapping
type: frontend
complexity: medium
dependencies: []
---

# Task 1: Add forecast condition icon mapping

## Overview
Create the frontend mapping layer that turns existing daily forecast condition data into a weather icon, accessible label, and visual tone. This keeps the API unchanged while giving the compact forecast cards a reliable visual representation for each expected weather state.

<critical>
- ALWAYS READ the PRD and TechSpec before starting
- REFERENCE TECHSPEC for implementation details — do not duplicate here
- FOCUS ON "WHAT" — describe what needs to be accomplished, not how
- MINIMIZE CODE — show code only to illustrate current structure or problem areas
- TESTS REQUIRED — every task MUST include tests in deliverables
</critical>

<requirements>
- MUST derive forecast icon metadata from `DailyForecast.conditionCode` before using `DailyForecast.conditionLabel` fallback behavior.
- MUST cover clear, cloudy, rain, storm, snow, fog, and default forecast conditions with familiar `lucide-react` weather icons.
- MUST preserve the provider condition meaning as an accessible label so assistive technology can identify the icon without visible condition text.
- MUST provide fallback behavior for missing or unknown condition codes without breaking forecast rendering.
- SHOULD keep the icon mapping in frontend utility code because ADR-002 keeps icon derivation out of the backend API.
</requirements>

## Subtasks
- [x] 1.1 Add a forecast condition icon utility that returns icon metadata for a daily forecast.
- [x] 1.2 Cover Open-Meteo condition code groups needed for clear, cloudy, rain, storm, snow, fog, and fallback states.
- [x] 1.3 Update frontend unit and E2E fixtures with representative forecast `conditionCode` values.
- [x] 1.4 Add unit tests for code-first mapping, label fallback, missing code fallback, and unknown code fallback.
- [x] 1.5 Confirm the helper uses existing frontend types and `lucide-react` without API or backend model changes.

## Implementation Details
Create a focused helper under `frontend/src/utils/` and use the TechSpec "Core Interfaces" and "Technical Considerations" sections for the expected helper shape and mapping responsibility. The helper should consume the existing `DailyForecast` frontend type and return metadata that `ForecastList.tsx` can render in task 02.

### Relevant Files
- `frontend/src/types/weather/DailyForecast.ts` — Defines the existing forecast fields used by the mapper.
- `frontend/src/utils/weatherFormatting.ts` — Contains existing label-based weather tone parsing that can inform fallback behavior.
- `frontend/src/test/weatherFixtures.ts` — Provides unit test forecast data that should include representative `conditionCode` values.
- `frontend/tests/e2e/weatherReportFixture.ts` — Provides browser test forecast data that should include representative `conditionCode` values.
- `frontend/package.json` — Confirms the existing `lucide-react` dependency and frontend validation scripts.

### Dependent Files
- `frontend/src/components/weather/ForecastList.tsx` — Will consume this helper when rendering compact forecast cards in task 02.
- `frontend/src/views/WeatherDashboardView.test.tsx` — Will rely on fixture condition codes and accessible icon labels in task 02 test updates.
- `frontend/tests/e2e/weatherDashboard.spec.ts` — Will rely on fixture condition codes and accessible icon labels in task 02 browser assertions.

### Related ADRs
- [ADR-002: Frontend Forecast Icon Mapping](adrs/adr-002.md) — Requires deriving forecast icons in the frontend from existing condition data.
- [ADR-001: Compact Visual Daily Forecast](adrs/adr-001.md) — Requires the icon to carry visible weather meaning after condition text is removed.

## Deliverables
- A frontend forecast condition icon helper that maps condition code first and label fallback second.
- Updated forecast fixtures with representative condition codes across weather categories.
- Unit tests for icon metadata mapping and fallback behavior.
- Unit tests with 80%+ coverage **(REQUIRED)**
- Integration tests for compact forecast icon data readiness **(REQUIRED)**

## Tests
- Unit tests:
  - [x] Code `0` returns clear weather icon metadata and label text based on the forecast condition.
  - [x] Codes for cloudy, rainy, stormy, snowy, and foggy forecast conditions return distinct non-default tones.
  - [x] A missing `conditionCode` with label `Slight rain` falls back to rain icon metadata.
  - [x] An unknown `conditionCode` with an unrecognized label returns default icon metadata without throwing.
- Integration tests:
  - [x] Updated unit and E2E weather report fixtures expose seven forecast entries with representative `conditionCode` values.
- Test coverage target: >=80%
- All tests must pass

## Success Criteria
- All tests passing
- Test coverage >=80%
- Forecast icon metadata is available without any backend, API route, or API contract change.
- Missing and unknown condition code cases still produce accessible fallback icon metadata.
