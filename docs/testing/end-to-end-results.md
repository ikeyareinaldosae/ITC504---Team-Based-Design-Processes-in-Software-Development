# End-to-end test results

> ITC504 · Movie Performance Management System · Documentation baseline: 7 December 2026. Repository main at `7049284`, with local `App.tsx` layout integration. Latest production build and CI results are not yet confirmed.

## Latest local integration — 7 December
Baseline main `7049284` plus local App.tsx route wrapper. PostgreSQL healthy; frontend type check returned no errors; user reported application running and all six pages passed integration testing.

| Page | Result | Evidence |
|---|---|---|
| Analytics Dashboard | Pass | User-confirmed manual check |
| Performance Analysis | Pass | User-confirmed manual check |
| Movie Input | Pass | User-confirmed manual check |
| Weekly Report | Pass | User-confirmed manual check |
| Report Insights | Pass | User-confirmed manual check |
| Movie Details | Pass | User-confirmed manual check |

These results confirm reported page integration, not a new automated end-to-end suite or proof that every CRUD action was rerun.

## Earlier workflow evidence
Earlier analytics live test verified insertion, correction and deletion changed weekly totals and restored baseline. Earlier API integration tested valid creation, duplicates, invalid inputs, corrections and deletion. Earlier redesign manual checks verified sorting, search, tooltips, refresh, responsive widths and offline recovery. Historical automated results are listed in [integration results](../integration/integration-test-results.md).

## Outstanding checks
Latest full CRUD and screening regression, production build, CI, lint/format enforcement and accessibility audit remain unverified on the target revision. Record each rerun with commit and evidence. Final integration PR for App.tsx remains pending in the supplied record.
