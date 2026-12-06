# API Module Overview

**Owner:** Chandani Gupta (1035919)
**Module:** REST API and API contract (`openapi.yaml`)
**Last updated:** 6 December 2026

## Purpose

The API is the layer between the web pages and the database. The pages never talk to the database directly. They send REST requests with JSON bodies to the API, which validates each request, calls the database or analytics functions, and returns a JSON response with a standard status code.

```
Frontend pages (port 5173)  ->  REST API (port 5000)  ->  PostgreSQL database (port 5432)
Prakash, Avishek                Chandani                   Rose
                                    |
                                    +-> Analytics services (Avishek)
```

## Responsibilities

- Own and maintain the API contract, `openapi.yaml`
- Build the REST endpoints under `/api/v1`
- Validate every request before it reaches the database
- Return one standard error format, `{ "code": "...", "message": "..." }`, with 400, 404, 409 and 500
- Test the API manually (Postman) and automatically (Node test runner + Supertest in GitHub CI)
- Document the API for the frontend team

## Files I own

| Folder or file | Contents |
| --- | --- |
| `openapi.yaml` | API contract (v1.2.0) |
| `backend/src/app.ts`, `backend/src/server.ts` | Express app and server on port 5000 |
| `backend/src/chandani/routes/` | movie, performance, report and management routes |
| `backend/src/chandani/controllers/` | One controller per route file |
| `backend/src/chandani/validators/` | Request validation |
| `backend/src/chandani/middleware/` | `errorHandler.ts`, `validateRequest.ts` |
| `backend/src/chandani/testClient.ts` | Shared helper for the API tests |
| `tests/integration/` | `movies.test.ts`, `performance.test.ts`, `reports.test.ts` |
| `docs/api/` | Contract changelog and integration guide |
| `docs/team/chandani/` | This folder, plus test screenshots |

## Dependencies

| Teammate | Relationship |
| --- | --- |
| Rose (database) | The API calls her repository functions in `backend/src/rose/repositories/` (merged in PR #15) |
| Avishek (analytics) | Report and review-flag endpoints call his services in `backend/src/avishek/services/` (merged in PR #17) |
| Prakash (pages) | His input, report and insights pages call the API through the Vite proxy on port 5000 (PR #16, PR #22) |
| Avishek (dashboard) | His dashboard and performance analysis pages call the API (PR #19) |
| Reinaldo (Git, UI/UX) | Reviews and merges pull requests into `main` |

## Progress

| Task | Status |
| --- | --- |
| API contract v1.0.0 (merged 1 Nov, PR #3) | Done |
| Reviewed and approved the database pull request #15 | Done (25 Nov) |
| Local environment set up; database verified (48/48 tests passed) | Done (26 Nov) |
| Postman collection set up | Done (26 Nov) |
| API contract v1.1.0, aligned with the database, port 5000 | Done (27 Nov) |
| API skeleton on port 5000 (server, app, error handling, health check) | Done (28 Nov, PR #18) |
| Read endpoints for movies, reports, charts and review flags | Done (28 Nov, PR #18) |
| Write endpoints for movies, performance and screenings | Done (28 Nov, PR #18) |
| Automated API tests in CI (63 tests, all passing) | Done (28 Nov, PR #18) |
| Whole app checked with the frontend pages; testing results and screenshots | Done (30 Nov, PR #20) |
| Moved Assessment 1 files from the root into `docs` | Done (30 Nov, PR #21) |
| API integration guide for the frontend (`docs/api/api-integration-guide.md`) | Planned |
| Contract v1.2.0: `recordId` in weekly report rows, `dropPercent` above 0 | Done (6 Dec, PR #26) |
