import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getMovie } from '../../shared/api/movies.api';
import { extendScreening, endScreening } from '../../shared/api/management.api';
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

  // screening decision state
  const [extendBy, setExtendBy] = useState('1');
  const [confirmEnd, setConfirmEnd] = useState(false);
  const [acting, setActing] = useState(false);
  const [actionMsg, setActionMsg] = useState<{ type: 'ok' | 'error'; text: string } | null>(null);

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

  async function handleExtend() {
    if (!movie) return;
    setActing(true);
    setActionMsg(null);
    try {
      const { message: apiMessage, ...updated } = await extendScreening(movie.movieId, Number(extendBy));
      setMovie({ ...movie, ...updated });
      setActionMsg({ type: 'ok', text: apiMessage ?? `Screening extended by ${extendBy} week(s).` });
    } catch (err) {
      setActionMsg({ type: 'error', text: err instanceof Error ? err.message : 'Could not extend the screening.' });
    } finally {
      setActing(false);
    }
  }

  async function handleEnd() {
    if (!movie) return;
    setActing(true);
    setActionMsg(null);
    try {
      const { message: apiMessage, ...updated } = await endScreening(movie.movieId);
      setMovie({ ...movie, ...updated });
      setConfirmEnd(false);
      setActionMsg({ type: 'ok', text: apiMessage ?? 'Screening ended.' });
    } catch (err) {
      setActionMsg({ type: 'error', text: err instanceof Error ? err.message : 'Could not end the screening.' });
    } finally {
      setActing(false);
    }
  }

  const showImage = poster && !broken;
  const ended = movie?.screeningStatus === 'ended';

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
                <div>
                  <dt>Screening status</dt>
                  <dd>
                    {movie.screeningStatus}
                    {movie.extendedWeeks ? ` (${movie.extendedWeeks} wk extended)` : ''}
                  </dd>
                </div>
              </dl>

              {/* Screening decision */}
              <div className="nf-manage">
                <h2>Screening decision</h2>

                {ended ? (
                  <p>This screening has ended, so no further action is possible.</p>
                ) : (
                  <>
                    <p className="p-hint">
                      Is this movie doing well? Extend it. Is it slowing down? End the screening.
                    </p>

                    <div className="nf-manage-row">
                      <label htmlFor="extend-weeks">Extend by</label>
                      <select
                        id="extend-weeks"
                        value={extendBy}
                        onChange={(e) => setExtendBy(e.target.value)}
                        disabled={acting}
                      >
                        <option value="1">1 week</option>
                        <option value="2">2 weeks</option>
                        <option value="3">3 weeks</option>
                        <option value="4">4 weeks</option>
                      </select>
                      <button type="button" className="p-btn" onClick={handleExtend} disabled={acting}>
                        {acting ? 'Working…' : 'Extend screening'}
                      </button>
                    </div>

                    {!confirmEnd ? (
                      <button
                        type="button"
                        className="p-btn secondary nf-danger"
                        onClick={() => { setConfirmEnd(true); setActionMsg(null); }}
                        disabled={acting}
                      >
                        End screening
                      </button>
                    ) : (
                      <div className="nf-confirm" role="alertdialog" aria-label="Confirm ending the screening">
                        <p>
                          End the screening of <strong>{movie.title}</strong>? It will stop being shown
                          and this cannot be undone here.
                        </p>
                        <div className="p-actions">
                          <button type="button" className="p-btn nf-danger-solid" onClick={handleEnd} disabled={acting}>
                            {acting ? 'Ending…' : 'Yes, end it'}
                          </button>
                          <button type="button" className="p-btn secondary" onClick={() => setConfirmEnd(false)} disabled={acting}>
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                )}

                {actionMsg && (
                  <div className={`p-banner ${actionMsg.type}`} role={actionMsg.type === 'error' ? 'alert' : 'status'}>
                    {actionMsg.text}
                  </div>
                )}
              </div>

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