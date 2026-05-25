# Bugs Report - Weather Dashboard

Date: 2026-05-21

## Summary

One visual bug was found during QA validation and fixed during the bugfix pass.

## Bugs

| ID | Description | Severity | Evidence | Status |
|----|-------------|----------|----------|--------|
| BUG-01 | Search input container and Use location button have mismatched heights when displayed side by side. The Search control sits inside a taller pill, while the adjacent Use location button remains shorter, creating an uneven control row. | Low | `evidences/11-search-alignment-bugfix-desktop.png`, `evidences/12-search-alignment-bugfix-mobile.png` | Fixed |

### BUG-01 Fix Status

- **Status:** Fixed
- **Applied fix:** Set the geolocation action button to the same 48px height and zero vertical padding as the city search control, preserving the shared pill styling while removing the side-by-side height mismatch.
- **Regression tests:** Added Playwright E2E coverage in `frontend/tests/e2e/weatherDashboard.spec.ts` that measures the rendered city search control and Use location button heights and fails if they differ by more than 1px.

## Notes

- `tasks/prd-weather-dashboard/tasks.md` marks Task 1.0 complete.
- `tasks/prd-weather-dashboard/1_task.md` still shows Task 1 subtasks unchecked, although backend implementation, build, and tests passed.
- Frontend lint completed with one existing warning in `frontend/src/components/ui/button.tsx` for `react-refresh/only-export-components`; no lint errors were reported.
