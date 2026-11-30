import { useRef, useState, type FormEvent } from 'react';
import { createMovie } from '../../shared/api/movies.api';
import type { Movie } from '../../shared/types/api.types';
import { setPoster, fileToPoster } from '../utils/posters';

interface Props {
  onCreated: (movie: Movie) => void;
}

export default function MovieForm({ onCreated }: Props) {
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('');
  const [releaseDate, setReleaseDate] = useState('');
  const [posterUrl, setPosterUrl] = useState('');
  const [posterData, setPosterData] = useState<string | null>(null);
  const [titleError, setTitleError] = useState<string | null>(null);
  const [posterError, setPosterError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const clear = () => {
    setTitle(''); setGenre(''); setReleaseDate(''); setPosterUrl(''); setPosterData(null);
    setTitleError(null); setPosterError(null); setError(null); setSuccess(null);
    if (fileRef.current) fileRef.current.value = '';
  };

  async function handleFile(file: File | undefined) {
    if (!file) return;
    try {
      setPosterData(await fileToPoster(file));
      setPosterUrl('');
      setPosterError(null);
    } catch (err) {
      setPosterError(err instanceof Error ? err.message : 'Could not use that image.');
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    let valid = true;
    if (!title.trim()) {
      setTitleError('Enter the movie title.');
      valid = false;
    } else {
      setTitleError(null);
    }
    if (posterUrl.trim() && !/^https?:\/\//i.test(posterUrl.trim())) {
      setPosterError('The poster link must start with http:// or https://');
      valid = false;
    } else if (!posterData) {
      setPosterError(null);
    }
    if (!valid) return;

    setSubmitting(true);
    try {
      const movie = await createMovie({
        title: title.trim(),
        genre: genre.trim() || undefined,
        releaseDate: releaseDate || undefined,
      });
      const poster = posterData ?? posterUrl.trim();
      if (poster) setPoster(movie.movieId, poster);
      setSuccess(`Added “${movie.title}”.`);
      clear();
      setSuccess(`Added “${movie.title}”.`);
      onCreated(movie);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not add the movie.');
    } finally {
      setSubmitting(false);
    }
  }

  const preview = posterData ?? (/^https?:\/\//i.test(posterUrl.trim()) ? posterUrl.trim() : null);

  return (
    <form className="p-card" onSubmit={handleSubmit} noValidate aria-labelledby="movie-form-h">
      <h2 id="movie-form-h">Add a movie</h2>
      {error && <div className="p-banner error" role="alert">{error}</div>}
      {success && <div className="p-banner ok" role="status">{success}</div>}

      <div className="p-field">
        <label htmlFor="mf-title">Title</label>
        <input id="mf-title" value={title} onChange={(e) => setTitle(e.target.value)}
          aria-invalid={!!titleError} aria-describedby={titleError ? 'mf-title-err' : undefined} />
        {titleError && <span id="mf-title-err" className="p-err">{titleError}</span>}
      </div>
      <div className="p-field">
        <label htmlFor="mf-genre">Genre (optional)</label>
        <input id="mf-genre" value={genre} onChange={(e) => setGenre(e.target.value)} />
      </div>
      <div className="p-field">
        <label htmlFor="mf-release">Release date (optional)</label>
        <input id="mf-release" type="date" value={releaseDate} onChange={(e) => setReleaseDate(e.target.value)} />
      </div>

      <div className="p-field">
        <label htmlFor="mf-poster">Poster (optional)</label>
        <div className="nf-poster-pick">
          <button type="button" className="p-btn secondary" onClick={() => fileRef.current?.click()}>
            Browse
          </button>
          <input id="mf-poster" type="url" placeholder="or paste an image link (https://...)"
            value={posterUrl}
            onChange={(e) => { setPosterUrl(e.target.value); setPosterData(null); }}
            aria-invalid={!!posterError} />
        </div>
        <input ref={fileRef} type="file" accept="image/*" hidden
          onChange={(e) => handleFile(e.target.files?.[0])} />
        {preview && (
          <div className="nf-poster-preview">
            <img src={preview} alt="Poster preview" />
            <button type="button" className="nf-link-btn"
              onClick={() => { setPosterData(null); setPosterUrl(''); if (fileRef.current) fileRef.current.value = ''; }}>
              Remove
            </button>
          </div>
        )}
        {posterError && <span className="p-err">{posterError}</span>}
      </div>

      <div className="p-actions">
        <button className="p-btn" type="submit" disabled={submitting}>
          {submitting ? 'Adding…' : 'Add movie'}
        </button>
        <button className="p-btn secondary" type="button" onClick={clear} disabled={submitting}>
          Clear form
        </button>
      </div>
    </form>
  );
}