# Product Requirements Document: Current-Day Hourly Temperature Chart

## Overview

Add a current-day hourly temperature chart to the Weather Dashboard. The chart will appear after the main current-weather panel and before the 7-day forecast, giving users a precise view of temperature changes across the full current day.

This feature serves users who want forecast confidence, not only a daily summary. It helps them compare the current temperature against each hour from midnight through 23:00 and inspect exact hourly values without leaving the main dashboard.

## Goals

- Show all 24 hourly temperature values for the current day.
- Place the chart in the dashboard flow between current conditions and the 7-day forecast.
- Help users inspect exact hourly temperature values quickly.
- Preserve the existing compact, dark, scan-friendly dashboard experience.
- Support both metric and imperial unit displays consistently with the existing unit system toggle.

## User Stories

- As a weather dashboard user, I want to see today's hourly temperatures so that I can understand how the current temperature compares with the rest of the day.
- As a planner, I want exact hourly temperature values so that I can decide when conditions are most comfortable.
- As a mobile user, I want the hourly chart to remain readable so that I can inspect values on a small screen.
- As a keyboard or screen-reader user, I want accessible hourly temperature information so that I can understand the chart without relying only on visual position.

## Core Features

### Interactive Full-Day Temperature Chart

The dashboard must display a chart for the current calendar day.

Functional requirements:

1. The chart must appear after the main current-weather panel.
2. The chart must appear before the 7-day forecast.
3. The x-axis must represent the hours of the current day.
4. The y-axis must represent temperature.
5. The chart must include all 24 hours from 00:00 through 23:00.
6. Users must be able to inspect the exact temperature value for each hour.
7. The chart must clearly communicate that values represent today's hourly temperature forecast.
8. The chart must use the active unit system selected by the user.
9. The chart must handle unavailable hourly data with a clear non-blocking message.
10. The chart must not replace the current weather panel or the 7-day forecast.

### Dashboard Flow

The chart must strengthen the existing "now, today, week" reading order.

Functional requirements:

11. Current conditions remain the first result section.
12. Today's hourly chart becomes the second result section.
13. The 7-day forecast remains the third result section.
14. The layout must remain readable on mobile and desktop.
15. The chart must follow the existing dark visual style and avoid introducing a separate visual language.

## User Experience

After a successful city or geolocation weather search, the user first sees the current weather panel. Directly below it, the hourly temperature chart shows how today's temperature changes hour by hour. The 7-day forecast follows below the chart.

The chart should support quick scanning and exact inspection. Users should be able to identify the current day's temperature pattern while also reading individual hourly values. On mobile, the experience should prioritize legibility over showing excessive labels at once.

Accessibility requirements:

- The chart section must have a clear heading.
- Exact hourly values must be available to assistive technologies.
- Color must not be the only way to communicate temperature information.
- Keyboard users must be able to access exact hourly values when interaction is required.
- Text, labels, and values must maintain sufficient contrast in the existing dark theme.

## High-Level Technical Constraints

- The feature must extend the existing Weather Dashboard experience.
- The frontend must continue consuming weather data through the backend, not through direct third-party calls.
- The product must support the existing metric and imperial unit toggle.
- The experience must remain responsive across mobile and desktop.
- The existing weather provider supports hourly forecast temperature data, so the product may rely on hourly forecast availability as a feature dependency.

## Non-Goals

- Weather alerts.
- Radar, satellite, or map views.
- Multi-day hourly charts.
- Comparing multiple days.
- Saved chart preferences.
- Custom chart metric selection.
- Precipitation, humidity, wind, or feels-like overlays.
- Changing the existing 7-day forecast behavior.

## Phased Rollout Plan

### MVP

- Add the full current-day hourly temperature chart.
- Place it between current conditions and the 7-day forecast.
- Support exact hourly temperature inspection.
- Respect the active unit system.
- Provide responsive and accessible presentation.

### Phase 2

- Improve chart interaction based on user feedback.
- Consider highlighting the current hour.
- Consider adding daily high and low annotations if users need more context.

### Phase 3

- Consider additional hourly metrics only if users show demand.
- Consider comparison views only if planning workflows require them.

## Success Metrics

- Users can inspect exact temperature values for every hour of the current day.
- Users can find the hourly chart before reaching the 7-day forecast.
- The chart remains usable on mobile and desktop.
- Existing weather search, current weather, unit toggle, and 7-day forecast flows remain intact.
- Accessibility review confirms hourly values are available beyond visual chart rendering.

## Risks and Mitigations

- Risk: The chart may feel crowded on mobile.
  Mitigation: Prioritize responsive readability and exact-value access over dense axis labeling.

- Risk: Users may mistake hourly forecast values for observed historical temperatures.
  Mitigation: Label the section as today's hourly temperature forecast.

- Risk: The chart may distract from the current weather panel.
  Mitigation: Keep current conditions first and maintain compact section styling.

## Architecture Decision Records

- [ADR-001: Interactive Full-Day Temperature Chart](adrs/adr-001.md) - Use an interactive 24-hour current-day chart that supports exact hourly temperature inspection.

## Open Questions

- None for the PRD scope.
