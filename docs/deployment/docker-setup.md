# Docker database setup

> ITC504 · Movie Performance Management System · Documentation baseline: 7 December 2026. Repository main at `7049284`, with local `App.tsx` layout integration. Latest production build and CI results are not yet confirmed.

## Architecture
Docker Compose runs PostgreSQL 16 only. Express and React run on the host through npm. The `db` service uses container `movies-db`, database/user `movies`, port 5432 and named volume `movies-db-data`. The health check uses `pg_isready -U movies -d movies`.

## Start and verify
From the repository root with Docker Desktop running:
```cmd
docker compose up -d db
docker compose ps
docker exec movies-db pg_isready -U movies -d movies
```
Expected: healthy container and accepting connections. On 7 December the container was reported healthy; the other project's PostgreSQL container was stopped.

## Persistence and shutdown
Use `docker compose stop db` to stop without deleting data. Restart with `docker compose up -d db`. Never use `docker compose down -v` unless intentionally destroying the database. The volume persists independently of the container. Before destructive testing, export a backup:
```cmd
docker exec movies-db pg_dump -U movies -d movies > movies-backup.sql
```
Keep backups outside Git. Restore only into an approved target database after checking its contents.

## Port conflicts and security
Only one service can bind the same host port. Stop the competing local database before starting this one. The supplied Compose configuration exposes port 5432 on all interfaces; it is a development configuration, not a secure production deployment. Restrict binding to loopback and use strong credentials for any wider deployment after team approval. Do not expose PostgreSQL directly to the internet.

See [local setup](local-setup.md) and [troubleshooting](troubleshooting.md).
