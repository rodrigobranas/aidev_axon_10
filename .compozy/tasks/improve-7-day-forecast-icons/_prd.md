# PRD: Improve Seven-Day Forecast Icons

## Overview

The seven-day forecast currently presents more text than users need for a quick daily outlook. Each forecast day includes date, condition text, rain amount, and temperatures, which makes the section harder to scan.

This feature simplifies the seven-day forecast so users can quickly compare the upcoming week. Each day should show the weekday, a weather condition icon, and max/min temperature only. The redesign is for weather dashboard users who want a cleaner daily forecast and faster recognition of expected weather patterns.

## Goals

- Reduce visual clutter in the seven-day forecast.
- Help users identify the expected weekly weather pattern faster than before.
- Preserve the essential daily forecast information: day, weather state, and temperature range.
- Remove low-priority daily card details from the primary display, including calendar date, rain amount, and verbose condition text.

## User Stories

- As a weather dashboard user, I want each daily forecast item to show a clear weather icon so that I can recognize the expected condition quickly.
- As a weather dashboard user, I want to see the weekday for each forecast item so that I know which day the forecast applies to.
- As a weather dashboard user, I want to see max and min temperatures so that I can understand the expected temperature range without reading extra details.
- As a casual user checking the week ahead, I want the forecast to feel clean and uncluttered so that I can scan it without distraction.

## Core Features

### Compact Daily Forecast Cards

Each forecast day must show only:

- Weekday
- Weather condition icon
- Max/min temperature

The card must not show:

- Calendar date
- Rain amount
- Precipitation text
- Verbose condition label such as "Clear sky" or "Slight rain"

### Weather Condition Icons

Each daily forecast item must include a clear visual icon representing the expected weather state, such as sunny, cloudy, rainy, stormy, snowy, or foggy.

Icons must be understandable without relying on the removed condition text. The icon should become the main visual cue for the day's expected weather.

### Temperature Range Display

Each daily forecast item must show max and min temperature as the primary numeric information. The display must remain readable in both supported unit systems.

### Accessible Forecast Meaning

The simplified forecast must remain accessible to users who cannot rely only on visual icon recognition. The product should preserve the meaning of each weather state for assistive technology without reintroducing visible clutter.

## User Experience

A user searches for a city or uses their location and sees current weather followed by the seven-day forecast. In the forecast section, each day appears as a compact item.

The user scans from left to right or top to bottom and quickly identifies:

- Which weekday each forecast item represents
- The expected condition from the icon
- The expected max/min temperature

The section should feel lighter than the current forecast. Users should not need to read repeated condition labels or precipitation details to understand the weekly pattern.

## High-Level Technical Constraints

- The experience must continue to use the existing seven-day forecast data available to the dashboard.
- The simplified forecast must work for both city search and location-based weather reports.
- The forecast must continue to support the app's existing language and unit-system experience from a user perspective.
- The icon meaning must remain available to assistive technology.

## Non-Goals (Out of Scope)

- Adding hourly forecast charts.
- Adding detailed precipitation views.
- Adding expandable forecast details.
- Changing the current weather summary panel.
- Changing weather data providers.
- Changing forecast length beyond seven days.
- Adding alerts, maps, radar, or severe weather workflows.

## Phased Rollout Plan

### MVP (Phase 1)

Deliver the compact seven-day forecast with weekday, weather icon, and max/min temperature only.

Success criteria:

- Date is no longer visible in each daily forecast item.
- Rain amount is no longer visible in each daily forecast item.
- Verbose condition text is no longer visible in each daily forecast item.
- Each day still communicates the expected condition through an icon.
- Users can still identify each forecast item's weekday and temperature range.

### Phase 2

Evaluate whether users need optional access to more forecast detail outside the primary daily cards.

Success criteria:

- Stakeholders decide whether detailed precipitation or condition text should remain excluded or move to a secondary view.
- Any added detail does not compromise the compact primary forecast.

### Phase 3

Refine the forecast presentation based on user feedback and visual QA.

Success criteria:

- The daily forecast remains fast to scan across supported screen sizes.
- Icons are consistently understood by users.
- The forecast section remains visually aligned with the dashboard design.

## Success Metrics

- Users can identify the expected weekly weather pattern faster than in the previous forecast layout.
- The seven-day forecast has fewer visible text elements per day than the current design.
- No essential daily forecast information is lost from the primary use case.
- The forecast remains understandable and accessible without visible condition labels.
- Stakeholder review confirms the redesigned forecast is cleaner and less cluttered.

## Risks and Mitigations

- Risk: Users may misunderstand an icon without the visible condition label.
  Mitigation: Use clear, familiar weather icons and preserve accessible labels.
- Risk: Removing rain amount may disappoint users who rely on precipitation details.
  Mitigation: Treat detailed precipitation as out of scope for the MVP and revisit it only if user feedback shows a clear need.
- Risk: The forecast could become too minimal if weekday context is removed later.
  Mitigation: Keep weekday visible in the MVP, as approved in the selected approach.
- Risk: Icons may create visual inconsistency with the rest of the dashboard.
  Mitigation: Align icon style, scale, and contrast with the existing dashboard design direction.

## Architecture Decision Records

- [ADR-001: Compact Visual Daily Forecast](adrs/adr-001.md) - Use weekday, weather icon, and max/min temperature only for each daily forecast item.

## Open Questions

- None for the MVP scope.
