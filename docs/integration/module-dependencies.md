# Module dependencies and interfaces

> ITC504 · Movie Performance Management System · Documentation baseline: 7 December 2026. Repository main at `7049284`, with local `App.tsx` layout integration. Latest production build and CI results are not yet confirmed.

## Ownership
| Owner | Module | Depends on |
|---|---|---|
| Rose | PostgreSQL, Prisma, repositories | Database schema and migrations |
| Chandani | Express REST API, validation | Rose repositories and API contract |
| Prakash | Input, reports, movie details, management UI | Shared API client and Chandani endpoints |
| Avishek | Analytics calculations, charts, dashboard, CI | Rose repositories; reporting and management API |
| Reinaldo | Shared layout, navigation, UI integration | React Router and existing pages |

```mermaid
flowchart TD
  UI[React pages] --> Client[Shared API client]
  Layout[Shared layout] --> UI
  Client --> API[Express REST API]
  API --> Repo[Rose repositories]
  Analytics[Analytics services] --> Repo
  Repo --> DB[(PostgreSQL)]
  CI[GitHub Actions] --> UI
  CI --> Analytics
  CI --> API
```
## Interface expectations
All revenue is AUD; dates are ISO calendar dates and reporting weeks start Monday. `movieId` and `recordId` are distinct identifiers. Missing previous revenue is null, not zero. Shared request handling should preserve HTTP errors and cancellation. The frontend analytics hook uses existing reporting endpoints rather than a new consolidated API endpoint.

| Interface | Consumer |
|---|---|
| GET /reports/weeks | Week selectors |
| GET /reports/weekly | Weekly reports and dashboard |
| GET /reports/charts/revenue-trend | Historical charts |
| GET /management/review-flags | Management review |
| GET /movies | Movie list and current screening status |
| POST /performance; PUT/DELETE /performance/{recordId} | Revenue management |
| POST /movies/{movieId}/screening/extend or /end | Screening actions |

Paths are relative to `/api/v1`. Contract v1.2 documentation was merged; consult current `openapi.yaml` for exact latest schemas. Changes to shared response types require coordination and consumer regression tests. The layout uses React Router Outlet and does not change data ownership.
