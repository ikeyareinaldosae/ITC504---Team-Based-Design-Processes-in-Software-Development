# Movie Performance Management System

A web application for a single cinema. Staff record each movie's weekly revenue, view weekly reports and analytics, and see which movies need a management review (low revenue or a sharp drop).

ITC504 Team-Based Design Processes in Software Development, SAE University College. Student prototype using seeded sample data; all amounts are in Australian dollars (AUD).

## Team and modules

| Member | Module | Folder |
|---|---|---|
| Reinaldo Ikeya (Team Leader) | Shared UI layout, Git workflow and repository governance | `frontend/src/reinaldo/` |
| Rose Budha | PostgreSQL database, Prisma schema, repository functions | `database/`, `backend/src/rose/` |
| Chandani Gupta | REST API and shared contract (`openapi.yaml`) | `backend/src/chandani/`, `backend/src/app.ts`, `backend/src/server.ts` |
| Prakash Bhattarai | Movie input, weekly report, report insights and movie details pages | `frontend/src/prakash/` |
| Avishek Pandey | Analytics services, dashboard and performance analysis | `backend/src/avishek/`, `frontend/src/avishek/` |

## Technology

React 18 + TypeScript (Vite) · Express 5 + TypeScript · PostgreSQL 16 · Prisma 6.19 · Docker Compose · GitHub Actions

```text
Browser (localhost:5173) --> Vite proxy /api --> Express API (localhost:5000/api/v1) --> PostgreSQL 16 (Docker, port 5432)
```

## Run it locally

Prerequisites: Git, Node.js 22 or 24, npm, and Docker Desktop (or Docker Engine with Compose).

```bash
# 1. Clone the repository
git clone https://github.com/ikeyareinaldosae/ITC504---Team-Based-Design-Processes-in-Software-Development.git
cd ITC504---Team-Based-Design-Processes-in-Software-Development

# 2. Create the environment file
cp .env.example .env              # Windows PowerShell: Copy-Item .env.example .env

# 3. Install dependencies
npm ci
npm --prefix backend ci
npm --prefix frontend ci

# 4. Start PostgreSQL
docker compose up -d db

# 5. Generate the Prisma client, apply the migration and load the seed data
npm --prefix backend run db:generate
npm --prefix backend run db:migrate
npm --prefix backend run db:seed

# 6. Start the API and the website together
npm run dev
```

Then open http://localhost:5173. The API health check is http://localhost:5000/api/v1/health and should return `{"status":"ok"}`.

## Pages

| Page | Route | Purpose |
|---|---|---|
| Analytics Dashboard | `/dashboard` | Weekly totals, best movie, revenue charts, comparison table, management review flags |
| Performance Analysis | `/performance-analysis` | History and trend of one selected movie |
| Movie Input | `/input` | Add a movie and record weekly revenue |
| Weekly Report | `/report` | Weekly totals, top five movies, correct or delete revenue records |
| Report Insights | `/insights` | Plain-language decision for each movie |

## Tests

Run from the `backend` folder with the database running and seeded:

```bash
npm run test:db     # 48 database integration tests
npm run test:api    # 63 API integration tests
```

The 133 analytics tests are in `backend/src/avishek/tests/` and run in CI.

## Continuous integration

`.github/workflows/ci.yml` runs on every push and on every pull request to `main`:

- **Backend:** starts PostgreSQL 16, runs migrations and seed data, type-checks, and runs the database, analytics and API tests.
- **Frontend:** type-checks and builds the website.
- **Code quality:** ESLint (fails on errors) and a Prettier formatting report.

Branch protection on `main` requires a pull request with one approving review before merging.

## Documentation

- API contract: [`openapi.yaml`](openapi.yaml) and [`docs/api/`](docs/api/)
- Group Technical Verification Report: [`docs/verification-report.md`](docs/verification-report.md)
- Architecture: [`docs/architecture/`](docs/architecture/)
- Setup and troubleshooting: [`docs/deployment/`](docs/deployment/)
- Each member's module documentation: [`docs/team/`](docs/team/)
- Team charter: [`teamcharter.md`](teamcharter.md)
