# Product Requirements Document (PRD)

## Overview

The Unit System Toggle will let users switch the Weather Dashboard between metric and imperial weather units during the current app session. The dashboard currently presents weather data in metric units, which is useful for many users but less natural for users who expect Fahrenheit, miles per hour, inches, and related imperial weather measurements.

This feature solves the need for readable weather information across different user expectations without requiring account settings, localization by country, or backend API changes. It is valuable because a weather dashboard is only useful when users can quickly interpret each metric in familiar units.

The first release must default to metric and provide an in-memory toggle that converts all visible weather-related metrics together. The selected unit system must not persist after refresh, closing the browser tab, or returning later.

## Goals

- Allow users to switch all displayed weather metrics between metric and imperial units in one action.
- Keep metric as the default unit system for every new app load.
- Convert temperature and related weather measurements consistently when switching unit systems.
- Make the active unit system visible and understandable without requiring extra explanation.
- Preserve the existing weather lookup, current weather, and forecast flows.
- Avoid API contract changes, saved preferences, localization rules, and per-metric custom unit settings in the first release.

## User Stories

- As a user who thinks in Fahrenheit, I want to switch the weather dashboard to imperial units so that current and forecast temperatures are easier to understand.
- As a user who compares wind conditions in miles per hour, I want wind speed to change with the same toggle so that the dashboard does not mix unfamiliar and familiar units.
- As a user, I want all applicable weather metrics to change together so that the dashboard feels consistent and predictable.
- As a user, I want the dashboard to start in metric units each time so that the default experience remains unchanged.
- As a keyboard or screen-reader user, I want the unit toggle to expose its current state and be operable without a pointer so that I can use the feature accessibly.

## Main Features

### Global Unit System Toggle

The dashboard provides one control for switching all supported weather metrics between metric and imperial display units.

Functional requirements:

1. The dashboard must default to metric units on every fresh app load.
2. The dashboard must provide a visible control for switching between metric and imperial units.
3. The toggle must affect all currently visible supported weather metrics at the same time.
4. The toggle must remain available before and after a successful weather search.
5. The active unit system must be visually identifiable.
6. The active unit system must be programmatically identifiable to assistive technologies.
7. The unit selection must remain in memory only for the current frontend session.
8. The unit selection must reset to metric after a page refresh, browser tab close, or new app visit.

### Metric Weather Display

Metric display is the default dashboard presentation and must continue to support all existing weather views.

Functional requirements:

9. Current temperature, feels-like temperature, high temperature, and low temperature must display in degrees Celsius.
10. Wind speed must display in a metric speed unit appropriate for the existing dashboard data.
11. Precipitation must display in a metric length/depth unit appropriate for the existing dashboard data.
12. Visibility, when shown, must display in a metric distance unit.
13. Pressure, when shown, must display in a metric or SI-aligned pressure unit commonly used for weather.
14. Humidity must continue to display as a percentage and must not be converted into a different unit.
15. Weather condition labels, dates, times, icons, and location names must not change because of the unit toggle.

### Imperial Weather Display

Imperial display must make all applicable weather metrics familiar to users who expect U.S. customary weather units.

Functional requirements:

16. Current temperature, feels-like temperature, high temperature, and low temperature must display in degrees Fahrenheit.
17. Wind speed must display in miles per hour.
18. Precipitation must display in inches.
19. Visibility, when shown, must display in miles.
20. Pressure, when shown, must display in an imperial or U.S. weather-familiar pressure unit.
21. Humidity must continue to display as a percentage and must not be converted into a different unit.
22. Unit labels must update wherever converted values are shown.
23. Converted values must use consistent rounding rules so that the UI remains readable and avoids false precision.
24. Conversion expectations should align with recognized metric-to-U.S.-customary conversion standards, such as NIST guidance, while exact formatting and rounding rules may be defined in the technical specification.

### Dashboard State Consistency

The selected unit system applies consistently across the current weather summary, forecast, and any other visible weather detail areas.

Functional requirements:

25. Switching units after weather results are loaded must update visible current weather values without requiring a new search.
26. Switching units after forecast results are loaded must update visible forecast values without requiring a new search.
27. Switching units before a search must determine how future results are displayed during the current session.
28. Loading, empty, validation, and error states must remain understandable regardless of the active unit system.
29. If a metric is unavailable from the weather data source, the dashboard must keep the existing unavailable-data behavior rather than displaying a converted placeholder.
30. The dashboard must not mix metric and imperial units for supported converted metrics while a single unit system is active.

## User Experience

The primary persona is a weather dashboard user who wants quick, understandable weather information without configuring an account. The main interaction is a compact unit control that changes the dashboard between metric and imperial presentation. The control should be easy to scan but must not compete with the city search or current weather summary.

The toggle should feel like a dashboard setting, not a separate configuration page. A segmented control, switch, or equivalent compact control is acceptable if it clearly communicates the two states and the current selection. Labels should use familiar unit-system language, such as "Metric" and "Imperial", while displayed values should show concrete unit labels, such as "°C", "°F", "km/h", "mph", "mm", or "in".

Accessibility requirements:

- The unit toggle must be keyboard operable.
- The unit toggle must have an accessible name.
- The selected unit system must be exposed to assistive technologies.
- The control must maintain sufficient contrast in the dark dashboard theme.
- The control must not rely on color alone to indicate the selected unit system.
- Updated weather values should remain structured so screen-reader users can understand labels and values together.

## High-Level Technical Constraints

- The existing frontend is a Vite React application.
- The existing backend is an Express API.
- The first release must not require backend API contract changes.
- The first release must not require a new persistence layer.
- The selected unit system must be held in frontend memory only.
- Weather data should continue to be treated as non-sensitive.
- The feature must remain responsive on mobile and desktop.
- The feature must follow the project design direction in `DESIGN.md` and frontend standards in `.codex/rules/react.md`.

Assumptions and dependencies:

- The current backend already provides the raw weather values needed for the dashboard's existing metric display.
- The frontend can display metric values by default without changing the current weather API.
- Any exact conversion precision, rounding, and formatting rules will be defined in the technical specification.
- Humidity is unitless percentage data and does not need metric-to-imperial conversion.

## Out of Scope

- Historical weather data conversion.
- Backend API changes.
- Weather provider API changes.
- Localization by country or browser locale.
- Automatically selecting units based on user location.
- User accounts or profile-based unit preferences.
- Persistent browser storage of the selected unit system.
- Per-metric custom unit selection.
- Saved cities or saved dashboard preferences.
- New weather metrics that are not already available to the dashboard.
- Changes to city search behavior.
- Changes to geolocation behavior.
