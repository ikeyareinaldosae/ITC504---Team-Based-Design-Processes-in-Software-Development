# Testing Results: API Module

**Owner:** Chandani Gupta (1035919)
**Last updated:** 29 November 2026

## 1. Environment

| Item | Version |
| --- | --- |
| Operating system | Windows (WSL 2) |
| Node.js | 22 (GitHub CI uses Node 24) |
| Docker Desktop | 4.100.1 (Docker Engine 29.9.3) |
| PostgreSQL | 16 (Docker container `movies-db`) |
| Prisma | 6.19.0 |
| Postman | Desktop app |

## 2. Environment verification (completed 26 November 2026)

Before building the API, I set up the project locally and checked that Rose's database works on my laptop.

| Check | Command | Result |
| --- | --- | --- |
| Database container running | `docker compose up -d db`, `docker info` | 1 container running, 0 stopped |
| Packages installed, client generated | `npm install` | Prisma Client 6.19.0 generated |
| Database tests | `npm run test:db` | **48 tests, 48 passed, 0 failed** (482 ms) |
| Seed data | `npm run db:studio` | Movie 8, Performance 39, Setting 2, User 0 |
| Postman | Collection "Movie Performance API" | `baseUrl` = `http://localhost:5000/api/v1` |

## 3. Issues found during setup

| Issue | Fix |
| --- | --- |
| Docker install failed: "Virtual Machine Platform" not enabled | Re-installed with the All-users option and WSL 2 |
| `npm install` reported 4 high-severity advisories in development tools | Did not run `npm audit fix --force`, to keep Rose's pinned versions; all tests still pass |
| Setup guide suggests `npx prisma migrate dev` | Use `npm run db:migrate`; `migrate dev` would drop Rose's hand-written rules and views |
| Contract on `main` was an empty v0.1.0 placeholder | Restored and updated to v1.1.0 |

## 4. How the API is tested

- **Automated:** 63 tests in `tests/integration/` (`movies.test.ts`, `performance.test.ts`, `reports.test.ts`), using Node's built-in test runner with Supertest. Run with `npm run test:api` in `backend`.
- **Continuous integration:** the step "Run API integration tests" runs these tests on every pull request in GitHub Actions.
- **Manual:** Postman requests and browser checks, with screenshots.
- **Clean data:** every test that changes data puts it back, so the seed data is the same after the tests.

## 5. Results summary

| Check | Where | Result |
| --- | --- | --- |
| API tests | My laptop, 28 Nov 2026 | **63 tests, 63 passed, 0 failed** |
| GitHub CI on PR #18 | Commit `6bbf9e1` | **All 7 checks passed** |
| PR #18 merged into `main` | 28 Nov 2026, by Reinaldo | Done |
| Database tests on latest `main` | My laptop, 29 Nov 2026 | **48 tests, 48 passed, 0 failed** |
| API tests on latest `main` (after PR #19) | My laptop, 29 Nov 2026 | **63 tests, 63 passed, 0 failed**, 12 suites |
| Whole app (`npm run dev`) | My laptop, 29 Nov 2026 | API on port 5000, website on port 5173 |

## 6. API test plan and results

| # | Test | Input | Expected | Actual | Result |
| --- | --- | --- | --- | --- | --- |
| 1 | Health check | GET /health | 200 | 200 `{"status":"ok"}` | Pass |
| 2 | List movies | GET /movies | 200, 8 movies | 200, 8 movies sorted by title | Pass |
| 3 | Unknown movie | GET /movies/999 | 404 | 404 | Pass |
| 4 | Invalid ID | GET /movies/abc (also 0, -1, 1.5) | 400 | 400 | Pass |
| 5 | Duplicate title, other case | POST /movies "coral kingdom" | 409 | 409 | Pass |
| 6 | Record revenue | POST /performance, movie 8, 2026-10-19, 1234.56 | 201 | 201, with ISO week | Pass |
| 7 | Same movie and week again | Repeat test 6 | 409 | 409 | Pass |
| 8 | Revenue exactly 0 | revenue 0 | 201 | 201 | Pass |
| 9 | Negative revenue | revenue -0.01 | 400 | 400 | Pass |
| 10 | Three decimals | revenue 10.555 | 400 | 400 | Pass |
| 11 | Week not a Monday | weekStart 2026-10-20 (Tuesday) | 400 | 400 | Pass |
| 12 | Unknown movie for a record | movieId 99 | 404 | 404 | Pass |
| 13 | Delete twice | DELETE same record twice | 204, then 404 | 204, then 404 | Pass |
| 14 | Weeks with data | GET /reports/weeks | 6 weeks, newest first | 2026-10-12 down to 2026-09-07 | Pass |
| 15 | Weekly report | weekStart 2026-10-12 | 200, 7 movies, total 159550.00 | 200, 7 movies, total 159550, best Coral Kingdom | Pass |
| 16 | Report without a week | GET /reports/weekly | 400 | 400 | Pass |
| 17 | Empty week | weekStart 2025-01-06 | 200, total 0, empty list | 200, total 0, empty list | Pass |
| 18 | Review flags | weekStart 2026-10-12 | Neon Static SHARP_DROP, The Last Ferry BELOW_MIN_REVENUE | Same | Pass |
| 19 | Ended movie not flagged | Grandma's Gold | Not in flags | Not in flags | Pass |
| 20 | Extend an ended screening | POST /movies/7/screening/extend | 409 | 409 | Pass |
| 21 | End a screening | POST /movies/1/screening/end | 200, status ended | 200, status ended | Pass |
| 22 | Database stopped | any request | 500, no technical details | Not run yet (manual check) | Pending |

## 7. Extra edge cases covered by the automated tests

- Body that is not valid JSON returns 400
- Unknown path returns 404 in the standard `{ code, message }` format
- Movie title missing, empty or only spaces returns 400
- Impossible dates (2026-02-30, 2026-13-45) and other date formats (19/10/2026) return 400
- Revenue sent as text, tickets sold below 0, and decimal screenings return 400
- PUT /performance corrects revenue (200); unknown record returns 404
- Revenue trend chart: all movies in date order, one movie with `movieId`, empty list for an unknown movie
- Review flags boundaries: revenue equal to `minRevenue` is not flagged; a drop equal to `dropPercent` is flagged
- Review flags input: negative `minRevenue`, `dropPercent` of 0 or above 100 return 400
- Extending with no body adds 1 week; extending twice adds up the weeks; weeks of 0 returns 400

## 8. Issues found while building and testing the API

| Issue | Fix |
| --- | --- |
| Database stopped after a break, so 42 tests failed | Restarted with `docker compose up -d db`; 63 of 63 passed |
| Database errors arrive in a different shape through the Prisma adapter | Error handler also reads the PostgreSQL error code (for example 23505 gives 409) |
| GitHub web upload placed 5 docs in the root folder | Moved them with `git mv` into `docs/api` and `docs/team/chandani` |
| On 29 Nov, `vite` was not recognised when running `npm run dev` | Ran `npm install` inside `frontend` |

## 9. Integration with the frontend (checked 29 November 2026)

Avishek's and Prakash's pages read data from my API. For week 2026-10-12 every page matches the API tests:

| Page | What it shows |
| --- | --- |
| `/dashboard` | Total $159,550.00, best movie Coral Kingdom, revenue charts |
| `/performance-analysis` | Coral Kingdom over 6 weeks, latest $66,800.00 |
| `/report` | Week of 12 Oct 2026, $159,550.00, 7 movies, top earner Coral Kingdom |
| `/input` | Movie list loaded from GET /movies |

## 10. Screenshots (29 November 2026)

### Database tests: 48 of 48 passed
![Database tests 48 passed](test-db-48-passed.png)

### API tests: 63 of 63 passed
![API tests 63 passed](test-api-63-passed.png)

### Whole app running: API on port 5000, website on port 5173
![App running](app-running.png)

### Health check: GET /api/v1/health
![Health check](health.png)

### Dashboard
![Dashboard](dashboard.png)

### Performance analysis
![Performance analysis](performance-analysis.png)

### Weekly report
![Weekly report](report.png)

### Enter data
![Input form](input.png)
