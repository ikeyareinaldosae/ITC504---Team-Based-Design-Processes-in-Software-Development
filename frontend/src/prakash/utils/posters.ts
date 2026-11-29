const KEY = 'moviePosters';
type PosterMap = Record<string, string>;

function read(): PosterMap {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}');
  } catch {
    return {};
  }
}

export function getPoster(movieId: number): string | null {
  return read()[movieId] ?? null;
}

export function setPoster(movieId: number, url: string): void {
  const map = read();
  if (url.trim()) map[movieId] = url.trim();
  else delete map[movieId];
  try {
    localStorage.setItem(KEY, JSON.stringify(map));
  } catch {
    /* storage full or blocked: ignore */
  }
}

/** A dark, unique-looking gradient for movies that have no poster yet. */
export function gradientFor(title: string): string {
  let hash = 0;
  for (const ch of title) hash = (hash * 31 + ch.charCodeAt(0)) % 360;
  return `linear-gradient(160deg, hsl(${hash} 70% 30%), hsl(${(hash + 40) % 360} 60% 8%))`;
}/** Reads an image file, shrinks it to 400px wide and returns a small data URL. */
export function fileToPoster(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Please choose an image file (JPG, PNG or WebP).'));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read that file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('That image could not be opened.'));
      img.onload = () => {
        const scale = Math.min(1, 400 / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Could not process the image.'));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}