# Product Requirements Document (PRD)

## Overview

The Weather Dashboard will let any user search for a city and view current weather plus a 7-day forecast inside the existing Vite React frontend. The frontend must retrieve weather information only from the existing Express backend, which will provide a weather resource that uses Open-Meteo services to resolve city names into coordinates and retrieve weather data.

This feature solves the need for quick, no-account weather lookup without requiring the user to leave the application or interact directly with third-party APIs. It is valuable because it provides immediate, readable weather context for a location, with enough detail for everyday planning while keeping the first version focused.

## Goals

- Allow any user to search for a city and receive relevant current weather results.
- Display a 7-day forecast for the selected city in the same dashboard experience.
- Show practical weather details: temperature, condition, humidity, wind speed, precipitation, and feels-like temperature.
- Keep all third-party weather access behind the backend so the frontend consumes only internal API responses.
- Provide optional browser geolocation support that can suggest a city or location-based weather search when the user grants permission.
- Present loading, empty, validation, and error states clearly across desktop and mobile layouts.

## User Stories

- As a user, I want to enter a city name so that I can see the current weather for that place.
- As a user, I want to see the 7-day forecast so that I can plan beyond the current day.
- As a user, I want weather details such as humidity, wind speed, precipitation, and feels-like temperature so that the result is useful beyond a single temperature value.
- As a user, I want the app to optionally use my browser location so that I can quickly get a relevant local suggestion without typing.
- As a user, I want clear feedback when a city cannot be found or the weather service is unavailable so that I understand what happened and can try again.
- As a keyboard or screen-reader user, I want the search and weather results to be accessible so that I can use the dashboard without relying on pointer-only interactions or visual-only cues.

## Main Features

### City Weather Search

Users can enter a city name and submit a search. The system returns the best matching location and displays weather information for that location.

Functional requirements:

1. The dashboard must provide a city search input and a submit control.
2. The city search must reject empty input and show a clear validation message.
3. The system must return a user-friendly message when no city match is found.
4. The displayed location must include enough context to distinguish ambiguous city names, such as city, region/state when available, and country.
5. The dashboard must allow the user to perform a new search after results are displayed.

### Current Weather Display

The dashboard displays current conditions for the selected city in a prominent summary area.

Functional requirements:

6. The dashboard must display current temperature.
7. The dashboard must display feels-like temperature.
8. The dashboard must display humidity.
9. The dashboard must display wind speed.
10. The dashboard must display precipitation.
11. The dashboard must display a human-readable weather condition when the source data supports it.
12. The dashboard must display the date or update time associated with the current weather data when available.

### 7-Day Forecast

The dashboard displays forecast information for the next 7 days, including the current day when the weather provider includes it in the forecast range.

Functional requirements:

13. The dashboard must display seven daily forecast entries.
14. Each forecast day must include the date or weekday.
15. Each forecast day must include high and low temperature values.
16. Each forecast day must include precipitation information when available.
17. Each forecast day must include a human-readable weather condition when the source data supports it.
18. The forecast must remain readable on mobile and desktop.

### Backend Weather Resource

The backend provides the only weather data interface consumed by the frontend. It resolves city input and returns normalized weather data suitable for the dashboard.

Functional requirements:

19. The frontend must not call Open-Meteo directly.
20. The backend must expose a JSON weather resource for city-based weather lookup.
21. The backend response must include normalized location, current weather, and 7-day forecast sections.
22. The backend must return a business-rule error when the requested city is missing, invalid, or cannot be resolved.
23. The backend must return an infrastructure error when Open-Meteo is unavailable or returns an unexpected failure.
24. The backend must avoid exposing unnecessary upstream response details to the frontend.
25. The backend must support Open-Meteo geocoding and forecast data as the required external weather source.

### Optional Geolocation Suggestion

The dashboard can request browser geolocation permission and use the result to suggest local weather when the user allows access.

Functional requirements:

26. The dashboard must include optional browser geolocation support.
27. The dashboard must not require geolocation permission to use city search.
28. If the user grants location permission, the dashboard must use the location to suggest or display relevant weather.
29. If the user denies, ignores, or the browser does not support geolocation, the dashboard must continue to support manual city search without blocking the user.
30. The dashboard must communicate geolocation errors without implying the user did anything wrong.

### Interface States

The dashboard must make system state visible during normal and error flows.

Functional requirements:

31. The dashboard must show a loading state while weather data is being requested.
32. The dashboard must prevent duplicate submissions while the same search is already loading.
33. The dashboard must show a helpful empty state before the first successful search.
34. The dashboard must show recoverable error states for invalid city input, city not found, geolocation failure, and weather service failure.
35. The dashboard must preserve enough context after an error for the user to revise the search without starting over.

## User Experience

The primary persona is any user who wants a quick weather lookup without creating an account. The main flow starts with a compact dashboard view containing a city search input. Before search, the screen should provide a useful empty state focused on entering a location, not marketing content. After search, current weather should become the primary visual focus, with the 7-day forecast presented below or beside it depending on screen size.

The UI must follow the project design direction in `DESIGN.md`: dark immersive surfaces, compact typography, rounded search and action controls, and restrained accent usage. Weather-specific visual cues may add limited color through condition indicators, but the interface should remain consistent with the existing Spotify-inspired theme.

Accessibility requirements:

- The city search must be usable by keyboard.
- Form controls must have accessible names.
- Validation and error messages must be available to assistive technologies.
- Loading and updated weather results should be announced or structured so screen-reader users can detect state changes.
- Color must not be the only method used to communicate weather conditions or errors.
- Text and controls must maintain sufficient contrast in the dark theme.

## High-Level Technical Constraints

- The existing frontend is a Vite React application and the existing backend is an Express API.
- The frontend must fetch weather data only from the backend.
- The backend must use the Open-Meteo Geocoding API to resolve city names into coordinates.
- The backend must use the Open-Meteo Forecast API to retrieve current weather and 7-day forecast data.
- Open-Meteo does not require an API key for the intended free public API usage, so the first version must not require user-provided weather credentials.
- Backend API responses must use JSON and follow the project's HTTP API standards.
- Weather data should be treated as non-sensitive, but browser geolocation must be treated as permission-based user location data and must not be stored as part of this feature.
- The feature should degrade gracefully when browser geolocation is unavailable or denied.
- The dashboard must support responsive use on mobile and desktop.

Assumptions and dependencies:

- Open-Meteo remains available for the required geocoding and forecast capabilities.
- The backend can make outbound HTTPS requests to Open-Meteo.
- The app does not need persistent user preferences for this version.
- Browser geolocation provides coordinates, not a guaranteed city name; the product requirement is to provide a useful local weather suggestion or result rather than guaranteed reverse-geocoded city labeling.

## Out of Scope

- Saved cities.
- Favorites.
- Weather maps.
- Unit toggle.
- User authentication.
- User accounts or personalized profiles.
- Persistent storage of search history or geolocation.
- Severe weather alerts.
- Radar, satellite, or map-based visualizations.
- Hourly forecast views.
- Multi-provider weather comparison.
- Administrative tools for weather configuration.
