import { useEffect, useState } from 'react';
import { listMovies } from '../../shared/api/movies.api';
import type { Movie } from '../../shared/types/api.types';
import MovieForm from '../components/MovieForm';
import RevenueForm from '../components/RevenueForm';
import PosterCard from '../components/PosterCard';
import TopBar from '../components/TopBar';
import Footer from '../components/Footer';
import '../prakash.css';

export default function MovieInput() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    listMovies(ctrl.signal)
      .then(setMovies)
      .catch((e) => e.name !== 'AbortError' && setError(e.message));
    return () => ctrl.abort();
  }, []);

  const showing = movies.filter((m) => m.screeningStatus !== 'ended');
  const ended = movies.filter((m) => m.screeningStatus === 'ended');

  return (
    <main className="p-page">
      <TopBar />
      <h1>Enter weekly revenue</h1>
      <p className="p-sub">Add a movie if it is new, then record how much it earned in a week.</p>
      {error && <div className="p-banner error" role="alert">Could not load movies: {error}</div>}

      <div className="p-grid">
        <RevenueForm movies={movies} />
        <MovieForm onCreated={(m) => setMovies((prev) => [...prev, m])} />
      </div>

      <h2 className="nf-row-title">Now showing</h2>
      {showing.length === 0 ? (
        <div className="p-empty">No movies are showing. Add a movie above.</div>
      ) : (
        <div className="nf-grid">
          {showing.map((m) => (
            <PosterCard key={m.movieId} movieId={m.movieId} title={m.title} status={m.screeningStatus} />
          ))}
        </div>
      )}

      {ended.length > 0 && (
        <>
          <h2 className="nf-row-title">Ended screenings</h2>
          <p className="p-hint">
            These movies have stopped screening. You can still correct their revenue from the weekly report page.
          </p>
          <div className="nf-grid">
            {ended.map((m) => (
              <PosterCard key={m.movieId} movieId={m.movieId} title={m.title} status={m.screeningStatus} />
            ))}
          </div>
        </>
      )}

      <Footer />
    </main>
  );
}