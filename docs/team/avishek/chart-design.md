# Chart and dashboard design

> ITC504 · Movie Performance Management System · Documentation baseline: December 2026. Repository main at `7049284`, with local `App.tsx` layout integration. Latest production build and CI results are not yet confirmed.

## Visualisation choices
| Component | Design | Reason |
|---|---|---|
| Revenue bar chart | Descending movie revenue; highest highlighted | Quick comparison |
| Revenue trend chart | Chronological weekly series | Reveals change over time |
| Performance cards | Total, comparison and status metrics | At-a-glance summary |
| Movie comparison | Searchable/sortable table and revenue share | Precise values |
| Review flags | Reason and contextual metrics | Actionable review |

Charts use Recharts with AUD formatting and tooltips. Dates are UTC calendar labels. Missing weeks are null gaps, not zero. Actual zero values remain valid. Movie identity is based on ID, not title. Aggregate trend sums recorded revenue by week.

## Visual consistency
The December redesign uses dark background #0b0b0d, surface #17171b, red accent #d4112f, white text, muted secondary text and green/red change indicators. Scoped `av-` CSS aligns with operations pages without changing their logic. Cards and charts adapt to narrower viewports; tables retain horizontal scrolling where needed.

## Accessibility and validation
Use text labels and numeric values rather than colour alone, visible keyboard focus and reduced-motion support. Tooltips supplement rather than replace tables. Earlier manual checks covered week selection, sorting, search, tooltips, movie selection, refresh, responsive sizes and offline recovery. Full WCAG compliance has not been audited. The prior build emitted a chunk-size warning; consider code splitting only with team agreement.
