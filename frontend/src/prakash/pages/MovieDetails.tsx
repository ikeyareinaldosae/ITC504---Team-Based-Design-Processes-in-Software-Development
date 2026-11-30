import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getMovie } from '../../shared/api/movies.api';
import type { Movie } from '../../shared/types/api.types';
import TopBar from '../components/TopBar';
import Footer from '../components/Footer';
import { getPoster, setPoster, gradientFor, fileToPoster } from '../utils/posters';
import '../prakash.css';

export default function MovieDetails() {
  const { movieId } = useParams();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [poster, setPosterState] = useState<string | null>(null);
  const [broken, setBroken] = useState(false);
  const [editing, setEditing] = useState(false);
  const [url, setUrl] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const id = Number(movieId);
    if (!Number.isInteger(id)) { setError('That movie link is not valid.'); return; }
    setPosterState(getPoster(id));
    const ctrl = new AbortController();
    getMovie(id, ctrl.signal)
      .then(setMovie)
      .catch((e) => e.name !== 'AbortError' && setError(e.message));
    return () => ctrl.abort();
  }, [movieId]);

  function saveLink() {
    if (!movie) return;
    const value = url.trim();
    if (value && !/^https?:\/\//i.test(value)) {
      setMessage('The link must start with http:// or https://');
      return;
    }
    setPoster(movie.movieId, value);
    setPosterState(value || null);
    setBroken(false);
    setMessage(null);
    setEditing(false);
    setUrl('');
  }

  async function handleFile(file: File | undefined) {
    if (!file || !movie) return;
    try {
      const dataUrl = await fileToPoster(file);
      setPoster(movie.movieId, dataUrl);
      setPosterState(dataUrl);
      setBroken(false);
      setMessage(null);
      setEditing(false);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Could not use that image.');
    } finally {
      if (fileRef.current) fileRef.current.value = '';
    }
  }

  function removePoster() {
    if (!movie) return;
    setPoster(movie.movieId, '');
    setPosterState(null);
    setBroken(false);
    setMessage(null);
  }

  const showImage = poster && !broken;

  return (
    <main className="p-page">
      <TopBar />
      <p><Link to="/report">← Back to weekly report</Link></p>
      {error && <div className="p-banner error" role="alert">{error}</div>}
      {!movie && !error && <p role="status">Loading movie…</p>}

      {movie && (
        <section
          className="nf-detail"
          style={{ backgroundImage: showImage ? `url("${poster}")` : gradientFor(movie.title) }}
        >
          <div className="nf-detail-inner">
            <div className="nf-detail-poster">
              {showImage ? (
                <img src={poster!} alt={`${movie.title} poster`} onError={() => setBroken(true)} />
              ) : (
                <div className="nf-poster-fallback" style={{ background: gradientFor(movie.title) }}>
                  <span>{movie.title}</span>
                </div>
              )}
            </div>

            <div className="nf-detail-body">
              <h1>{movie.title}</h1>
              <dl className="p-summary">
                <div><dt>Genre</dt><dd>{movie.genre || 'Not set'}</dd></div>
                <div><dt>Release date</dt><dd>{movie.releaseDate || 'Not set'}</dd></div>
                <div><dt>Screening status</dt><dd>{movie.screeningStatus}</dd></div>
              </dl>

              <input ref={fileRef} type="file" accept="image/*" hidden
                onChange={(e) => handleFile(e.target.files?.[0])} />

              {!editing ? (
                <div className="p-actions">
                  <button type="button" className="p-btn" onClick={() => fileRef.current?.click()}>
                    {poster ? 'Browse new poster' : 'Browse poster'}
                  </button>
                  <button type="button" className="p-btn secondary" onClick={() => setEditing(true)}>
                    Paste link
                  </button>
                  {poster && (
                    <button type="button" className="p-btn secondary" onClick={removePoster}>
                      Remove poster
                    </button>
                  )}
                </div>
              ) : (
                <div className="nf-detail-edit">
                  <label htmlFor="poster-url">Poster link</label>
                  <input
                    id="poster-url"
                    type="url"
                    placeholder="https://..."
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    aria-invalid={!!message}
                  />
                  <div className="p-actions">
                    <button type="button" className="p-btn" onClick={saveLink}>Save poster</button>
                    <button type="button" className="p-btn secondary" onClick={() => { setEditing(false); setMessage(null); }}>
                      Cancel
                    </button>
                  </div>
                </div>
              )}
              {message && <p className="p-err">{message}</p>}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}