# System requirements

> ITC504 · Movie Performance Management System · Documentation baseline: 7 December 2026. Repository main at `7049284`, with local `App.tsx` layout integration. Latest production build and CI results are not yet confirmed.

## Functional requirements
| ID | Requirement | Acceptance criterion |
|---|---|---|
| FR01 | Maintain movie catalogue | Valid movie can be created and retrieved |
| FR02 | Record weekly revenue | Valid Monday and nonnegative revenue accepted |
| FR03 | Prevent duplicates | Same movie/week rejected with conflict |
| FR04 | Correct/delete performance | Selected record changes; totals update after refresh |
| FR05 | Weekly reporting | Selected week totals and movie rows agree with database |
| FR06 | Revenue comparison | Difference and percent use exactly seven days earlier |
| FR07 | Historical trends | Chronological chart; missing weeks not plotted as zero |
| FR08 | Review flags | Low revenue or sharp decline flagged; ended excluded |
| FR09 | Screening decisions | Extend/end actions update current status; history retained |
| FR10 | Shared navigation | All existing pages accessible through one layout |
| FR11 | Error feedback | Invalid or missing resources return meaningful errors |

## Non-functional requirements
| ID | Requirement | Verification |
|---|---|---|
| NFR01 | Maintainability | Modular ownership, typed interfaces and documentation |
| NFR02 | Data integrity | Unique movie/week, relational constraints, validation |
| NFR03 | Reliability | Unit, integration and regression tests |
| NFR04 | Usability | Consistent dark theme, readable charts, responsive layout |
| NFR05 | Accessibility | Keyboard focus, labels, reduced motion; full audit pending |
| NFR06 | Reproducibility | Lockfiles, Docker, migrations and setup instructions |
| NFR07 | Code quality | CI type checks/build/tests; lint/formatter enforcement unverified |
| NFR08 | Security/privacy | No secrets in Git; local-only prototype; production controls pending |

## Business rules
Revenue is AUD, nonnegative, rounded to cents. Previous-week absence or zero denominator yields unavailable percentage. Review defaults historically 5,000 AUD and 30% decline; check latest contract before changing policy. Flags are recommendations for human review, not automatic decisions. Requirements describe intended acceptance; see testing documents for evidence and gaps.
