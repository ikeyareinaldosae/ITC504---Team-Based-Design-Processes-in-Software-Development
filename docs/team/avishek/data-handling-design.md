# Analytics data handling design

> ITC504 · Movie Performance Management System · Documentation baseline: 7 December 2026. Repository main at `7049284`, with local `App.tsx` layout integration. Latest production build and CI results are not yet confirmed.

## Data contract
| Field | Meaning |
|---|---|
| movieId | Stable movie identity |
| weekStart | Monday ISO date, interpreted as UTC calendar date |
| revenue | AUD amount |
| previousRevenue | Prior exact week amount or null |
| ticketsSold / screenings | Optional counts; null means unavailable |
| screeningStatus | Current active, extended or ended state |

## Processing flow
1. Retrieve available weeks and select the latest valid week by default.
2. Request current report and report exactly seven days earlier; retrieve movie list for current status counts.
3. Aggregate revenue in integer cents, calculate differences and percentage only when meaningful.
4. Retrieve historical series, group by movie ID and sort dates ascending.
5. Insert null gaps for missing weeks, preserving actual zero values.
6. Retrieve review flags for selected week and display only matching responses.

## Missing values and consistency
Empty current report means no data, not a recorded zero week. Previous report absence yields null comparison. A zero denominator makes percentage unavailable. Optional counts are not summed into misleading partial totals when any value is missing. Current screening counts describe present catalogue state, not the selected historical week.

## Asynchronous behaviour
Requests use cancellation to prevent obsolete updates. Loading, error and empty states are distinct. Refresh reruns data requests and retains valid selection. Multiple API calls may observe different snapshots; the consolidated backend service uses transaction isolation but the frontend does not call it directly. See [architecture](analytics-architecture.md).
