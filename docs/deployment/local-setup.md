# Local development setup

> ITC504 · Movie Performance Management System · Documentation baseline: 7 December 2026. Repository main at `7049284`, with local `App.tsx` layout integration. Latest production build and CI results are not yet confirmed.

## Prerequisites
Git, Node.js/npm, Docker Desktop and a terminal. Recorded Windows environment: Node 24.15.0, npm 11.8.0, Git 2.56.0, Docker 29.9.2. Use the team-supported versions and lockfiles; these are observed versions, not minimum requirements.

## Fresh installation
```cmd
git clone https://github.com/ikeyareinaldosae/ITC504---Team-Based-Design-Processes-in-Software-Development.git
cd ITC504---Team-Based-Design-Processes-in-Software-Development
if not exist .env copy .env.example .env
docker compose up -d db
npm ci
npm --prefix backend ci
npm --prefix frontend ci
npm --prefix backend run db:generate
npm --prefix backend run db:migrate
```
Run `npm --prefix backend run db:seed` only on a disposable or approved fresh database. Seed execution may replace existing records. Existing installations need not reinstall dependencies unless lockfiles change or packages are missing.

## Start
```cmd
npm run dev
```
Root startup runs frontend and backend concurrently. Keep the terminal open; Ctrl+C stops development servers. Docker remains separate.

| Page | Local URL |
|---|---|
| Weekly report (default) | http://localhost:5173/report |
| Movie input | http://localhost:5173/input |
| Report insights | http://localhost:5173/insights |
| Analytics dashboard | http://localhost:5173/dashboard |
| Performance analysis | http://localhost:5173/performance-analysis |
| Movie details | http://localhost:5173/movies/2 (if ID exists) |
| API health | http://localhost:5000/api/v1/health |

## Verify and update
```cmd
npm --prefix frontend run build
cd frontend
.\node_modules\.bin\tsc.cmd --noEmit
```
For updates, inspect `git status --short`, preserve intended changes, switch to main and `git pull --ff-only origin main`. Review changed lockfiles and migrations before running setup again. At the documented baseline the shared layout required a local route wrapper in `App.tsx`; confirm the integration PR is merged before assuming a fresh clone includes it.
