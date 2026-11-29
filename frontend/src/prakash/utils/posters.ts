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

/** Reads an image file, shrinks it to 400px wide and returns a small data URL. */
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

/* ===== Automatic posters (no downloading needed) ===== */
const PALETTES = [
  ['#3a0610', '#d4112f', '#ffd166'],
  ['#0b1d3a', '#1b6ca8', '#7be3a4'],
  ['#2a0a3d', '#8e44ad', '#ff8095'],
  ['#0d2b2a', '#16a085', '#f5a623'],
  ['#3a1d06', '#e67e22', '#ffe6a7'],
  ['#101820', '#4cc9f0', '#f72585'],
  ['#1c1c1c', '#c0392b', '#f1c40f'],
  ['#12263a', '#06d6a0', '#ef476f'],
];

function hashOf(s: string): number {
  let h = 2166136261;
  for (const ch of s) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function wrapTitle(title: string, max = 13): string[] {
  const words = title.trim().split(/\s+/);
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    if (cur && (cur + ' ' + w).length > max) {
      lines.push(cur);
      cur = w;
    } else {
      cur = (cur + ' ' + w).trim();
    }
  }
  if (cur) lines.push(cur);
  return lines.slice(0, 4);
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const cache = new Map<string, string>();

/** A unique, good-looking poster drawn from the movie title. Returns an image data URL. */
export function autoPoster(title: string): string {
  const cached = cache.get(title);
  if (cached) return cached;

  const h = hashOf(title || 'movie');
  const [c1, c2, c3] = PALETTES[h % PALETTES.length];
  const motif = (h >> 3) % 4;

  let seed = h;
  const rnd = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  let art = '';
  if (motif === 0) {
    art =
      `<circle cx="200" cy="230" r="90" fill="${c3}" opacity="0.92"/>` +
      `<path d="M0 420 L90 300 L170 390 L260 270 L340 380 L400 330 L400 600 L0 600Z" fill="#000" opacity="0.45"/>` +
      `<path d="M0 480 L120 380 L220 470 L320 400 L400 460 L400 600 L0 600Z" fill="#000" opacity="0.6"/>`;
  } else if (motif === 1) {
    art = `<circle cx="290" cy="150" r="42" fill="${c3}" opacity="0.95"/>`;
    for (let i = 0; i < 10; i++) {
      const bh = 90 + Math.floor(rnd() * 190);
      art += `<rect x="${i * 40}" y="${470 - bh}" width="38" height="${bh + 140}" fill="#000" opacity="${0.45 + (i % 3) * 0.12}"/>`;
    }
  } else if (motif === 2) {
    for (let r = 40; r <= 170; r += 30) {
      art += `<circle cx="200" cy="240" r="${r}" fill="none" stroke="${c3}" stroke-width="3" opacity="${(1 - r / 220).toFixed(2)}"/>`;
    }
    art += `<circle cx="200" cy="240" r="34" fill="${c3}"/>`;
  } else {
    art += `<polygon points="200,0 120,420 280,420" fill="${c3}" opacity="0.18"/>`;
    art += `<polygon points="60,0 -20,420 140,420" fill="${c3}" opacity="0.1"/>`;
    for (let i = 0; i < 28; i++) {
      art += `<circle cx="${Math.round(rnd() * 400)}" cy="${Math.round(rnd() * 380)}" r="${(1 + rnd() * 2.4).toFixed(1)}" fill="#fff" opacity="${(0.4 + rnd() * 0.6).toFixed(2)}"/>`;
    }
  }

  const lines = wrapTitle(title);
  const baseY = 556 - (lines.length - 1) * 50;
  const text = lines
    .map(
      (l, i) =>
        `<text x="28" y="${baseY + i * 50}" font-family="Helvetica, Arial, sans-serif" font-weight="900" font-size="42" fill="#fff" stroke="#000" stroke-opacity="0.35" stroke-width="1">${esc(l.toUpperCase())}</text>`,
    )
    .join('');

  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600" width="400" height="600">` +
    `<defs>` +
    `<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>` +
    `<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.88"/></linearGradient>` +
    `</defs>` +
    `<rect width="400" height="600" fill="url(#bg)"/>` +
    art +
    `<rect y="320" width="400" height="280" fill="url(#fade)"/>` +
    `<rect x="28" y="${baseY - 58}" width="64" height="5" fill="${c3}"/>` +
    text +
    `</svg>`;

  const url = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  cache.set(title, url);
  return url;
}

/** Every movie without an uploaded poster gets its own drawn poster. */
export function gradientFor(title: string): string {
  return `url("${autoPoster(title)}")`;
}