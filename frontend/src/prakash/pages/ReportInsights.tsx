import { useState } from 'react';
import { useInsights } from '../hooks/useInsights';
import WeekSelector from '../components/WeekSelector';
import RevenuePieChart from '../components/RevenuePieChart';
import RevenueGraph from '../components/RevenueGraph';
import InsightCard from '../components/InsightCard';
import TopBar from '../components/TopBar';
import Footer from '../components/Footer';
import { formatAUD, formatWeek } from '../components/ReportTable';
import type { Verdict } from '../utils/insights';
import '../prakash.css';

type Filter = 'all' | 'good' | 'review';

export default function ReportInsights() {
  const { weeks, week, setWeek, insights, summary, trend, trendTitles, loading, error, reload } = useInsights();
  const [filter, setFilter] = useState<Filter>('all');

  const goodVerdicts: Verdict[] = ['strong', 'steady'];
  const reviewVerdicts: Verdict[] = ['watch', 'poor'];
  const shown = insights.filter((i) =>
    filter === 'good' ? goodVerdicts.includes(i.verdict)
      : filter === 'review' ? reviewVerdicts.includes(i.verdict)
      : true,
  );

  const hasData = insights.length > 0;
  const needsReview = (summary?.needsReview.length ?? 0) > 0;

  return (
    <main className="p-page">
      <TopBar />
      <h1>Report insights</h1>
      <p className="p-sub">See how every movie did this week, in plain words, and what to do next.</p>

      <WeekSelector weeks={weeks} value={week} onChange={setWeek} disabled={loading} />

      {loading && <p role="status">Working out the insights…</p>}

      {error && (
        <div className="p-banner error" role="alert">
          {error} <button className="p-btn secondary" onClick={reload}>Try again</button>
        </div>
      )}

      {!loading && !error && week && !hasData && (
        <div className="p-empty">No revenue has been recorded for this week yet.</div>
      )}

      {!loading && !error && hasData && summary && (
        <>
          <section className={`ins-decision-banner ${needsReview ? 'ins-banner-review' : 'ins-banner-ok'}`}>
            <p className="ins-banner-tag">{needsReview ? 'DECISION NEEDED' : 'ALL CLEAR'}</p>
            <h2>{summary.decision}</h2>
            <p>{summary.text}</p>
          </section>

          <dl className="p-summary">
            <div><dt>{formatWeek(week!)}</dt><dd>{formatAUD(summary.total)}</dd></div>
            <div><dt>Doing well</dt><dd>{summary.counts.strong}</dd></div>
            <div><dt>Steady</dt><dd>{summary.counts.steady}</dd></div>
            <div><dt>Need review</dt><dd>{summary.needsReview.length}</dd></div>
            {summary.best && <div><dt>Best movie</dt><dd>{summary.best.title}</dd></div>}
          </dl>

          <div className="ins-charts">
            <section className="p-card">
              <h2>Share of revenue</h2>
              <RevenuePieChart insights={insights} />
            </section>
            <section className="p-card">
              <h2>Revenue over time</h2>
              <RevenueGraph trend={trend} titles={trendTitles} />
            </section>
          </div>

          <h2 className="nf-row-title">How each movie did</h2>
          <div className="nf-toolbar">
            <select aria-label="Filter movies" value={filter} onChange={(e) => setFilter(e.target.value as Filter)}>
              <option value="all">All movies</option>
              <option value="good">Doing well or steady</option>
              <option value="review">Needs review</option>
            </select>
          </div>

          {shown.length === 0 ? (
            <div className="p-empty">No movies in this group.</div>
          ) : (
            <div className="ins-list">
              {shown.map((i) => <InsightCard key={i.movieId} insight={i} />)}
            </div>
          )}
        </>
      )}

      <Footer />
    </main>
  );
}