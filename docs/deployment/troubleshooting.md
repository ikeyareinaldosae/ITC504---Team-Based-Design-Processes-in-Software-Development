# Troubleshooting guide

> ITC504 · Movie Performance Management System · Documentation baseline: 7 December 2026. Repository main at `7049284`, with local `App.tsx` layout integration. Latest production build and CI results are not yet confirmed.

| Symptom | Diagnosis | Resolution |
|---|---|---|
| Docker daemon unavailable | `docker info` | Start Docker Desktop and wait for engine |
| Port 5432 occupied | `docker ps -a` / `netstat -ano` | Stop competing database; preserve volumes |
| Prisma P1012 / missing URL | Check root `.env` exists | Copy example if absent; match database settings |
| Prisma client missing | Check generated client | `npm --prefix backend run db:generate` |
| Database tables missing | Check migration status | `npm --prefix backend run db:migrate` |
| API unreachable | `curl http://localhost:5000/api/v1/health` | Start backend; inspect terminal errors |
| Incorrect `tsc` package prompt | Command run from root without compiler | Use frontend local compiler below |
| TS2307 SharedLayout | Check actual folder name | Import `./reinaldo/layout/SharedLayout` (singular) |
| Sidebar missing | Inspect App.tsx | Nest existing routes under SharedLayout with Outlet |
| Blank chart | Inspect selected week and network response | Check data availability; do not convert missing data to zero |
| Duplicate headers | Inspect nested page layout | Coordinate removal with page owner; do not hide blindly |

## Safe diagnostics
```cmd
docker ps -a
docker logs --tail 50 movies-db
curl http://localhost:5000/api/v1/reports/weeks
cd frontend
.\node_modules\.bin\tsc.cmd --noEmit
```
If Vite selects a different port, use the URL printed in its terminal. If a request fails, record URL, HTTP status and response message without credentials. A 400 indicates invalid input, 404 a missing resource and 409 a conflict under the agreed API contract.

## Escalation
Record commit, environment, reproduction steps, expected/actual behaviour and screenshots. Assign API issues to Chandani, database to Rose, input/report to Prakash, analytics to Avishek and shared layout to Reinaldo. Avoid `npm audit fix --force`, deleting volumes or resetting Git as generic troubleshooting steps.
