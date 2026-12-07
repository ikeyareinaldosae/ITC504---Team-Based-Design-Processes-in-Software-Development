# Environment variables

> ITC504 · Movie Performance Management System · Documentation baseline: 7 December 2026. Repository main at `7049284`, with local `App.tsx` layout integration. Latest production build and CI results are not yet confirmed.

## Configuration contract
| Variable | Location | Development value / purpose |
|---|---|---|
| DATABASE_URL | Root `.env` | `postgresql://movies:movies@localhost:5432/movies` — Prisma connection |
| VITE_API_BASE_URL | Frontend environment, optional | `/api/v1` by default; Vite proxy forwards to backend |
| POSTGRES_USER | Compose service | `movies` |
| POSTGRES_PASSWORD | Compose service | Local example password `movies` |
| POSTGRES_DB | Compose service | `movies` |

The example database password is for local development only. Never use it in production. Frontend Vite variables are public browser configuration, not a place for secrets.

## Setup
```cmd
if not exist .env copy .env.example .env
```
Check that the URL matches the running database and port. Backend scripts load the root `.env` through dotenv-cli. Restart the server after changing environment configuration. Do not overwrite an existing `.env` without reviewing it.

## Verification
```cmd
npm --prefix backend run db:generate
npm --prefix backend run db:migrate
curl http://localhost:5000/api/v1/health
```
The health endpoint confirms API availability; database-backed reports provide a stronger connectivity check. Do not print secret values in screenshots, commit `.env`, or publish database dumps. Confirm ignore rules with `git check-ignore .env`. If not ignored, coordinate a repository ignore rule before committing.

## Deployment boundary
No production environment or hosting credentials have been established in the recorded work. Configure TLS, secret management, network access and authentication before public deployment.
