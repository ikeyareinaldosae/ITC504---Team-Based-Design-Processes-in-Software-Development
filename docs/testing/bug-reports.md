# Defect and limitation register

> ITC504 · Movie Performance Management System · Documentation baseline: 7 December 2026. Repository main at `7049284`, with local `App.tsx` layout integration. Latest production build and CI results are not yet confirmed.

## Recorded issues
| ID | Issue | Status | Resolution / next action |
|---|---|---|---|
| B01 | Root npx tsc downloaded unsupported tsc package | Resolved locally | Use frontend local TypeScript compiler |
| B02 | SharedLayout import used plural layouts instead of layout | Resolved locally | Correct import path; type check passed |
| B03 | Shared layout merged but App.tsx did not wrap routes | Resolved locally; merge pending | Nested route wrapper; six pages passed |
| B04 | Earlier Vite chunk exceeds 500 kB | Open, nonblocking warning | Measure and consider code splitting |
| B05 | Earlier npm audit vulnerabilities | Unverified current status | Review current audit; avoid forced upgrades |
| B06 | Lint/formatter CI enforcement not confirmed | Verification gap | Inspect scripts and workflow |

## Reproduction and evidence
B01: run npx tsc from root without local compiler; unsupported package prompt observed. B02: import `./reinaldo/layouts/SharedLayout` while directory is `layout`; TS2307 observed. B03: main at 7049284 contained SharedLayout files but App.tsx did not import them; local wrapper corrected integration. B04 was observed in an earlier successful build, not confirmed in latest build. B05 and B06 are verification gaps rather than confirmed current defects.

## Reporting procedure
For new issues record revision, environment, severity, reproduction steps, expected/actual behaviour, evidence, owner and retest outcome. Blocking issues prevent release; nonblocking issues require explicit acceptance. Do not mark a defect closed in main until the fix is merged and verified. No additional defects are asserted without evidence.
