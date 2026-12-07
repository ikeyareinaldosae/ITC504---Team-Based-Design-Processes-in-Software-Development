# Performance review rules

> ITC504 · Movie Performance Management System · Documentation baseline: 7 December 2026. Repository main at `7049284`, with local `App.tsx` layout integration. Latest production build and CI results are not yet confirmed.

## Purpose
Review flags identify movies requiring managerial attention, not automatic screening changes. The earlier agreed defaults are minimum revenue AUD 5,000 and decline threshold 30%. These are configurable API parameters; verify latest contract v1.2 before altering them.

## Decision logic
For a movie with a selected-week record, exclude ended screenings. If revenue is strictly below the minimum, flag `BELOW_MIN_REVENUE`. Otherwise, if a valid previous-week percentage is at or below negative decline threshold, flag `SHARP_DROP`. Low revenue takes priority when both apply. Missing or zero previous revenue cannot produce a valid percentage; low revenue may still apply.

| Case | Expected flag |
|---|---|
| Active, 3,200 revenue | BELOW_MIN_REVENUE |
| Active, 5,100 vs 12,950 | SHARP_DROP |
| Active, 5,000 with no previous | None under default minimum |
| Active, 7,000 vs 10,000 | SHARP_DROP at 30% boundary |
| Ended, 1,000 | None |
| Active, 6,000 vs zero | None under defaults |

## Presentation and decisions
Display title, current/previous revenue, percentage and reason. A manager may investigate context such as release age or scheduling before deciding. Extend/end actions belong to the operations UI and API. Ending a screening preserves historical reporting. A flag disappearing after correction is expected when the corrected data no longer meets the rule.

## Validation
Earlier service tests covered threshold boundaries, missing previous values, ended exclusion and correction scenarios. Recheck against current API after contract changes. Do not claim that thresholds predict commercial success.
