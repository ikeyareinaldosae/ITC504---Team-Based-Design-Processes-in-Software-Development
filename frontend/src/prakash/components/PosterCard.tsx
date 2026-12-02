import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPoster, setPoster, gradientFor, fileToPoster } from '../utils/posters';
import { formatAUD } from './ReportTable';
import type { ScreeningStatus } from '../../shared/types/api.types';

interface Props {
  movieId: number;
  title: string;
  revenue?: number;
  rank?: number;
  status?: ScreeningStatus;
}

export default function PosterCard({ movieId, title, revenue, rank, status }: Props) {
  const [poster, setPosterState] = useState<string | null>(getPoster(movieId));
  const [editing, setEditing] = useState(false);
  const [url, setUrl] = useState('');
  const [broken, setBroken] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const showImage = poster && !broken;
  const ended = status === 'ended';

  function saveLink() {
    const value = url.trim();
    if (value && !/^https?:\/\//i.test(value)) {
      setMessage('The link must start with http:// or https://');
      return;
    }
    setPoster(movieId, value);
    setPosterState(value || null);
    setBroken(false);
    setMessage(null);
    setEditing(false);
    setUrl('');
  }

  async function handleFile(file: File | undefined) {
    if (!file) return;
    try {
      const dataUrl = await fileToPoster(file);
      setPoster(movieId, dataUrl);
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

  function remove() {
    setPoster(movieId, '');
    setPosterState(null);
    setBroken(false);
    setMessage(null);
    setEditing(false);
  }

  return (
    <article className={`nf-card${ended ? ' nf-ended' : ''}`}>
      <Link to={`/movies/${movieId}`} className="nf-poster" aria-label={`Open ${title}`}>
        {showImage ? (
          <img src={poster!} alt={`${title} poster`} onError={() => setBroken(true)} />
        ) : (
          <div className="nf-poster-fallback" style={{ background: gradientFor(title) }}>
            <span>{title}</span>
          </div>
        )}
        {rank !== undefined && <span className="nf-rank">{rank}</span>}
        {status && status !== 'active' && (
          <span className={`nf-status nf-status-${status}`}>
            {status === 'ended' ? 'Ended' : 'Extended'}
          </span>
        )}
      </Link>

      <div className="nf-info">
        <h3 className="nf-title">{title}</h3>
        {revenue !== undefined && <p className="nf-revenue">{formatAUD(revenue)}</p>}

        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          hidden
          onChange={(e) => handleFile(e.target.files?.[0])}
        />

        {!editing ? (
          <div className="nf-card-actions">
            <button type="button" className="nf-link-btn" onClick={() => fileRef.current?.click()}>
              {poster ? 'Browse new' : 'Browse poster'}
            </button>
            <button type="button" className="nf-link-btn" onClick={() => setEditing(true)}>
              Paste link
            </button>
            {poster && (
              <button type="button" className="nf-link-btn" onClick={remove}>
                Remove
              </button>
            )}
          </div>
        ) : (
          <div className="nf-poster-edit">
            <input
              type="url"
              placeholder="Paste image link (https://...)"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              aria-label={`Poster link for ${title}`}
            />
            <div className="nf-card-actions">
              <button type="button" className="nf-link-btn" onClick={saveLink}>Save</button>
              <button type="button" className="nf-link-btn" onClick={() => { setEditing(false); setMessage(null); }}>
                Cancel
              </button>
            </div>
          </div>
        )}
        {message && <span className="p-err">{message}</span>}
      </div>
    </article>
  );
}