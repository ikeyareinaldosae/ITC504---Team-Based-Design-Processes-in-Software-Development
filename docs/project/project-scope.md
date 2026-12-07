# Project scope

> ITC504 · Movie Performance Management System · Documentation baseline: 7 December 2026. Repository main at `7049284`, with local `App.tsx` layout integration. Latest production build and CI results are not yet confirmed.

## Purpose
The system supports staff and managers of one cinema hall in recording weekly movie performance, reviewing revenue trends and making informed screening decisions. It replaces fragmented manual calculations with a shared database and consistent reporting interface.

## Included
Movie catalogue, weekly revenue and optional ticket/screening counts; input validation and duplicate prevention; weekly reports, movie details and insights; analytics dashboard and individual performance analysis; review flags and extend/end screening actions; local PostgreSQL persistence; REST API; shared navigation; automated tests and CI; technical documentation.

## Excluded
Multi-cinema tenancy, ticket sales/payment processing, real-time streaming, automated screening decisions, public production hosting, predictive ML and external cinema integrations. Authentication was not included in the agreed prototype scope; a schema user model is not evidence of working access control.

## Constraints and assumptions
AUD currency, Monday reporting weeks, one record per movie/week, local development database per teammate, manual refresh, illustrative seed data for repeatable testing. No claim is made that sample revenue represents real cinema data. Historical revenue is retained when screening ends; current status is not a historical snapshot.

## Acceptance
Users can navigate all six pages, enter and correct valid data, obtain accurate reports and review flags, and manage screening status without losing historical records. Invalid inputs are rejected. The team verifies current tests/build and reviews shared changes before release. See [requirements](requirements.md).
