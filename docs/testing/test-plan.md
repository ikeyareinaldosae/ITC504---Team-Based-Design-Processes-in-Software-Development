# System test plan

> ITC504 · Movie Performance Management System · Documentation baseline: 7 December 2026. Repository main at `7049284`, with local `App.tsx` layout integration. Latest production build and CI results are not yet confirmed.

## Objective and environment
Validate the single-cinema prototype against [requirements](../project/requirements.md). Use a disposable local PostgreSQL database, current main revision plus explicitly identified local changes, Node/npm and Docker. Record commit, date, tester, input, expected/actual result and evidence. Never run destructive seed/test scripts on valuable data.

| ID | Scenario | Expected result |
|---|---|---|
| T01 | Start database/API/frontend | Healthy DB and API; UI loads |
| T02 | Create valid movie and weekly record | Persisted record visible in report |
| T03 | Duplicate movie/week | Conflict, no duplicate row |
| T04 | Invalid date/negative revenue | Validation error, no write |
| T05 | Correct revenue | Report and charts update after refresh |
| T06 | Delete test record | Record absent, totals recomputed |
| T07 | Previous week absent/zero | Percentage N/A |
| T08 | Recorded zero revenue | Zero preserved, valid comparison if prior positive |
| T09 | Missing trend week | Gap, not zero |
| T10 | Low revenue / sharp drop | Correct reason and priority |
| T11 | Extend/end screening | Status updated; ended excluded from flags; history retained |
| T12 | Six routes and details | Shared layout and content accessible |
| T13 | Responsive/keyboard navigation | No page overflow; focus visible |
| T14 | API unavailable then restored | Error state and successful refresh |
| T15 | Type check/build/CI | No blocking failures; warnings recorded |
| T16 | Lint/format enforcement | Verify configured scripts and CI checks |

## Execution strategy
Run pure unit tests first, then repository/API integration tests, then browser workflows. Use isolated records and clean them up. Compare expected arithmetic independently. Test desktop, tablet and mobile; check keyboard navigation and readable labels. Record failures in [bug reports](bug-reports.md).

## Exit criteria
All critical functional cases pass on the target revision, no unresolved blocking defects, latest build and CI verified, and remaining limitations explicitly accepted by the team. Historical results cannot replace latest regression evidence.
