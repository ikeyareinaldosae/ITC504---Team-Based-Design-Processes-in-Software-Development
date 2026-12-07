# Analytics architecture

> ITC504 · Movie Performance Management System · Documentation baseline: December 2026. Repository main at `7049284`, with local `App.tsx` layout integration. Latest production build and CI results are not yet confirmed.

## Layers
```mermaid
flowchart TD
  DB[(PostgreSQL)] --> R[Rose repositories]
  R --> S[Analytics services]
  S --> P[Processors]
  P --> U[Calculation and date utilities]
  R --> A[REST API]
  A --> H[useAnalytics hook]
  H --> D[Dashboard and Performance Analysis]
  D --> C[Cards, charts, comparison, flags]
```
| Layer | Files / role |
|---|---|
| Utilities | `utils/calculations.ts`, `utils/dateUtils.ts` — pure arithmetic and UTC dates |
| Processors | `revenue.processor.ts`, `weeklyData.processor.ts`, `chartData.processor.ts` — transformations |
| Services | `revenue.service.ts`, `comparison.service.ts`, `trend.service.ts`, `reviewFlags.service.ts`, `analytics.service.ts` — orchestration |
| Frontend hook | `useAnalytics` — fetch weeks, reports, trends and flags |
| Presentation | AnalyticsDashboard, PerformanceAnalysis and reusable analytics components |

The backend consolidated analytics service uses a Repeatable Read transaction for consistent reads. The frontend currently consumes multiple existing API endpoints; those requests are not a single database snapshot. This avoids changing the team API but can expose transient differences during concurrent writes.

## Design decisions
Pure utilities make numerical rules independently testable. Grouping by movie ID avoids conflating identical titles. Shared API request handling avoids duplicating transport logic. Scoped `av-` styles reduce conflicts with other modules. AbortController cancels obsolete requests when selection changes. The dashboard is not a live streaming service; refresh retrieves current results.

## Integration risks
API schema changes, duplicate frontend/backend calculations and current-status versus historical-status semantics require regression testing. A consolidated API could reduce duplicate calculations in future, but is not part of the confirmed interface.
