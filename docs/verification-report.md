# Group Technical Verification Report — Movie Performance Management System

> ITC504 Assessment 2, Group Deliverable 2. Markdown version of the group report (Final_document_Review.docx), evidence reviewed through 7 December 2026, updated after lecturer feedback on 8 December 2026.
>
> Guideline sections: **System Architecture Realization** (Sections 5.6–5.9), **End-to-End Integration** (Sections 5.3 and 5.5), **Verification & Testing Strategy** (Sections 9 and 10), **Technical Debt Log** (Section 11).

**SAE University College**

ITC504 — Team-Based Design Processes in Software Development

**MOVIE PERFORMANCE  
MANAGEMENT SYSTEM**

<img src="verification-report-assets/media/image1.png" width="225" alt="" />

**GROUP TECHNICAL VERIFICATION REPORT**

| **Project detail**       | **Information**                                                                                                                                                                                     |
|--------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Project start date       | 14 September 2026                                                                                                                                                                                   |
| Final handover date      | 8 December 2026                                                                                                                                                                                     |
| Project duration         | 86 calendar days (inclusive)                                                                                                                                                                        |
| Repository               | [<u>github.com/ikeyareinaldosae/ITC504---Team-Based-Design-Processes-in-Software-Development</u>](https://github.com/ikeyareinaldosae/ITC504---Team-Based-Design-Processes-in-Software-Development) |
| Technology summary       | React + TypeScript • Express • PostgreSQL 16 • Prisma • Docker Compose • GitHub Actions                                                                                                             |
| Team size / contribution | Five members • 20% contribution each                                                                                                                                                                |
| Agreement date           | 23 October 2026 (team contribution statement supplied by the team)                                                                                                                                  |
| Report evidence cut-off  | Repository snapshots and public GitHub evidence reviewed through 7 December 2026                                                                                                                    |

Table 1. Document control and project identification


# Executive Summary 

The Movie Performance Management System is a web-based prototype for a single cinema environment. It provides a shared workflow for recording weekly movie revenue, reviewing selected reporting weeks, comparing movie performance, exploring revenue trends and identifying movies that may require management attention. The prototype also supports screening-status decisions, including extending or ending a screening.

The delivered solution is organised as a React and TypeScript frontend, an Express and TypeScript REST API, and a PostgreSQL 16 relational database accessed through Prisma ORM. The API is described in an OpenAPI 3.0.3 contract, currently version 1.2.0. Docker Compose provisions the PostgreSQL database for local development; the frontend and backend are started as Node.js development processes.

Repository evidence demonstrates five separately owned workstreams that were integrated into one application. Prakash delivered the input, weekly reporting and movie workflow pages; Rose delivered the database; Chandani delivered the REST API and contract; Reinaldo led the team, managed Git and contributed UI/UX guidance and shared navigation assets; and Avishek delivered analytics processing and visualisations. The agreed contribution is 20% per member.

Recorded testing evidence includes 48/48 database tests, 63/63 API tests and 133/133 analytics tests across the documented runs. The latest public main-branch GitHub Actions run within the evidence cut-off, run \#131 dated 7 December 2026, completed successfully and produced a frontend build artifact. This should be read alongside the documented limitations: frontend functional testing was manual, login is not implemented, production deployment and load testing were not performed, and the Docker Compose file currently starts only PostgreSQL.

The project is suitable to hand over as an academic prototype and development baseline. Before production use, the team should complete application containerisation, authentication and authorisation if required, security hardening, automated browser-level tests, deployment configuration and confirmation of the management review thresholds.

## Verification statement

This report is based on the supplied repository ZIP, its embedded documentation and screenshots, the Git history contained in the archive, and the public GitHub repository and Actions evidence. It distinguishes documented test results from independent reproduction. A Linux-side frontend build attempt using the ZIP's bundled node_modules passed TypeScript validation but could not complete Vite bundling because the archive did not contain the platform-specific Rollup binary; the public main-branch CI run on 7 December 2026 (run \#131) nevertheless reports success. Docker was not available in the independent review environment, so the PostgreSQL container was not independently started during this review.

# 1. Introduction

## 1.1 Purpose of this report

This report records the integrated solution delivered by the five-person ITC504 team. It verifies the implemented architecture, major user workflows, database and API integration, testing evidence, repository practices and known limitations. It is intended to support the final group submission and the handover scheduled for 8 December 2026.

## 1.2 Problem statement

Cinema staff need a consistent way to understand how much each movie earns each week. When takings are stored in separate files or are difficult to compare, staff may spend unnecessary time assembling reports and managers may identify weak performance too late. The prototype addresses this problem through a shared web application that records weekly revenue, presents a selected-week report and highlights movies that may need management review.

## 1.3 Project objectives

- Provide a simple form for adding movies and recording weekly revenue in Australian dollars.

- Allow employees to select a Monday-based reporting week and review movie revenue for that period.

- Show historical revenue trends and compare individual movie performance.

- Apply configurable management review rules to identify low revenue or sharp weekly declines.

- Allow authorised operational decisions to extend or end a movie screening through the management workflow.

- Provide a documented REST API and relational data model so team modules can be developed and integrated independently.

- Use GitHub pull requests and continuous integration to coordinate changes and verify the shared application.

## 1.4 Intended users

| **User** | **Primary tasks**                                                                                      |
|----------|--------------------------------------------------------------------------------------------------------|
| Employee | Add a movie; enter weekly revenue; select a reporting week; review weekly reports and trends.          |
| Manager  | Review performance flags; compare historical performance; decide whether to extend or end a screening. |

Table 2. Primary user roles defined by the project blueprint

## 1.5 Project duration

The team supplied 14 September 2026 as the project start date and 8 December 2026 as the handover date. The period is 86 calendar days inclusive. The repository's first recorded commit is dated 25 September 2026; the earlier start date is therefore treated as the project kick-off and planning start, while the Git history provides implementation milestones from 25 September onward.

# 2. Team Structure and Contribution

The team used a shared-contract approach. The work was divided into five primary modules, but integration depended on shared API, data and UI decisions. The role mapping broadly follows the stream-aligned, platform and enabling-team concepts described in Team Topologies (Skelton & Pais, 2019).

| **Team member**              | **Student ID** | **Agreed module / responsibility** | **Contribution** |
|------------------------------|----------------|------------------------------------|------------------|
| Prakash Bhattarai            | 1036126        | Input page and report page         | 20%              |
| Rose Budha (Rose)            | 1036224        | Database                           | 20%              |
| Chandani Gupta               | 1035919        | API and endpoints                  | 20%              |
| Reinaldo Ikeya (Team Leader) | 1035887        | UI/UX and Git administration       | 20%              |
| Avishek Pandey               | 1036025        | Data handling and visuals          | 20%              |
| Total                        | —              | Five equal workstreams             | 100%             |

Table 3. Team membership and agreed contribution

| **Member** | **Documented responsibilities and deliverables**                                                                                                                                                                                                                                                                                                                                                              |
|------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Prakash    | Built the movie input and weekly report experience; implemented movie detail and report-insight pages; connected frontend pages to the shared API client; added revenue correction/deletion and screening decision workflows; contributed to integration fixes and final frontend changes.                                                                                                                    |
| Rose       | Designed and implemented the PostgreSQL 16 schema, Prisma 6.19 model, migration and seed data; created repository functions and SQL report views; enforced uniqueness, date, revenue and status rules; supplied the ER diagram and database test evidence.                                                                                                                                                    |
| Chandani   | Owned the OpenAPI contract and REST API; implemented Express application/server, routes, controllers, validators and error middleware; maintained the API changelog; created automated API integration tests and Postman evidence; added the ESLint and Prettier code-quality job to CI; documented integration and API testing.                                                                              |
| Reinaldo   | Led the group; administered the GitHub repository and pull-request workflow; coordinated branch/merge practices and shared project structure; provided UI/UX guidance and design assets; contributed sidebar navigation and shared-layout styling. The shared layout was wired into App.tsx in PR \#31 on 7 December.                                                                                         |
| Avishek    | Implemented revenue calculations, week-on-week changes, data processors and analytics services; created dashboard and individual performance-analysis pages; developed revenue comparison/trend charts and management review indicators; documented analytics architecture and testing; prepared the team test plan, end-to-end results and local setup guide, and integrated the shared layout into App.tsx. |

Table 4. Workstream responsibilities evidenced in source code, Git history and team documentation

The team contribution agreement supplied for this report records 23 October 2026 as the agreement date for all five members. The repository's architecture blueprint and team charter contain an inconsistent spelling of Rose's name in places; this report follows the agreed contribution statement and current database documentation, using Rose.

## 2.1 Collaboration and integration

The repository history shows development through topic branches and pull requests, with merged changes covering the database, API, frontend reporting, analytics, UI/UX and final documentation. The shared OpenAPI contract acted as the integration boundary between the React pages, Express controllers and database repositories. The API uses JSON over HTTP, and the browser accesses it through the Vite development proxy.

## 2.2 Git contribution evidence

The main branch contains 92 commits as of 7 December 2026. The archived Git history includes merged work such as the initial CI pipeline (23 October), database implementation and migrations (November), Prakash's input/report pages (November), Chandani's API (28 November), Avishek's analytics integration (28 November), subsequent frontend improvements (30 November–3 December), API contract v1.2.0 (4 December), Reinaldo's shared navigation/style changes (5 December), final documentation merged on 6 December, and the shared layout integration, team test documentation and automated linting merged on 7 December in PRs \#28, \#31 and \#32 (Ikeyareinaldosae, 2026).

# 3. Project Timeline and Delivery

The Gantt chart below reconstructs the major work windows from the supplied start/handover dates, Git commit dates, pull-request history and module documentation. Some workstreams overlap. The chart is a project-level reconstruction, not a time-sheet record.

<img src="verification-report-assets/media/image2.png" width="698" alt="" />

Figure 1. Project delivery timeline, reconstructed from repository milestones and the dates supplied by the team.

| **Date**          | **Milestone / evidence**                                                                                                                                                        |
|-------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| 14 Sep 2026       | Project start date supplied by the team.                                                                                                                                        |
| 25 Sep 2026       | Initial Git repository commit.                                                                                                                                                  |
| 2 Oct 2026        | Team charter and team objectives revised.                                                                                                                                       |
| 23 Oct 2026       | Initial GitHub Actions CI pipeline merged; contribution agreement dated 23 October.                                                                                             |
| 1 Nov 2026        | Initial full API contract and database design/schema work merged.                                                                                                               |
| 23 Nov 2026       | PostgreSQL/Prisma database rebuild and database test workflow committed.                                                                                                        |
| 24–26 Nov 2026    | Prakash's input and weekly report pages developed and merged; Vite proxy aligned with API port 5000.                                                                            |
| 27–29 Nov 2026    | Analytics services and visualisations integrated; REST API routes and 63-test API suite added; app screenshots recorded.                                                        |
| 30 Nov–3 Dec 2026 | Frontend fixes and enhancements; movie correction/deletion and screening actions merged.                                                                                        |
| 4 Dec 2026        | OpenAPI contract updated to version 1.2.0.                                                                                                                                      |
| 5 Dec 2026        | Reinaldo's sidebar and shared-layout styling commits recorded.                                                                                                                  |
| 6 Dec 2026        | Final documentation merged; main-branch CI run \#122 completed successfully.                                                                                                    |
| 7 Dec 2026        | Shared layout and team test documentation merged (PRs \#28, \#31); ESLint and Prettier code-quality job added to CI (PR \#32); main-branch CI run \#131 completed successfully. |
| 8 Dec 2026        | Final handover date supplied by the team.                                                                                                                                       |

Table 5. Repository and project milestones

## 3.1 Delivery approach

The team used an iterative integration approach. The architecture blueprint and API contract established shared language and interface expectations. Database and API foundations were merged before the frontend and analytics modules were integrated. Later pull requests addressed compatibility issues, UI refinements, test evidence and the final contract version. This sequence is consistent with incremental delivery and continuous integration practices (GitHub., n.d.; International Software Testing Qualifications Board., 2024).

# 4. Scope and Requirements

| **In scope**                                                          | **Out of scope / not delivered**                                |
|-----------------------------------------------------------------------|-----------------------------------------------------------------|
| Movie creation and catalogue management.                              | Integration with live cinema ticketing or box-office systems.   |
| Weekly revenue entry and correction/deletion.                         | Payment processing or financial settlement.                     |
| Monday-based weekly reporting and historical views.                   | Revenue forecasting or predictive modelling.                    |
| Revenue charts and individual movie analysis.                         | Production-grade identity, access control and role enforcement. |
| Management review flags and screening extend/end actions.             | Production deployment and high-availability operations.         |
| Optional login was discussed in the blueprint but is not implemented. | Real user authentication and authorisation in this release.     |

Table 6. Project scope boundary

| **Requirement**                  | **Implementation evidence / status**                                                                  |
|----------------------------------|-------------------------------------------------------------------------------------------------------|
| Create movie                     | React movie form calls the shared API; database enforces non-empty and case-insensitive unique title. |
| Record weekly revenue            | Revenue form submits a movie, Monday weekStart and AUD revenue to the performance API.                |
| Prevent duplicate weekly records | Database unique constraint on (movieId, weekStart); API maps conflict to HTTP 409.                    |
| Select and view a week           | Weekly report page loads available weeks and displays revenue rows, totals and top earner.            |
| Compare historical performance   | Analytics dashboard and performance-analysis page display charts, summaries and weekly change.        |
| Flag weak performance            | Review flags identify below-minimum revenue and sharp drops; ended movies are excluded.               |
| Extend/end screening             | Movie detail/management workflow exposes extend and end actions; API updates screening status.        |
| Refresh data                     | Dashboard and performance analysis hooks expose manual refresh and loading/error states.              |

Table 7. Core functional requirements and implementation evidence

# 5. System Architecture and Technology

The implemented solution follows a three-part web architecture: a browser-based React application, a REST API and a relational database. The architecture blueprint uses the C4 model to describe system context, containers and components (Brown, n.d.). The API contract separates frontend and backend development by defining operations, parameters, response schemas and error responses (OpenAPI Initiative., 2020).

In practice, the system follows one weekly cycle. An employee first adds a movie on the Movie Input page if it is new, then records its revenue for a Monday-based reporting week. The API validates the entry and PostgreSQL stores exactly one record per movie per week. Nothing derived is stored: when a report page is opened, the database views calculate the previous week’s revenue, the difference and the percentage change for the selected week.

Staff read the selected week on the Weekly Report and Report Insights pages, while the Analytics Dashboard and Performance Analysis pages show totals, trends and comparisons across weeks. Movies that fall below the minimum revenue or drop sharply are flagged for management review. A manager then decides on the Movie Details page whether to extend or end the screening, and an ended movie is excluded from later flags. If a figure was entered incorrectly, staff correct or delete it on the Weekly Report page, and every page shows the corrected value on its next request. Section 5.3 follows one record through this cycle.

<img src="verification-report-assets/media/image3.png" width="698" alt="" />

Figure 2. Logical system architecture derived from the implemented source tree and runtime configuration.

## 5.1 Technology stack

| **Layer**            | **Technology evidenced in repository**                                 | **Purpose**                                                                                                |
|----------------------|------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------|
| Frontend             | React 18.3.1; TypeScript; React Router 6.28; Vite 5.4; Recharts 3.11.1 | Pages, navigation, state, API calls, charts and build pipeline.                                            |
| Backend              | Node.js; TypeScript; Express 5.3; Supertest 7.3                        | REST routes, controllers, request validation, error handling and API tests.                                |
| Database             | PostgreSQL 16; Prisma 6.19                                             | Persistent movie/performance records, constraints, views and typed database access.                        |
| Local infrastructure | Docker Compose; PostgreSQL image postgres:16                           | Starts the local database container and persistent volume.                                                 |
| API contract         | OpenAPI 3.0.3; openapi.yaml v1.2.0                                     | Shared interface specification for 12 paths and 14 operations (13 implemented plus the login placeholder). |
| Source control / CI  | Git; GitHub pull requests; GitHub Actions; ESLint 9; Prettier 3        | Branch-based collaboration, review history, automated tests, linting and build artifact.                   |

Table 8. Technology stack

## 5.2 Runtime topology

| **Service**           | **Local address / port**     | **Responsibility**                                                   |
|-----------------------|------------------------------|----------------------------------------------------------------------|
| React / Vite frontend | http://localhost:5173        | Browser UI; proxies /api requests to the backend during development. |
| Express API           | http://localhost:5000/api/v1 | Health, movies, performance, reports and management endpoints.       |
| PostgreSQL            | localhost:5432               | Persistent relational data; Docker Compose service named db.         |

Table 9. Local development topology

## 5.3 Request flow

<img src="verification-report-assets/media/image4.png" width="698" alt="" />

Figure 3. Typical user action from React page through the API and repository layer to PostgreSQL and back.

The frontend does not connect directly to PostgreSQL. React pages and hooks use the shared API client; Express applies validation and error middleware before calling the appropriate repository or analytics service. Prisma mediates database access. This separation supports the API's role as a controlled boundary and is consistent with HTTP resource-oriented API design (Fielding et al., Eds.; Fielding, 2000).

**Worked example.** The following example traces the seeded record for Neon Static (movie 6) in the week commencing 12 October 2026 through the complete workflow.

**1. Entry.** An employee opens /input, selects Neon Static, chooses Monday 12 October 2026 and enters 5100. RevenueForm checks that the date is a Monday and that the amount has at most two decimals, then the shared API client sends POST /api/v1/performance with the body {"movieId": 6, "weekStart": "2026-10-12", "revenue": 5100}.

**2. Validation and storage.** The Vite proxy forwards the request to Express on port 5000. The performance route runs createPerformanceBody, which confirms that movieId is a whole number, that 2026-10-12 is a Monday and that the revenue is valid. The controller calls Rose’s recordRevenue repository function; PostgreSQL inserts the row once its CHECK constraints pass and generates the ISO week label 2026-W42. The API returns 201 Created with the new recordId.

**3. Duplicate protection.** If the same movie and week are submitted again, the unique index on (movieId, weekStart) raises PostgreSQL error 23505. The API error handler converts it into 409 Conflict with the message “A record for movie 6 in the week of 2026-10-12 already exists.”, which the form displays to the employee.

**4. Reporting.** When a manager opens the Analytics Dashboard for the same week, GET /reports/weekly?weekStart=2026-10-12 reads v_weekly_report, which joins the record with the one seven days earlier: AUD 5,100.00 this week against AUD 12,950.00 last week, a difference of −AUD 7,850.00 and a change of −60.6%. The week’s total across seven movies is AUD 159,550.00.

**5. Review and decision.** GET /management/review-flags reads v_review_flags. Because −60.6% exceeds the 30% drop threshold, Neon Static is returned with reason SHARP_DROP, and The Last Ferry (AUD 3,200.00) is returned with BELOW_MIN_REVENUE; the dashboard shows two flagged movies (Figure 8). The manager can open /movies/6 and end the screening: POST /movies/6/screening/end sets screeningStatus to ended, and the movie no longer appears in future review flags.

## 5.4 Frontend routes

| **Route**             | **Page / purpose**                                             | **Owner** |
|-----------------------|----------------------------------------------------------------|-----------|
| /input                | Movie creation and weekly revenue entry.                       | Prakash   |
| /report               | Week selector, weekly revenue table, totals and top earner.    | Prakash   |
| /movies/:movieId      | Movie details, record management and screening actions.        | Prakash   |
| /insights             | Report insights / supporting analysis.                         | Prakash   |
| /dashboard            | Analytics overview, charts, movie comparison and review flags. | Avishek   |
| /performance-analysis | Individual movie historical performance analysis.              | Avishek   |

Table 10. Implemented frontend route map

## 5.5 API contract and endpoint groups

The current OpenAPI file declares OpenAPI 3.0.3 and API contract version 1.2.0. The 12 paths include 14 operations: 13 implemented endpoints and the optional login placeholder. The authentication path remains a documented placeholder and is not implemented in this release.

| **Path**                           | **Methods** | **Purpose / status**                             |
|------------------------------------|-------------|--------------------------------------------------|
| /health                            | GET         | API health check.                                |
| /movies                            | GET, POST   | List and create movies.                          |
| /movies/{movieId}                  | GET         | Retrieve one movie.                              |
| /performance                       | POST        | Create a weekly performance record.              |
| /performance/{recordId}            | PUT, DELETE | Correct or delete a weekly record.               |
| /reports/weeks                     | GET         | List reporting weeks with data.                  |
| /reports/weekly                    | GET         | Return a selected weekly report and summary.     |
| /reports/charts/revenue-trend      | GET         | Return historical revenue trend data.            |
| /management/review-flags           | GET         | Return management review flags.                  |
| /movies/{movieId}/screening/extend | POST        | Extend screening by a requested number of weeks. |
| /movies/{movieId}/screening/end    | POST        | End a movie screening.                           |
| /auth/login                        | POST        | Documented optional endpoint; not implemented.   |

Table 11. API endpoint groups from openapi.yaml v1.2.0

The API uses JSON request/response bodies and a standard error structure with code and message fields. The documented status handling includes 200, 201, 204, 400, 404, 409 and 500. HTTP semantics and JSON interoperability are standardised in RFC 9110 and RFC 8259 (Bray, Ed.; Fielding et al., Eds.).

## 5.6 Blueprint versus final architecture

The final running system keeps the three containers of the Week 7 architecture blueprint (web application, REST API and relational database, with only the API reaching the database), but several components changed during development. The main differences are:

- Database: the blueprint named a relational data store; the first schema used SQLite, and it was rebuilt as PostgreSQL 16 with Prisma (PR \#15) to enforce integrity rules and run reporting views in the database.

- Business rules: the blueprint placed the review rule and weekly summaries in API services. In the final system the v_weekly_report and v_review_flags views and Avishek's analytics services compute them, and the API controllers call these through Rose's repositories.

- API contract: v1.0.0 grew to v1.2.0. Movie endpoints and a health check were added, weekly report rows gained recordId for correction and deletion, and dropPercent must be above 0.

- Charts: the blueprint fed charts from the report page; the final system has separate dashboard and performance-analysis pages that call the API through the shared client.

- Security: the blueprint showed HTTPS and an optional login service. The prototype runs over HTTP on localhost and login is not implemented; /auth/login remains a documented placeholder.

- Shared UI: shared styles became Reinaldo's SharedLayout and Sidebar, which wrap every route since PR \#31.

## 5.7 API and endpoint implementation

Chandani implemented the REST API in backend/src/chandani/ as four layers that every request passes through. Routes for movies, performance, reports and management map each path in openapi.yaml to a handler; validators check the request before any database call; controllers call Rose’s repository functions or Avishek’s analytics services; and a final error-handling middleware converts every failure into the contract’s { code, message } format. The Express application in backend/src/app.ts mounts the routes under /api/v1, enables CORS and limits JSON bodies to 100 KB, while server.ts starts the API on port 5000 and disconnects from the database cleanly on shutdown.

Validation is built from small shared functions in validators/common.ts, such as mondayDate, money and bodyId, so every endpoint applies the same rules: weekStart must be a real Monday date, revenue must be zero or more with at most two decimal places, and identifiers must be whole numbers. Database errors are translated rather than exposed: PostgreSQL error 23505 (unique violation) becomes HTTP 409 and 23503 (foreign-key violation) becomes 404, so users see a readable message instead of SQL details.

The contract was maintained alongside the code. Chandani restored openapi.yaml as v1.1.0 on 26 November after a folder upload had replaced it with a placeholder, and released v1.2.0 on 4 December when recordId was added to weekly report rows (PR \#26). Her 63 integration tests (tests/integration/movies, performance and reports) send real HTTP requests through the API to PostgreSQL using Supertest and run on every pull request; she also added the ESLint and Prettier code-quality job in PR \#32.

## 5.8 Input and report page implementation

Prakash built the four operational pages in frontend/src/prakash/: Movie Input, Weekly Report, Report Insights and Movie Details. They call the API through the shared client in frontend/src/shared/api/apiClient.ts, which builds each /api/v1 URL, sends JSON and turns any { code, message } response into an ApiError that the page displays. Data is loaded through custom hooks (useWeeks and useWeeklyReport) that cancel an outdated request with an AbortController when the user changes week, so a slow response cannot overwrite a newer selection.

On the Movie Input page, RevenueForm validates input before sending it: the date must be a Monday, the revenue must be a non-negative amount with up to two decimals, and invalid characters are removed as the user types. The API and the database enforce the same rules again, so the browser check improves feedback rather than replacing server-side validation. Movies are split into “Now showing” and “Ended screenings” by screeningStatus. Posters can be uploaded or linked; they are resized to 400 pixels wide and stored in the browser’s localStorage rather than in the database.

The Weekly Report page lets staff choose a reporting week, shows the top five movies by revenue and a searchable, sortable list, and includes a RevenueManager component that corrects or deletes a record through PUT and DELETE /performance/{recordId}. When correcting revenue it sends ticketsSold and screenings back unchanged, because the API would otherwise clear them. Report Insights (utils/insights.ts) ranks every movie, calculates its share of the weekly total and applies the same placeholder thresholds as the server (AUD 5,000 and a 30% drop, plus 10% growth for “Doing well”) to produce a plain-language decision. Movie Details lets a manager extend a screening by one to four weeks or, after a confirmation step, end it.

## 5.9 UI/UX design and Git administration

Reinaldo provided the shared layout and navigation in frontend/src/reinaldo/. SharedLayout.tsx wraps every route in App.tsx (PR \#31) and supplies the page header, which derives the page title from the current route, the footer and a “Skip to main content” link for keyboard users. On small screens the sidebar becomes a menu opened by a button that sets aria-expanded and aria-controls, and it closes when the route changes or the Escape key is pressed. Sidebar.tsx groups navigation into Analytics (Dashboard and Performance Analysis) and Operations (Movie Input, Weekly Report and Report Insights) using React Router NavLink, so the current page is highlighted. SharedLayout.css defines the dark cinema theme, responsive breakpoints at 1,024 and 600 pixels, and a reduced-motion rule for users who prefer less animation.

As team leader and Git administrator, Reinaldo created the repository on 25 September 2026 and the team charter on 2 October, which sets the Git rules: a protected main branch, feature/, fix/ and docs/ branches, typed commit messages and pull requests under 200 lines. He added the design and assets folder (6 November) and the pull request template (20 November), and configured branch protection so that every pull request requires one approving review. He merged 20 of the 31 pull-request merges on main up to 7 December; Avishek and Prakash merged the rest when he was unavailable. The early placeholder components (Button, Card, DataTable, LoadingSpinner, Modal and MainLayout) remain empty and are recorded as technical debt in Table 17.

# 6. Database Design and Data Integrity

Rose designed and built the database. Her first schema used SQLite; in PR \#15, merged on 25 November, she rebuilt it as PostgreSQL 16 with Prisma ORM 6.19 so that the integrity rules and reporting calculations could run inside the database. Because Prisma’s schema language cannot express CHECK constraints, generated columns or views, she wrote these by hand in the initial migration (database/prisma/migrations/20261123000000_init/migration.sql). The schema has four tables: movies, performance, settings and an optional users table. Rose also wrote the 15 repository queries (Q1–Q15) in backend/src/rose/repositories/ that the API calls, the seed script that loads eight movies and 39 weekly records, and 48 database tests. In PR \#23 she generated the Prisma client into the backend so that the API and CI could import it.

<img src="verification-report-assets/media/image5.png" width="704" alt="" />

Figure 4. Entity relationship diagram supplied in Rose's database documentation. The central relationship is one movie to many weekly performance records.

| **Entity**  | **Key fields / purpose**                                                                              |
|-------------|-------------------------------------------------------------------------------------------------------|
| movies      | movieId (PK), title, genre, releaseDate, screeningStatus, extendedWeeks.                              |
| performance | recordId (PK), movieId (FK), weekStart, revenue, optional ticketsSold/screenings, calculated isoWeek. |
| settings    | name (PK), value; stores minRevenue and dropPercent review thresholds.                                |
| users       | userId (PK), username, passwordHash, role; optional and not used by current login flow.               |

Table 12. Database entities and key fields

## 6.1 Normalisation

The schema is normalised to third normal form (3NF). Each table has a single-column primary key and holds facts about one entity only. Movie attributes (title, genre, release date, screening status and extended weeks) are stored once in movies, and each weekly result is a row in performance that refers to its movie through the movieId foreign key instead of repeating the title. Every non-key attribute depends on the whole key and on nothing else, so a movie’s title or status is changed in one row and cannot become inconsistent across its weekly records. The review thresholds are stored as name–value rows in settings rather than being repeated in each record.

Two design decisions are deliberate. First, derived values are not stored: the previous week’s revenue, the difference, the percentage change and the weekly totals are calculated by the v_weekly_report view each time they are requested, so a corrected record can never leave a stale total behind. Second, isoWeek depends on weekStart rather than on the key, which is a transitive dependency. It is defined as a generated column (GENERATED ALWAYS AS), so PostgreSQL recalculates it from weekStart and it cannot be edited out of step. It is kept because it provides a readable week label (for example 2026-W42) and is indexed for reporting queries.

## 6.2 Integrity rules

- One performance record per movie per Monday-based reporting week, enforced by a unique constraint on (movieId, weekStart).

- weekStart must be a Monday; ISO week label is calculated from the stored date.

- Revenue is non-negative AUD with no more than two decimal places.

- ticketsSold and screenings, when supplied, cannot be negative.

- Movie title cannot be blank and is unique without case sensitivity.

- A performance record must reference an existing movie; deleting a movie cascades to its records.

- Screening status is constrained to active, extended or ended.

## 6.3 Reporting views and review rules

The v_weekly_report view supplies each weekly record with the previous week's revenue, the difference and percentage change. The v_review_flags view marks records below minRevenue or falling by dropPercent or more, excluding ended movies. The current documented defaults are AUD 5,000 minimum revenue and a 30% decline. The contract changelog explicitly labels these thresholds as placeholders pending confirmation by the team or intended cinema stakeholders.

## 6.4 Seed data evidence

| **Metric**                   | **Recorded value**              |
|------------------------------|---------------------------------|
| Movies in seed data          | 8                               |
| Weekly performance records   | 39                              |
| Reporting weeks              | 6                               |
| Historical revenue           | AUD 972,870.50                  |
| Selected week in screenshots | Week commencing 12 October 2026 |
| Selected-week total revenue  | AUD 159,550.00 across 7 movies  |
| Selected-week best performer | Coral Kingdom — AUD 66,800.00   |

Table 13. Seed and sample reporting values recorded in module evidence

# 7. User Interface and Workflow Evidence

The screenshots below were taken on 7 December 2026 from the final version of the application running locally (frontend on localhost:5173, API on port 5000), after the shared layout (PR \#31) was merged. They are grouped by page in sidebar order and show the selected week commencing 12 October 2026, using the seeded sample data. They are evidence of the integrated pages at that point; they do not represent a production deployment.

### Analytics Dashboard (/dashboard)

Built by Avishek. The page calls GET /reports/weekly for the selected and the previous week, GET /movies, GET /reports/charts/revenue-trend and GET /management/review-flags.

<img src="verification-report-assets/media/image6.jpg" width="687" alt="" />

Figure 5. Analytics Dashboard: total weekly revenue of AUD 159,550.00, best-performing movie, tickets sold and screenings for the week of 12 October 2026.

<img src="verification-report-assets/media/image7.jpg" width="687" alt="" />

Figure 6. Analytics Dashboard: weekly revenue by movie and total revenue trend from 7 September to 12 October 2026.

<img src="verification-report-assets/media/image8.jpg" width="687" alt="" />

Figure 7. Analytics Dashboard: movie performance comparison with revenue change, revenue share and screening status.

<img src="verification-report-assets/media/image9.jpg" width="687" alt="" />

Figure 8. Analytics Dashboard: management review flags for Neon Static (sharp decline) and The Last Ferry (below minimum revenue).

### Performance Analysis (/performance-analysis)

Built by Avishek. The page uses GET /movies and GET /reports/charts/revenue-trend to show the history of one selected movie.

<img src="verification-report-assets/media/image10.jpg" width="687" alt="" />

Figure 9. Performance Analysis for Coral Kingdom: total, latest, average and highest weekly revenue across six reporting weeks.

<img src="verification-report-assets/media/image11.jpg" width="687" alt="" />

Figure 10. Performance Analysis: individual revenue trend for Coral Kingdom from 7 September to 12 October 2026.

### Movie Input (/input)

Built by Prakash. The page uses GET /movies, POST /movies and POST /performance. Posters are stored in the browser, not in the database.

<img src="verification-report-assets/media/image12.jpg" width="687" alt="" />

Figure 11. Movie Input: forms to record weekly revenue and to add a new movie.

<img src="verification-report-assets/media/image13.jpg" width="687" alt="" />

Figure 12. Movie Input: posters of the movies that are now showing.

<img src="verification-report-assets/media/image14.jpg" width="687" alt="" />

Figure 13. Movie Input: ended screenings, with Grandma's Gold marked as ended.

### Weekly Report (/report)

Built by Prakash. The page uses GET /reports/weeks and GET /reports/weekly, and PUT and DELETE /performance/{recordId} to correct or delete a revenue record.

<img src="verification-report-assets/media/image15.jpg" width="687" alt="" />

Figure 14. Weekly Report: top earner Coral Kingdom (AUD 66,800.00), seven movies reported and AUD 159,550.00 in total.

<img src="verification-report-assets/media/image16.jpg" width="687" alt="" />

Figure 15. Weekly Report: top five movies of the week with posters and revenue.

<img src="verification-report-assets/media/image17.jpg" width="687" alt="" />

Figure 16. Weekly Report: correct or delete revenue, with Edit and Delete actions for each record.

<img src="verification-report-assets/media/image18.jpg" width="687" alt="" />

Figure 17. Weekly Report: page footer with page links and each team member's role.

### Report Insights (/insights)

Built by Prakash. The page uses GET /reports/weeks, GET /reports/weekly and GET /reports/charts/revenue-trend and gives a plain-language decision for each movie.

<img src="verification-report-assets/media/image19.jpg" width="687" alt="" />

Figure 18. Report Insights: decision summary asking for review of Neon Static and The Last Ferry before next week.

<img src="verification-report-assets/media/image20.jpg" width="687" alt="" />

Figure 19. Report Insights: share of revenue by movie and revenue over time.

<img src="verification-report-assets/media/image21.jpg" width="687" alt="" />

Figure 20. Report Insights: Coral Kingdom, Midnight Harbour and Outback Run, each with a decision.

<img src="verification-report-assets/media/image22.jpg" width="687" alt="" />

Figure 21. Report Insights: Paper Lanterns and Southern Cross marked Steady; Neon Static marked Needs review.

<img src="verification-report-assets/media/image23.jpg" width="687" alt="" />

Figure 22. Report Insights: The Last Ferry below the AUD 5,000.00 weekly minimum and sent to management review.

## 7.1 Observed interface features

- Input page: choose a movie, select a Monday week start, enter AUD revenue, and create a movie with optional genre and release date.

- Weekly report: choose an available week and view per-movie revenue, total revenue, number of reported movies and top earner.

- Analytics dashboard: display total weekly revenue, best-performing movie, ticket/screening totals, movie revenue chart, total revenue trend, comparison and review flags.

- Performance analysis: select a movie and view total, latest, average and highest revenue plus historical trend.

- Movie details: support movie information, revenue record management and screening decisions.

## 7.2 User experience integration note

Reinaldo's SharedLayout and Sidebar now wrap every route in frontend/src/App.tsx, giving all six pages a shared navigation menu, page title, mobile menu and skip link. The integration was merged in PR \#31 on 7 December 2026. MainLayout.tsx and five early reusable component files (Button, Card, DataTable, LoadingSpinner and Modal) remain empty and are not used by the application.

# 8. Data Handling, Analytics and Visualisation

Avishek's implementation separates analytics utilities, processors, services, types and React components. Revenue calculations include currency rounding, revenue differences, percentage change, revenue share and aggregation. Date utilities validate Monday-based weeks and support prior/subsequent reporting periods. Processors prepare weekly summaries, chart data and movie comparisons. Analytics services coordinate database-backed information.

| **Analytics feature** | **What it provides**                                                        |
|-----------------------|-----------------------------------------------------------------------------|
| Performance cards     | Total weekly revenue, best movie, tickets sold and screening totals.        |
| Revenue by movie      | Horizontal comparison of movie revenue for a selected week.                 |
| Revenue trend         | Historical weekly cinema revenue over available reporting weeks.            |
| Movie comparison      | Searchable/sortable movie comparison with revenue and weekly changes.       |
| Individual analysis   | Total, latest, average and highest weekly revenue for a selected movie.     |
| Review flags          | Flags below-minimum revenue and sharp drops; ended screenings are excluded. |

Table 14. Analytics and visualisation functions

## 8.1 Review rule interpretation

The database and API documentation define two review reasons: BELOW_MIN_REVENUE and SHARP_DROP. A movie is flagged if revenue is below the configured minimum or falls by the configured percentage threshold compared with the previous week. If no previous week exists, the minimum-revenue rule is the available comparison. Ended movies are not flagged. These indicators support a manager's decision; they do not automatically extend or end a screening.

## 8.2 Example from recorded evidence

For the reporting week commencing 12 October 2026, the recorded weekly report shows total revenue of AUD 159,550.00 across seven movies, with Coral Kingdom as the top earner at AUD 66,800.00. The analytics screenshot shows the same selected week and a weekly change of -4.9% (AUD -8,300.00) compared with the previous week. These are sample/seed-data results, not live cinema financial data.

# 9. Verification and Testing

Testing evidence is drawn from module-level testing reports, screenshots, the integration history and the public GitHub Actions workflow. The reported tests were executed in separate development environments and runs. The figures below should not be interpreted as a single test run or a formal code-coverage percentage.

| **Test area**                 | **Recorded result** | **Evidence / interpretation**                                                                                                         |
|-------------------------------|---------------------|---------------------------------------------------------------------------------------------------------------------------------------|
| Database integration          | 48 passed, 0 failed | Rose's test report dated 23 Nov and Chandani's screenshot; covers constraints, seed data, report views and repository queries Q1–Q15. |
| Full API integration suite    | 63 passed, 0 failed | Chandani's report dated 28–29 Nov; Node test runner + Supertest; 12 suites in the recorded latest local run.                          |
| Analytics utilities           | 39 passed, 0 failed | Avishek's testing report.                                                                                                             |
| Analytics processors          | 34 passed, 0 failed | Avishek's testing report.                                                                                                             |
| Analytics services            | 59 passed, 0 failed | Avishek's testing report.                                                                                                             |
| Live analytics DB integration | 1 passed, 0 failed  | Avishek's testing report.                                                                                                             |

Table 15. Documented automated test results

The analytics module report records 133 analytics tests. It also reports a 200-test aggregate made up of 133 analytics tests, 48 database tests and 19 performance API tests. The 19 performance API tests are a subset of Chandani's 63-test full API suite. Counting the full API suite once gives a reconciled cross-module total of 244 recorded test cases (133 analytics + 48 database + 63 API), provided the separate suites are treated as distinct apart from that known subset. This is a reconstruction from separate reports, not a unified coverage report.

## 9.1 Screenshot evidence

<img src="verification-report-assets/media/image24.png" width="687" alt="" />

Figure 23. API integration test terminal output showing 63 tests passed and none failed.

<img src="verification-report-assets/media/image25.png" width="687" alt="" />

Figure 24. Database integration test terminal output showing 48 tests passed and none failed.

## 9.2 Testing limitations

- Frontend functional testing is documented as manual; automated React component/browser tests are not present in the supplied repository.

- The e2e and unit test placeholder files are empty in the supplied snapshot.

- Concurrent-user/load testing was not performed.

- CI reports pass and fail counts but no code-coverage percentage.

- Production deployment testing was outside the recorded test scope.

- The API test report lists the database-stopped 500 response check as pending.

- The shared layout integration (PR \#31) was verified by page checks, not by automated UI tests.

- A local archive-based Linux build attempt passed TypeScript validation but could not run Vite bundling because the archived node_modules lacked the Linux Rollup optional dependency. The main-branch CI run on 7 December 2026 (run \#131) passed the frontend validation/build job.

# 10. Continuous Integration and Repository Governance

The repository contains two GitHub Actions workflows. The main ci.yml workflow runs on pushes, pull requests targeting main and manual dispatch. It has backend/database, frontend validation/build and code-quality jobs, followed by an aggregate final-status job. The backend job provisions PostgreSQL 16, generates Prisma Client, applies migrations, seeds the database, validates TypeScript and runs database, analytics and API tests. The frontend job installs dependencies, checks TypeScript and creates a Vite production build artifact.

The code-quality job, added in PR \#32 on 7 December 2026, meets the guideline requirement for automated linters and formatters. It runs ESLint across the backend, frontend, tests and database code and fails the build on errors (0 errors and 2 warnings across 96 TypeScript files at merge). It also runs a Prettier format check that reports differences without failing the build.

<img src="verification-report-assets/media/image26.png" width="703" alt="" />

Figure 25. CI workflow structure based on .github/workflows/ci.yml; database-tests.yml is a separate database-focused workflow. The code-quality job added on 7 December is listed in Table 16.

| **CI stage**           | **Checks performed**                                                                                                                                                                                |
|------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Backend + database     | PostgreSQL 16 service; npm dependency install; Prisma generation; migration; seed; backend TypeScript check; database tests; analytics utility/processor/live/service tests; API integration tests. |
| Frontend               | Frontend npm ci; TypeScript validation; Vite production build; upload frontend-build artifact with seven-day retention.                                                                             |
| Code quality           | Pinned ESLint 9 and Prettier 3; ESLint on backend, frontend, tests and database code (fails on errors); Prettier format check (report only).                                                        |
| Final status           | Fails the workflow if the backend, frontend or code-quality job is not successful.                                                                                                                  |
| Database-only workflow | Runs the database build/seed/48-test suite when database, backend or database integration test files change on selected branches/PRs.                                                               |

Table 16. Continuous-integration checks

## 10.1 Latest public CI evidence

The public GitHub Actions page shows that the latest main-branch workflow run within the evidence cut-off, run \#131 for merge commit c7d0150 on 7 December 2026, completed successfully in approximately 1 minute 22 seconds. All four jobs passed: Backend and Database Testing, Frontend Validation and Build, Code Quality (ESLint and Prettier) and CI Final Status (GitHub Actions, 2026). The earlier main-branch run \#122 on 6 December 2026 also succeeded and displayed two warnings that actions targeting Node.js 20 were being forced to run on Node.js 24; these warnings did not cause any run to fail.

## 10.2 Git workflow

The repository contained 32 pull requests (#1 to \#32) at the evidence cut-off, all merged into main through topic branches, covering the database, API, input and report pages, analytics, UI navigation, CI and documentation. The team charter describes pull-request review and shared contract changes through PRs. Pull request pages show that branch protection requires at least one approving review before merging, Apart from seven early setup commits made directly to main before the pull-request rule was in place (25 September to 23 October 2026), every change reached main through a pull request. PR \#33 (8 December 2026) added the full README and this report at docs/verification-report.md.

GitHub review records, checked on 7 December 2026, show an approving review on 31 of the 32 pull requests (only the initial upload, \#1, has none). Review requests were mostly assigned to Reinaldo as Git administrator and to Avishek:

- Avishek approved 13 pull requests (#9 to \#14, \#16, \#25 to \#29 and \#32) and commented on \#18.

- Reinaldo approved 11 pull requests (#2, \#3, \#5, \#6, \#8, \#18 and \#20 to \#24).

- Chandani approved 5 pull requests (#4, \#7, \#15, \#23 and \#31).

- Prakash approved 3 pull requests (#17, \#19 and \#30).

- Rose has no approvals recorded on GitHub.

Most reviews are approvals without written comments, so the PR history shows that every change was reviewed, but it records little of the reviewers' reasoning. Written review comments and a more even spread of review requests are recommended for future work (Table 17).

# 11. Technical Debt, Risks and Limitations

| **Priority** | **Finding**                                                                                                                                                   | **Impact / recommended action**                                                                                                                                                            |
|--------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| High         | Only PostgreSQL is defined in docker-compose.yml; frontend and backend Dockerfiles are empty.                                                                 | The complete application cannot be launched as a containerised stack. Add tested frontend/API images and health/dependency configuration, or clearly retain a database-only Compose setup. |
| High         | Authentication is not implemented; /auth/login is only documented in OpenAPI and security is optional.                                                        | Do not expose sensitive data in a real deployment. Implement identity, secure sessions/tokens and role-based authorisation, or remove unused auth contract elements.                       |
| High         | Frontend automated unit and browser-level end-to-end tests are not implemented in the supplied snapshot.                                                      | Manual checks can miss regressions. Add component tests and automated user journeys for input, reporting, refresh and screening actions.                                                   |
| Medium       | Review thresholds (AUD 5,000 and 30%) are marked as placeholders.                                                                                             | Confirm thresholds with the intended cinema manager and expose validated configuration rather than treating defaults as business policy.                                                   |
| Medium       | No load, concurrency, resilience or production deployment test evidence.                                                                                      | Test simultaneous writes, database outage recovery, backups, logging, monitoring and deployment behaviour before production.                                                               |
| Medium       | docs/api/api-integration-guide.md and some scripts are empty.                                                                                                 | Use the repository README (added in PR \#33) as the operational starting point; keep runbooks and test evidence maintained with code.                                                      |
| Medium       | CI uses Node 24 while module test reports include Node 22; workflow actions display Node 20 deprecation warnings.                                             | Standardise the Node version in local setup and CI; update GitHub actions to supported versions when available.                                                                            |
| Medium       | The API enables CORS with the default broad configuration and has no production security middleware in app.ts.                                                | Restrict allowed origins, add security headers/rate limits where appropriate, validate deployment secrets and require HTTPS outside local development.                                     |
| Medium       | CI reports test results but no code-coverage percentage.                                                                                                      | Add a coverage tool such as c8 with the Node test runner and publish the coverage summary in CI.                                                                                           |
| Medium       | Most pull request reviews are approvals without written comments, and review requests were concentrated on two members.                                       | Require at least one written review comment on code PRs, and rotate review requests across all members.                                                                                    |
| Low          | The analytics test report notes a production bundle-size warning above the default 500 kB threshold and earlier dependency advisories.                        | Review bundle splitting and run dependency/security scans before release.                                                                                                                  |
| Low          | MainLayout.tsx and five early reusable component files (Button, Card, DataTable, LoadingSpinner, Modal) are empty; the application uses SharedLayout instead. | Empty, unused files can confuse future developers. Remove them or implement them in a later release.                                                                                       |
| Low          | 82 files do not yet match the agreed Prettier format; the check is report-only.                                                                               | Run prettier --write in one formatting-only pull request, then make the Prettier check blocking.                                                                                           |

Table 17. Technical debt and risk register

## 11.1 Security posture

This release is an academic prototype, not a production-hardened service. The optional users table stores passwordHash rather than plaintext, but authentication is not active. The Compose credentials are local-development defaults and must not be reused in a hosted environment. The supplied ZIP included a local .env file, but it is not tracked in the Git tree and .gitignore excludes it; secrets should remain outside the repository. A future release should use an application-security verification checklist such as OWASP ASVS (OWASP Foundation., 2025) and secure software development practices such as NIST SSDF (National Institute of Standards and Technology., 2022).

# 12. Recommendations and Future Scope

1.  Complete containerisation: create production-ready frontend and backend Dockerfiles, add both services to Compose, use health checks and avoid development credentials.

2.  Tidy the shared UI: remove or implement the empty MainLayout and early component files, and check the mounted shared navigation for spacing, responsiveness and accessibility.

3.  Confirm business review thresholds with management; make them configurable, documented and auditable.

4.  Decide whether authentication is required. If yes, implement login, password hashing, token/session management, role checks and secure transport; if not, remove the unused login endpoint and user model from the operational scope.

5.  Add frontend component tests and end-to-end tests for movie creation, revenue recording, duplicate handling, weekly reporting, revenue correction/deletion and screening decisions.

6.  Add load and concurrency tests, database backup/restore procedures, monitoring and structured logging.

7.  Validate OpenAPI contract changes in CI and add API compatibility tests between the React client and Express routes.

8.  Align Node.js and GitHub Actions versions; address action deprecation warnings and review dependency advisories.

9.  Improve dashboard accessibility with keyboard navigation, accessible chart summaries, colour-independent status cues and responsive testing.

10. Consider real ticketing integration only as a separately scoped future project, with reconciliation, privacy and data-governance requirements.

11. Add code-coverage reporting to CI, and make the Prettier check blocking after a one-off formatting pull request.

# 13. Handover Checklist

| **Handover item**             | **Status / note**                                                                                                                                                |
|-------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Public GitHub repository      | Available; main branch contains source, pull-request history and workflows.                                                                                      |
| Frontend source               | React and TypeScript pages for input, report, movie details, insights and analytics.                                                                             |
| Backend source                | Express API, controllers, validators, middleware, database repositories and analytics services.                                                                  |
| Database                      | PostgreSQL 16 schema, Prisma migration, seed data, report views and ERD.                                                                                         |
| API contract                  | openapi.yaml v1.2.0; 12 paths / 14 operations (13 implemented plus login placeholder); login is not implemented.                                                 |
| Automated tests               | Documented database, API and analytics results; frontend tests remain a gap.                                                                                     |
| CI workflows                  | ci.yml (backend, frontend, code-quality and final-status jobs) and database-tests.yml; main-branch run \#131 on 7 Dec succeeded, including the code-quality job. |
| Local configuration           | Use .env.example to create .env; never commit secrets.                                                                                                           |
| README                        | Full README with setup, tests and CI added to the repository in PR \#33 (8 December 2026).                                                                       |
| Technical verification report | This document; includes architecture, timeline, contribution, tests, risks and recommendations.                                                                  |
| Production readiness          | Not certified; authentication, full-stack Docker, frontend e2e, security and load testing remain.                                                                |

Table 18. Handover package and readiness

## 13.1 Handover commands

The repository README provides the exact local setup, database, development, test and build commands. The key operational sequence is: configure .env from .env.example; start PostgreSQL with docker compose; install root/backend/frontend dependencies; generate Prisma Client; apply migrations; seed the sample database; then start the API and frontend through the root development script.

## 13.2 Handover acceptance note

The handover date is 8 December 2026, as supplied by the team. The report records the implementation state and evidence available through 7 December 2026. Any code or configuration changes made after that evidence cut-off should be rechecked against the latest main-branch CI result before submission or further release.

# 14. Conclusion

The team has delivered an integrated academic prototype that demonstrates a complete data-entry-to-reporting workflow for weekly movie revenue. The system combines a React interface, an Express REST API, a PostgreSQL/Prisma data layer and analytics visualisations. The team divided ownership across five modules and used a shared OpenAPI contract and GitHub pull-request workflow to coordinate integration.

The repository and documented test evidence show successful database, API and analytics validation, and the latest public main-branch CI run reviewed for this report succeeded. The project is ready for academic handover as a prototype. It should not be represented as production-ready or fully containerised until the technical debt and security limitations documented above are addressed.

# References

Bray, T. (Ed.). *(2017). The JavaScript Object Notation (JSON) data interchange format (RFC 8259).* Internet Engineering Task Force. https://www.rfc-editor.org/rfc/rfc8259

Brown, S. (n.d.). *The C4 model for visualising software architecture.* https://c4model.com/

Docker. (n.d.). *Docker Compose documentation.* https://docs.docker.com/compose/

Evans, E. (2003). *Domain-driven design: Tackling complexity in the heart of software.* Addison-Wesley. https://www.pearson.com/en-us/subject-catalog/p/domain-driven-design-tackling-complexity-in-the-heart-of-software/P200000003302/9780321125217

Fielding, R. T. (2000). *Architectural styles and the design of network-based software architectures (Doctoral dissertation).* University of California, Irvine. https://www.ics.uci.edu/~fielding/pubs/dissertation/top.htm

Fielding, R., Nottingham, M., & Reschke, J. (Eds.). *(2022). HTTP semantics (RFC 9110).* Internet Engineering Task Force. https://www.rfc-editor.org/rfc/rfc9110

Fowler, M. (2002). *Patterns of enterprise application architecture.* Addison-Wesley. https://martinfowler.com/books/eaa.html

GitHub Actions. (2026, December 7). Movie Performance Management System CI, run \#131 for commit c7d0150 \[Workflow run\]. https://github.com/ikeyareinaldosae/ITC504---Team-Based-Design-Processes-in-Software-Development/actions/runs/47735552298

GitHub. (n.d.). *GitHub Actions documentation.* https://docs.github.com/en/actions

Ikeyareinaldosae. (2026). *ITC504 — Team-Based Design Processes in Software Development \[GitHub repository\].* https://github.com/ikeyareinaldosae/ITC504---Team-Based-Design-Processes-in-Software-Development

International Organization for Standardization. (2023). *ISO/IEC 25010:2023 — Systems and software engineering: Systems and software quality requirements and evaluation (SQuaRE) — Product quality model.* https://www.iso.org/standard/78176.html

International Software Testing Qualifications Board. (2024). *Certified Tester Foundation Level syllabus.* https://www.istqb.org/certifications/certified-tester-foundation-level

Lad, M. (n.d.). *Supertest: Super-agent driven library for testing Node.js HTTP servers.* https://github.com/ladjs/supertest

Microsoft. (n.d.). *TypeScript handbook.* https://www.typescriptlang.org/docs/handbook/intro.html

National Institute of Standards and Technology. (2022). *Secure software development framework (SSDF) version 1.1 (SP 800-218).* https://csrc.nist.gov/pubs/sp/800/218/final

OpenAPI Initiative. (2020). *OpenAPI specification, version 3.0.3.* https://spec.openapis.org/oas/v3.0.3

OpenJS Foundation. (n.d.-a). *Express 5.x guide: Routing and middleware.* https://expressjs.com/en/5x/guide/routing.html

OpenJS Foundation. (n.d.-b). *Node.js test runner documentation.* https://nodejs.org/api/test.html

OWASP Foundation. (2025). *Application Security Verification Standard (ASVS) 5.0.0.* https://asvs.owasp.org/

PostgreSQL Global Development Group. (n.d.). *PostgreSQL 16 documentation.* https://www.postgresql.org/docs/16/

Prisma. (n.d.). *Prisma ORM documentation.* https://www.prisma.io/docs/orm

React Router. (n.d.). *React Router documentation.* https://reactrouter.com/en/main

React Team. (n.d.). *React documentation: Quick start and core concepts.* https://react.dev/learn

Recharts Group. (n.d.). *Recharts documentation.* https://recharts.org/en-US/guide

Skelton, M., & Pais, M. (2019). *Team topologies: Organizing business and technology teams for fast flow.* IT Revolution. https://teamtopologies.com/

Vite Team. (n.d.). *Getting started with Vite.* https://vite.dev/guide/

# Appendix A — Local Development Quick Reference

Prerequisites: Git, Node.js 24 LTS (to align with the current CI workflow), npm and Docker Desktop / Docker Engine with Compose. The current Compose file starts PostgreSQL only.

```bash
# 1. Clone and enter the repository
git clone https://github.com/ikeyareinaldosae/ITC504---Team-Based-Design-Processes-in-Software-Development.git
cd ITC504---Team-Based-Design-Processes-in-Software-Development

# 2. Create local environment configuration
# PowerShell:
Copy-Item .env.example .env
# macOS/Linux:
cp .env.example .env

# 3. Install dependencies
npm ci
npm --prefix backend ci
npm --prefix frontend ci

# 4. Start PostgreSQL
docker compose up -d db

# 5. Generate Prisma Client, migrate and seed
npm --prefix backend run db:generate
npm --prefix backend run db:migrate
npm --prefix backend run db:seed

# 6. Start backend + frontend together
npm run dev
```

# Appendix B — Evidence and interpretation notes

- The ER diagram and test screenshots are embedded from docs/team/rose and docs/team/chandani in the supplied repository archive. The application screenshots in Section 7 were taken on 7 December 2026 from the final version of the application.

- The API contract changelog records version 1.2.0 on 4 December 2026 and describes the current open items around review thresholds and optional login.

- The public GitHub Actions run \#131 for main merge commit c7d0150 completed successfully on 7 December 2026, with the backend/database, frontend, code-quality and final-status jobs all passing. The earlier run \#122 on 6 December 2026 showed two action-runtime deprecation warnings.

- The local .env file was not included in the report and was not reproduced. The repository .gitignore excludes .env; keep real secrets out of version control.

- The report uses Rose (Rose Budha in database module documentation) to follow the user-supplied team contribution statement rather than inconsistent spelling in older planning material.

- This version was updated on 7 December 2026 for PRs \#28, \#31 and \#32 (shared layout, team test documentation and automated linting) and corrects the API operation count to 14.

# Appendix C — AI Declaration Form

The group's Artificial Intelligence Declaration Form, dated 26 November 2026, is reproduced below.

<img src="verification-report-assets/media/image27.png" width="660" alt="" />
