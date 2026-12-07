# Revenue calculations and numerical rules

> ITC504 · Movie Performance Management System · Documentation baseline: December 2026. Repository main at `7049284`, with local `App.tsx` layout integration. Latest production build and CI results are not yet confirmed.

## Definitions
For selected week W, total revenue is the sum of all recorded movie revenues. Previous week is W minus seven calendar days, not the previous available record. Use integer cents for summation and round currency to two decimals, percentages to one decimal.

| Metric | Formula / rule |
|---|---|
| Difference | Current − previous, null if previous unavailable |
| Percentage change | (Current − previous) / previous × 100, null if previous absent or zero |
| Revenue share | Movie revenue / weekly total × 100, null if total zero |
| Average | Sum / count of recorded weeks, not calendar gaps |
| Best movie | Highest revenue; stable ordering by movie ID for ties in comparison |
| Optional totals | Null if empty or any required count missing |

## Worked example
12 October 2026: current AUD 159,550; 5 October: previous AUD 167,850. Difference = −8,300; percentage = −4.9449%, displayed −4.9%. Coral Kingdom earned 66,800, approximately 41.9% of the weekly total. Neon Static changed from 12,950 to 5,100: −7,850, or −60.6%.

## Edge cases
| Current | Previous | Difference | Percentage |
|---:|---:|---:|---:|
| 100 | 50 | 50 | 100% |
| 0 (recorded) | 50 | −50 | −100% |
| 100 | 0 | 100 | N/A |
| 100 | missing | N/A | N/A |

No current records: report total zero with no-data state; do not interpret as actual zero revenue. Ended movies remain in historical totals. Functions in `backend/src/avishek/utils/calculations.ts` and date utilities are tested separately; frontend formatting uses en-AU and N/A for unavailable values.
