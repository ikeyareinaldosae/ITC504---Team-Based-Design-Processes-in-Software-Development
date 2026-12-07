# Avishek — analytics module overview

> ITC504 · Movie Performance Management System · Documentation baseline: 7 December 2026. Repository main at `7049284`, with local `App.tsx` layout integration. Latest production build and CI results are not yet confirmed.

## Contribution
Set up the initial CI pipeline; implemented revenue calculations, week-on-week changes, review-flag logic and chart-ready data; built revenue bar/trend charts, analytics dashboard and performance analysis; wrote tests and technical documentation. The original implementation was merged through PR #19 and the later dark redesign is present in main at the documented baseline.

## Responsibilities and boundaries
Backend analytics code lives under `backend/src/avishek/`; frontend under `frontend/src/avishek/`. Rose owns persistence, Chandani API endpoints, Prakash record entry and management actions, Reinaldo shared layout. Analytics does not automatically extend or end screenings and does not own revenue CRUD.

## User-facing features
Dashboard provides selected-week revenue, change, movie status summary, bar/trend charts, comparison and review flags. Performance Analysis provides movie selection, total/average/highest/latest revenue and historical comparison. Both use the shared REST API and support manual refresh, loading/error/empty states and responsive dark styling.

## Engineering evidence
The 133 analytics tests passed in an earlier run. Separate API/database tests provide integration evidence. CI performs type checking, tests and frontend build; lint/formatter enforcement remains unverified. Latest local shared layout integration passed type checking and manual navigation checks. See [architecture](analytics-architecture.md), [calculations](revenue-calculations.md) and [testing](testing-results.md).
