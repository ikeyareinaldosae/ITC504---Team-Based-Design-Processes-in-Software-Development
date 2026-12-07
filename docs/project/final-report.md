# Final project technical report

> ITC504 · Movie Performance Management System · Documentation baseline: 7 December 2026. Repository main at `7049284`, with local `App.tsx` layout integration. Latest production build and CI results are not yet confirmed.

## Executive summary
The Movie Performance Management System is a single-cinema web prototype for weekly revenue capture, reporting and screening review. React and TypeScript provide the interface, Express exposes REST endpoints, Prisma connects to PostgreSQL 16, and Docker provides a repeatable local database. The latest pulled main includes the analytics redesign, revenue management, shared layout files and API documentation updates. Local route integration passed type checking and six-page manual testing.

## Design and delivery
The team divided work by database, API, operations UI, analytics and shared UI. This separation supports parallel implementation while keeping a single database and API contract. Git branches, pull requests and CI provide integration control. Reinaldo coordinated shared layout and repository management; Rose implemented persistence; Chandani implemented API; Prakash implemented input/reporting and management UI; Avishek implemented analytics and CI. See [dependencies](../integration/module-dependencies.md).

## Analytics outcome
Earlier baseline data comprised eight movies and 39 records. The 12 October reporting week totalled AUD 159,550 compared with AUD 167,850 one week earlier (−4.9%). Coral Kingdom was the highest revenue movie. Review flags identified Neon Static for a sharp decline and The Last Ferry for low revenue. These are illustrative development results, not commercial claims. Missing data and zero denominators are handled explicitly.

## Quality and evidence
Earlier runs recorded 133 analytics, 19 performance API and 48 database tests passing. The December redesign passed type checking and build with a bundle-size warning. On 7 December the database was healthy, main was pulled to 7049284, local layout integration compiled, and the user confirmed all six pages passed manual integration checks. Latest build and CI are pending evidence; automated linting/formatting is unverified. No full accessibility, security or performance certification is claimed.

## Limitations and future work
The prototype is local, single-cinema and manually refreshed. Current screening status cannot reconstruct historical status. Production authentication, secure deployment, measured performance and comprehensive accessibility testing remain outside confirmed delivery. Consider shared contract consolidation, code splitting and automated browser regression tests after team approval.

## Conclusion and references
The core prototype is operational locally. Final release requires current build/CI evidence and merge of the local App.tsx integration. Sources: [team repository](https://github.com/ikeyareinaldosae/ITC504---Team-Based-Design-Processes-in-Software-Development), [test results](../integration/integration-test-results.md), [scope](project-scope.md), and [requirements](requirements.md). This report is a technical delivery summary, not a claim of final academic acceptance.
