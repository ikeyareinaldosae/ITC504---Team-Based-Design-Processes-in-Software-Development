# Avishek — analytics testing results

> ITC504 · Movie Performance Management System · Documentation baseline: December 2026. Repository main at `7049284`, with local `App.tsx` layout integration. Latest production build and CI results are not yet confirmed.

## Recorded automated runs
| Suite | Passed | Scope |
|---|---:|---|
| Utilities | 39 | Currency, percentage, UTC dates |
| Processors | 34 | Revenue, weekly data, chart transformations |
| Services | 59 | Aggregation, comparison, trends, flags, edge cases |
| Live analytics | 1 | Database-backed change scenario |
| Analytics total | 133 | Earlier run, zero failures |
| Performance API | 19 | Separate team integration run |
| Database | 48 | Separate team integration run |

The latter 67 tests are team tests executed separately, not claimed as Avishek-authored. Total 200 recorded distinct results is not coverage or a latest full regression run.

## Reproduction (Windows CMD)
```cmd
cd backend
npx dotenv -e ../.env -- node --import tsx --test --test-concurrency=1 src/avishek/tests/utilities.test.ts src/avishek/tests/processors.test.ts src/avishek/tests/liveAnalytics.test.ts src/avishek/tests/services.test.ts
```
Use an approved test database; live tests modify data temporarily. Earlier baseline 8 movies/39 records was restored after insert/correct/delete scenarios. Do not run seed-dependent database tests on valuable records.

## Frontend evidence
Earlier redesign passed TypeScript, Vite build and five API checks. Manual checks covered filtering, sorting, chart tooltips, selection, refresh, console, responsive widths and error recovery. Build warning: JS chunk above 500 kB. On 7 December local App.tsx layout integration passed type checking and six-page manual navigation. Latest build/CI not yet recorded.

## Remaining verification
Repeat analytics tests after latest API changes; confirm latest build and CI; verify lint/formatter configuration; record accessibility and regression evidence without overstating coverage.
