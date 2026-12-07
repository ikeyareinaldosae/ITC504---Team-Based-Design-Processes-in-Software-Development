# Integration checklist

> ITC504 · Movie Performance Management System · Documentation baseline: 7 December 2026. Repository main at `7049284`, with local `App.tsx` layout integration. Latest production build and CI results are not yet confirmed.

## Baseline and acceptance gates
| Gate | Status at 7 December | Evidence / action |
|---|---|---|
| Main synchronised | Passed | Fast-forward to 7049284; clean before local edit |
| Database running | Passed | movies-db healthy |
| Shared layout files merged | Passed | PR #28 |
| Layout connected to routes | Local only | App.tsx wrapper added locally |
| Frontend type check | Passed | Local tsc --noEmit returned no errors |
| Application startup | Passed (user reported) | Development servers running |
| Six pages accessible | Passed (user reported) | Dashboard, performance, input, report, insights, details |
| Latest production build | Pending | Run npm --prefix frontend run build |
| Latest CI and merge | Pending | Verify checks and submit integration PR |
| Automated lint/format enforcement | Unverified | Inspect package scripts and workflows |

## Before release
- [ ] Confirm current API contract and shared types match actual responses.
- [ ] Verify create, correction, deletion and screening actions on disposable records.
- [ ] Confirm historical reports remain available after ending a screening.
- [ ] Test missing and zero values, invalid dates and duplicate movie/week records.
- [ ] Check responsive layout, keyboard navigation, error recovery and no duplicate headers.
- [ ] Record latest backend and frontend build/test results; avoid reseeding valuable data.
- [ ] Obtain peer review for shared App.tsx change and verify merge checks.

A checked historical result does not imply that a newer commit has passed the same test. Record commit and date for each rerun. See [integration results](integration-test-results.md).
