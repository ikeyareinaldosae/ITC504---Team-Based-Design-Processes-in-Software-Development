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

      <h2 className="nf-row-title">Your movies</h2>
      {movies.length === 0 ? (
        <div className="p-empty">No movies yet. Add your first movie above.</div>
      ) : (
        <div className="nf-grid">
          {movies.map((m) => (
            <PosterCard key={m.movieId} movieId={m.movieId} title={m.title} />
          ))}
        </div>
      )}

      <Footer />
    </main>
  );
}