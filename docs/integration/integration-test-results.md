# Integration test results

> ITC504 · Movie Performance Management System · Documentation baseline: 7 December 2026. Repository main at `7049284`, with local `App.tsx` layout integration. Latest production build and CI results are not yet confirmed.

## Recorded evidence
| Test | Result | Evidence scope |
|---|---|---|
| Analytics unit/service/live tests | 133 passed | Earlier 28 November run |
| Performance API integration | 19 passed | Earlier separate run |
| Database integration | 48 passed | Earlier separate run |
| Redesign TypeScript/build | Passed | Earlier December run; bundle warning |
| Read-only API checks | 5 passed | Earlier redesign verification |
| Shared layout type check | Passed | 7 December local integration |
| Six routed pages | Passed | User-confirmed manual checks, 7 December |
| Latest production build | Not recorded | Awaiting command output |

The 200 automated test results are from separate historical runs, not a new full-system run or coverage percentage. The latest six-page result is manual, not automated browser testing.

## Integration scenario
The seeded baseline previously contained 8 movies and 39 weekly records, total AUD 972,870.50. Week 12 October returned AUD 159,550 and week 5 October AUD 167,850. In earlier live analytics testing, inserting a record increased the selected-week total, correcting it changed the total again, and deletion restored the baseline. Ended movies were excluded from review flags while historical revenue remained available.

## Reproduction
Start database and application using [local setup](../deployment/local-setup.md). Check health and reporting endpoints; compare weekly totals to source records. Execute the API tests only against an approved test database. Record status, expected/actual results, revision and evidence. See [test plan](../testing/test-plan.md) for remaining scenarios.

## Conclusion
Local routing integration is successful on the reported checks. Final release acceptance remains conditional on current build, CI, regression testing and merge of the local route integration.
