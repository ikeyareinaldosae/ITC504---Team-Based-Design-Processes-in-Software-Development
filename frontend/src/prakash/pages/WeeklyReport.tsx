import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useWeeks, useWeeklyReport } from '../hooks/useWeeklyReport';
import WeekSelector from '../components/WeekSelector';
import ReportTable, { formatAUD, formatWeek } from '../components/ReportTable';
import PosterCard from '../components/PosterCard';
import RevenueManager from '../components/RevenueManager';
import TopBar from '../components/TopBar';
import Footer from '../components/Footer';
import { getPoster, gradientFor } from '../utils/posters';
import '../prakash.css';

type SortKey = 'high' | 'low' | 'name';
type ViewKey = 'posters' | 'table';

export default function WeeklyReport() {
  const { weeks, loading: weeksLoading, error: weeksError } = useWeeks();
  const [week, setWeek] = useState<string | null>(null);
  const { report, loading, error, reload } = useWeeklyReport(week);

  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<SortKey>('high');
  const [view, setView] = useState<ViewKey>('posters');

  useEffect(() => {
    if (!week && weeks.length > 0) setWeek(weeks[0]);
  }, [weeks, week]);

  const items = report?.items ?? [];
  const total = items.reduce((sum, i) => sum + i.revenue, 0);
  const byRevenue = useMemo(() => [...items].sort((a, b) => b.revenue - a.revenue), [items]);
  const top = byRevenue[0] ?? null;
  const top5 = byRevenue.slice(0, 5);

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = items.filter((i) => i.title.toLowerCase().includes(q));
    if (sort === 'name') return filtered.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === 'low') return filtered.sort((a, b) => a.revenue - b.revenue);
    return filtered.sort((a, b) => b.revenue - a.revenue);
  }, [items, search, sort]);

  const heroPoster = top ? getPoster(top.movieId) : null;
  const heroStyle = top
    ? { backgroundImage: heroPoster ? `url("${heroPoster}")` : gradientFor(top.title) }
    : { backgroundImage: 'linear-gradient(160deg, #3a0610, #0b0b0d)' };

  // Keep the page on screen while the same week refreshes after an edit or delete
  const sameWeek = report?.weekStart === week;
  const showContent = !error && items.length > 0 && (!loading || sameWeek);

  return (
    <main className="p-page">
      <TopBar />

      <section className="nf-hero" style={heroStyle}>
        <div className="nf-hero-body">
          <p className="nf-hero-tag">{top ? 'TOP EARNER THIS WEEK' : 'WEEKLY REPORT'}</p>
          <h1>{top ? top.title : 'Weekly report'}</h1>
          <p>
            {top
              ? `${formatAUD(top.revenue)} earned. ${items.length} movies reported, ${formatAUD(total)} in total.`
              : 'Choose a week to see what each movie earned.'}
          </p>
          {top && (
            <Link to={`/movies/${top.movieId}`} className="p-btn">View details</Link>
          )}
        </div>
      </section>

      {weeksError && <div className="p-banner error" role="alert">Could not load weeks: {weeksError}</div>}
      <WeekSelector weeks={weeks} value={week} onChange={setWeek} disabled={weeksLoading} />

      {loading && !showContent && <p role="status">Loading report…</p>}

      {error && (
        <div className="p-banner error" role="alert">
          {error} <button className="p-btn secondary" onClick={reload}>Try again</button>
        </div>
      )}

      {!loading && !error && week && items.length === 0 && (
        <div className="p-empty">No revenue has been recorded for this week yet.</div>
      )}

      {showContent && (
        <>
          <dl className="p-summary">
            <div><dt>{formatWeek(week!)}</dt><dd>{formatAUD(total)}</dd></div>
            <div><dt>Movies reported</dt><dd>{items.length}</dd></div>
            {top && <div><dt>Top earner</dt><dd>{top.title}</dd></div>}
          </dl>

          <h2 className="nf-row-title">Top {top5.length} this week</h2>
          <div className="nf-row">
            {top5.map((m, i) => (
              <PosterCard
                key={m.movieId}
                movieId={m.movieId}
                title={m.title}
                revenue={m.revenue}
                rank={i + 1}
                status={m.screeningStatus}
              />
            ))}
          </div>

          <h2 className="nf-row-title">All movies</h2>
          <div className="nf-toolbar">
            <input
              type="search"
              placeholder="Search movies"
              aria-label="Search movies"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select aria-label="Sort movies" value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
              <option value="high">Highest revenue</option>
              <option value="low">Lowest revenue</option>
              <option value="name">Name A to Z</option>
            </select>
            <select aria-label="View" value={view} onChange={(e) => setView(e.target.value as ViewKey)}>
              <option value="posters">Posters</option>
              <option value="table">Table</option>
            </select>
          </div>

          {visible.length === 0 ? (
            <div className="p-empty">No movies match “{search}”.</div>
          ) : view === 'posters' ? (
            <div className="nf-grid">
              {visible.map((m) => (
                <PosterCard
                  key={m.movieId}
                  movieId={m.movieId}
                  title={m.title}
                  revenue={m.revenue}
                  status={m.screeningStatus}
                />
              ))}
            </div>
          ) : (
            <ReportTable items={visible} />
          )}

          <RevenueManager items={items} onChanged={reload} />
        </>
      )}

      {!weeksLoading && !weeksError && weeks.length === 0 && (
        <div className="p-empty">No weeks recorded yet. Enter some revenue first.</div>
      )}

      <Footer />
    </main>
  );
}