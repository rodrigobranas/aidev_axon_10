# QA Report - Unit System Toggle

## Summary
- Date: 2026-05-21
- Status: APPROVED
- Total Requirements: 30
- Requirements Met: 30
- Bugs Found: 0

## Verified Requirements
| ID | Requirement | Status | Evidence |
|----|-------------|--------|----------|
| RF-01 | Dashboard defaults to metric units on every fresh app load. | PASSED | Playwright E2E; MCP refresh reset snapshot |
| RF-02 | Dashboard provides a visible control for switching between metric and imperial units. | PASSED | `evidences/unit-system-toggle-metric.png` |
| RF-03 | Toggle affects all currently visible supported weather metrics at the same time. | PASSED | `evidences/unit-system-toggle-imperial.png` |
| RF-04 | Toggle remains available before and after successful weather search. | PASSED | MCP snapshots before and after search |
| RF-05 | Active unit system is visually identifiable. | PASSED | `evidences/unit-system-toggle-metric.png`, `evidences/unit-system-toggle-imperial.png` |
| RF-06 | Active unit system is programmatically identifiable to assistive technologies. | PASSED | MCP accessibility snapshot showed checked radio state |
| RF-07 | Unit selection remains in memory only for current frontend session. | PASSED | Code review and refresh test |
| RF-08 | Unit selection resets to metric after page refresh/new visit. | PASSED | Playwright E2E; MCP refresh reset snapshot |
| RF-09 | Current, feels-like, high, and low temperatures display in Celsius for metric. | PASSED | `evidences/unit-system-toggle-metric.png` |
| RF-10 | Wind speed displays in metric speed unit. | PASSED | `11 km/h` verified in MCP snapshot |
| RF-11 | Precipitation displays in metric length/depth unit. | PASSED | `0 mm`, `Rain 1.2 mm` verified in MCP snapshot |
| RF-12 | Visibility, when shown, displays in metric distance unit. | PASSED | Formatter utility supports metric kilometers; not currently visible in UI |
| RF-13 | Pressure, when shown, displays in metric/SI-aligned weather unit. | PASSED | Formatter utility supports `hPa`; not currently visible in UI |
| RF-14 | Humidity remains a percentage and is not converted. | PASSED | `61 %` remains unchanged in metric and imperial snapshots |
| RF-15 | Condition labels, dates, times, icons, and location names do not change because of the toggle. | PASSED | Metric/imperial MCP snapshots |
| RF-16 | Current, feels-like, high, and low temperatures display in Fahrenheit for imperial. | PASSED | `evidences/unit-system-toggle-imperial.png` |
| RF-17 | Wind speed displays in miles per hour for imperial. | PASSED | `7 mph` verified in MCP snapshot |
| RF-18 | Precipitation displays in inches for imperial. | PASSED | `0 in`, `Rain 0.05 in` verified in MCP snapshot |
| RF-19 | Visibility, when shown, displays in miles. | PASSED | Formatter utility supports miles; not currently visible in UI |
| RF-20 | Pressure, when shown, displays in imperial/U.S. weather-familiar pressure unit. | PASSED | Formatter utility supports `inHg`; not currently visible in UI |
| RF-21 | Humidity remains a percentage in imperial. | PASSED | `61 %` remains unchanged in imperial snapshot |
| RF-22 | Unit labels update wherever converted values are shown. | PASSED | MCP snapshots show `°C/km/h/mm` and `°F/mph/in` |
| RF-23 | Converted values use consistent rounding rules. | PASSED | Unit tests and MCP fixture values verified |
| RF-24 | Conversion expectations align with recognized metric-to-U.S.-customary formulas. | PASSED | Utility tests for Celsius/Fahrenheit, km/miles, mm/in, hPa/inHg |
| RF-25 | Switching units after current weather results load updates values without a new search. | PASSED | MCP network requests showed one city request total |
| RF-26 | Switching units after forecast results load updates forecast values without a new search. | PASSED | MCP network requests showed one city request total |
| RF-27 | Switching units before search determines future result display during current session. | PASSED | Integration test covers pre-search imperial selection |
| RF-28 | Loading, empty, validation, and error states remain understandable regardless of active unit system. | PASSED | Integration tests and MCP validation snapshot |
| RF-29 | Unavailable metrics keep existing unavailable-data behavior. | PASSED | Integration test verified `Not reported` for unavailable precipitation |
| RF-30 | Dashboard does not mix metric and imperial units for supported converted metrics under one active system. | PASSED | Metric/imperial MCP snapshots and integration tests |

## E2E Tests Executed
| Flow | Result | Notes |
|------|--------|-------|
| Automated Playwright suite | PASSED | 8/8 tests passed in Chromium |
| Default metric state before search | PASSED | Metric radio checked; Imperial unchecked |
| Deterministic city search | PASSED | Berlin fixture rendered current weather and seven forecast entries |
| Switch loaded results to imperial | PASSED | Current and forecast values converted without a second API request |
| Refresh reset | PASSED | Page reload reset the UI to Metric and empty state |
| Keyboard operation | PASSED | Arrow key changed the selected radio state |
| Empty city validation | PASSED | Accessible alert shown; no weather search request |
| Geolocation denial recovery | PASSED | Error shown and manual city search remained available |

## Accessibility
- [x] Keyboard navigation works for the unit radio group using Arrow keys.
- [x] Interactive elements have descriptive labels: City, Search, Use location, Metric, Imperial.
- [x] Decorative icons are hidden from assistive technologies.
- [x] Color contrast was visually checked in the dark dashboard theme.
- [x] Forms have labels associated with inputs.
- [x] Error messages are clear, exposed with `role="alert"`, and referenced by invalid input state.
- [x] Selected unit system is exposed by native checked radio state and is not indicated by color alone.
- [x] Updated weather values remain paired with visible labels such as Feels like, Humidity, Wind, and Precipitation.

## Bugs Found
| ID | Description | Severity | Screenshot |
|----|-------------|----------|------------|
| - | No bugs found. | - | - |

## Verification Commands
| Command | Result |
|---------|--------|
| `npm run lint` | PASSED |
| `npm run typecheck` | PASSED |
| `npm run test` | PASSED: 6 files, 35 tests |
| `npm run build` | PASSED |
| `npm run test:e2e` | PASSED: 8 tests |

## Evidence
- `tasks/prd-unit-system-toggle/evidences/unit-system-toggle-metric.png`
- `tasks/prd-unit-system-toggle/evidences/unit-system-toggle-imperial.png`
- `tasks/prd-unit-system-toggle/evidences/unit-system-toggle-mobile-empty-validation.png`

## Conclusion
QA is APPROVED. The implementation satisfies all 30 PRD requirements, aligns with the TechSpec decisions, keeps the feature frontend-only and in-memory, preserves existing weather flows, and passes automated plus manual Playwright MCP validation.
