import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface ProcessedCutouts {
  girlUrl: string;
  boyUrl: string;
}

let cachedCutouts: ProcessedCutouts | null = null;
let processingPromise: Promise<ProcessedCutouts> | null = null;

function removeCheckerboardAndCrop(
  sourceImg: HTMLImageElement,
  sx: number,
  sy: number,
  sw: number,
  sh: number
): string {
  const canvas = document.createElement('canvas');
  canvas.width = sw;
  canvas.height = sh;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return '';

  ctx.drawImage(sourceImg, sx, sy, sw, sh, 0, 0, sw, sh);
  const imgData = ctx.getImageData(0, 0, sw, sh);
  const data = imgData.data;
  const total = sw * sh;
  const visited = new Uint8Array(total);

  const isBackground = (idx4: number) => {
    const r = data[idx4];
    const g = data[idx4 + 1];
    const b = data[idx4 + 2];
    const minC = r < g ? (r < b ? r : b) : g < b ? g : b;
    const maxC = r > g ? (r > b ? r : b) : g > b ? g : b;
    return minC >= 202 && maxC - minC <= 18;
  };

  // BFS flood-fill from all 4 outer edges so enclosed white shirts & socks stay untouched
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const trySeed = (x: number, y: number) => {
    const p = y * sw + x;
    if (visited[p]) return;
    if (isBackground(p * 4)) {
      visited[p] = 1;
      queue[tail++] = p;
    }
  };

  for (let x = 0; x < sw; x++) {
    trySeed(x, 0);
    trySeed(x, sh - 1);
  }
  for (let y = 0; y < sh; y++) {
    trySeed(0, y);
    trySeed(sw - 1, y);
  }

  while (head < tail) {
    const p = queue[head++];
    const x = p % sw;
    const y = (p - x) / sw;

    if (x > 0) {
      const np = p - 1;
      if (!visited[np] && isBackground(np * 4)) {
        visited[np] = 1;
        queue[tail++] = np;
      }
    }
    if (x < sw - 1) {
      const np = p + 1;
      if (!visited[np] && isBackground(np * 4)) {
        visited[np] = 1;
        queue[tail++] = np;
      }
    }
    if (y > 0) {
      const np = p - sw;
      if (!visited[np] && isBackground(np * 4)) {
        visited[np] = 1;
        queue[tail++] = np;
      }
    }
    if (y < sh - 1) {
      const np = p + sw;
      if (!visited[np] && isBackground(np * 4)) {
        visited[np] = 1;
        queue[tail++] = np;
      }
    }
  }

  for (let p = 0; p < total; p++) {
    if (visited[p]) {
      const idx4 = p * 4;
      data[idx4] = 0;
      data[idx4 + 1] = 0;
      data[idx4 + 2] = 0;
      data[idx4 + 3] = 0;
    }
  }

  // Anti-alias halo smoothing along outer dark outlines
  for (let y = 1; y < sh - 1; y++) {
    for (let x = 1; x < sw - 1; x++) {
      const p = y * sw + x;
      if (visited[p]) continue;
      if (
        !visited[p - 1] &&
        !visited[p + 1] &&
        !visited[p - sw] &&
        !visited[p + sw]
      ) {
        continue;
      }
      const idx4 = p * 4;
      const r = data[idx4];
      const g = data[idx4 + 1];
      const b = data[idx4 + 2];
      const minC = r < g ? (r < b ? r : b) : g < b ? g : b;
      const maxC = r > g ? (r > b ? r : b) : g > b ? g : b;
      const luma = (r + g + b) / 3;

      if (maxC - minC <= 20 && luma > 130) {
        const alpha = Math.max(
          0,
          Math.min(255, Math.round(((215 - luma) / 85) * 255))
        );
        data[idx4] = Math.min(r, 42);
        data[idx4 + 1] = Math.min(g, 38);
        data[idx4 + 2] = Math.min(b, 36);
        data[idx4 + 3] = alpha;
      }
    }
  }

  ctx.putImageData(imgData, 0, 0);
  return canvas.toDataURL('image/png');
}

function loadAndProcessCutouts(): Promise<ProcessedCutouts> {
  if (cachedCutouts) return Promise.resolve(cachedCutouts);
  if (processingPromise) return processingPromise;

  processingPromise = new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      try {
        // Source 640x896: Boy occupies x=46..308, empty gap x=309..337, Girl occupies x=338..593
        const boyUrl = removeCheckerboardAndCrop(img, 34, 18, 288, 858);
        const girlUrl = removeCheckerboardAndCrop(img, 324, 42, 282, 836);
        cachedCutouts = { girlUrl, boyUrl };
        resolve(cachedCutouts);
      } catch (err) {
        reject(err);
      }
    };
    img.onerror = (err) => reject(err);
    img.src = '/assets/aistudio/image_d35d01d2.png';
  });

  return processingPromise;
}

export function useStudentCutouts(): ProcessedCutouts | null {
  const [cutouts, setCutouts] = useState<ProcessedCutouts | null>(cachedCutouts);

  useEffect(() => {
    let active = true;
    if (!cachedCutouts) {
      loadAndProcessCutouts()
        .then((res) => {
          if (active) setCutouts(res);
        })
        .catch(() => {
          // Ignore processing failures silently
        });
    }
    return () => {
      active = false;
    };
  }, []);

  return cutouts;
}

export function HeroStudentBoyCutout({
  cutoutUrl,
  compact = false,
  className = '',
}: {
  cutoutUrl?: string;
  compact?: boolean;
  className?: string;
}) {
  const { language } = useLanguage();
  const isEn = language === 'en';

  return (
    <div
      className={`pointer-events-none select-none relative inline-flex flex-col items-center justify-center animate-student-pop ${
        compact ? 'px-2 pt-3 pb-1' : 'px-5 pt-4 pb-2'
      } ${className}`}
      style={{ animationDelay: '200ms' }}
    >
      {/* Soft Glowing Aura (Aqua Teal + Bright Yellow) */}
      <div
        aria-hidden="true"
        className={`absolute rounded-full bg-gradient-to-tr from-[#00A896]/40 via-[#FFD166]/28 to-[#00A896]/25 blur-2xl animate-float-glow ${
          compact ? 'inset-1' : 'inset-0'
        }`}
      />

      {/* Slowly Rotating Dotted Halo & Orbit Star Ring */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 180"
        fill="none"
        className={`absolute pointer-events-none animate-orbit-slow ${
          compact ? 'w-32 h-32' : 'w-52 h-52 xl:w-56 xl:h-56'
        }`}
      >
        <circle
          cx="90"
          cy="90"
          r="78"
          stroke="#00A896"
          strokeOpacity="0.32"
          strokeWidth="1.5"
          strokeDasharray="6 8"
        />
        <circle
          cx="90"
          cy="12"
          r="4"
          fill="#FFD166"
          fillOpacity="0.9"
        />
        <circle
          cx="18"
          cy="120"
          r="3"
          fill="#00A896"
          fillOpacity="0.85"
        />
      </svg>

      {/* Floating Topi Toga (Top-Left, Gentle Bob) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 64 56"
        fill="none"
        className={`absolute z-20 animate-float-slow drop-shadow-md ${
          compact ? '-top-1 -left-1 w-8 h-7' : '-top-1 left-0 w-11 h-10 xl:w-12 xl:h-11'
        }`}
      >
        <path
          d="M32 10L10 20L32 30L54 20L32 10Z"
          fill="#FFD166"
          stroke="#1B365D"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M19 25V34C19 38 25 41 32 41C39 41 45 38 45 34V25"
          fill="#00A896"
          stroke="#1B365D"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M48 22V38" stroke="#FF6B00" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="48" cy="40" r="2.8" fill="#FF6B00" />
      </svg>

      {/* Slowly Spinning Bright Yellow Star (Top-Right) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 28 28"
        fill="none"
        className={`absolute z-20 animate-orbit-slow ${
          compact ? 'top-1 -right-1 w-4 h-4' : 'top-2 right-1 w-6 h-6'
        }`}
      >
        <path
          d="M14 2L17 11L26 14L17 17L14 26L11 17L2 14L11 11L14 2Z"
          fill="#FFD166"
        />
      </svg>

      {/* Twinkling Aqua Teal Star (Lower-Left) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className={`absolute z-20 animate-twinkle ${
          compact ? 'bottom-6 -left-1 w-3.5 h-3.5' : 'bottom-10 left-0 w-5 h-5'
        }`}
      >
        <path
          d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z"
          fill="#00A896"
        />
      </svg>

      {/* Transparent Male Student with Smooth Floating + Gentle Greeting Tilt */}
      <div className="relative z-10 animate-float-greet-left">
        {cutoutUrl ? (
          <img
            src={cutoutUrl}
            alt={
              isEn
                ? 'Indonesian male high school student holding a book'
                : 'Siswa SMA Indonesia berseragam putih abu-abu membawa buku'
            }
            className={`w-auto object-contain drop-shadow-[0_14px_22px_rgba(8,20,38,0.45)] ${
              compact ? 'h-[130px] sm:h-[145px]' : 'h-[215px] xl:h-[245px]'
            }`}
          />
        ) : (
          <div
            className={
              compact
                ? 'h-[130px] sm:h-[145px] aspect-[288/858]'
                : 'h-[215px] xl:h-[245px] aspect-[288/858]'
            }
          />
        )}
      </div>

      {/* Subtle Soft Ground Shadow */}
      <div
        aria-hidden="true"
        className={`rounded-full bg-[#071324]/50 blur-sm ${
          compact ? 'w-14 h-2 -mt-1' : 'w-24 h-2.5 -mt-1'
        }`}
      />
    </div>
  );
}

export function HeroStudentGirlCutout({
  cutoutUrl,
  compact = false,
  className = '',
}: {
  cutoutUrl?: string;
  compact?: boolean;
  className?: string;
}) {
  const { language } = useLanguage();
  const isEn = language === 'en';

  return (
    <div
      className={`pointer-events-none select-none relative inline-flex flex-col items-center justify-center animate-student-pop ${
        compact ? 'px-2 pt-3 pb-1' : 'px-5 pt-4 pb-2'
      } ${className}`}
      style={{ animationDelay: '300ms' }}
    >
      {/* Soft Glowing Aura (Bright Yellow + Aqua Teal) */}
      <div
        aria-hidden="true"
        className={`absolute rounded-full bg-gradient-to-tr from-[#FFD166]/35 via-[#00A896]/32 to-[#FFD166]/24 blur-2xl animate-float-glow ${
          compact ? 'inset-1' : 'inset-0'
        }`}
        style={{ animationDelay: '-2.2s' }}
      />

      {/* Slowly Counter-Rotating Dotted Halo & Orbit Star Ring */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 180"
        fill="none"
        className={`absolute pointer-events-none animate-orbit-slow-reverse ${
          compact ? 'w-32 h-32' : 'w-52 h-52 xl:w-56 xl:h-56'
        }`}
      >
        <circle
          cx="90"
          cy="90"
          r="78"
          stroke="#FFD166"
          strokeOpacity="0.32"
          strokeWidth="1.5"
          strokeDasharray="6 8"
        />
        <circle
          cx="150"
          cy="34"
          r="4"
          fill="#00A896"
          fillOpacity="0.9"
        />
        <circle
          cx="32"
          cy="148"
          r="3"
          fill="#FFD166"
          fillOpacity="0.85"
        />
      </svg>

      {/* Floating Topi Toga (Top-Right, Gentle Bob) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 64 56"
        fill="none"
        className={`absolute z-20 animate-float-slow-reverse drop-shadow-md ${
          compact ? '-top-1 -right-1 w-8 h-7' : '-top-1 right-0 w-11 h-10 xl:w-12 xl:h-11'
        }`}
      >
        <path
          d="M32 10L10 20L32 30L54 20L32 10Z"
          fill="#FFD166"
          stroke="#1B365D"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M19 25V34C19 38 25 41 32 41C39 41 45 38 45 34V25"
          fill="#FF6B00"
          stroke="#1B365D"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M48 22V38" stroke="#00A896" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="48" cy="40" r="2.8" fill="#00A896" />
      </svg>

      {/* Slowly Spinning Aqua Teal Star (Top-Left) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 28 28"
        fill="none"
        className={`absolute z-20 animate-orbit-slow-reverse ${
          compact ? 'top-1 -left-1 w-4 h-4' : 'top-2 left-1 w-6 h-6'
        }`}
      >
        <path
          d="M14 2L17 11L26 14L17 17L14 26L11 17L2 14L11 11L14 2Z"
          fill="#00A896"
        />
      </svg>

      {/* Floating Mini Book Icon (Lower-Right) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 48 42"
        fill="none"
        className={`absolute z-20 animate-float-bob drop-shadow-md ${
          compact ? 'bottom-6 -right-1 w-7 h-6' : 'bottom-10 right-0 w-10 h-9'
        }`}
      >
        <rect
          x="3"
          y="3"
          width="42"
          height="36"
          rx="10"
          fill="#132D4F"
          stroke="#FFD166"
          strokeOpacity="0.65"
          strokeWidth="1.6"
        />
        <path
          d="M11 14C16 12.5 21 13.5 24 17C27 13.5 32 12.5 37 14V28C32 26.5 27 27.5 24 30C21 27.5 16 26.5 11 28V14Z"
          fill="#FDFBF7"
          stroke="#1B365D"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M24 17V30" stroke="#00A896" strokeWidth="1.5" />
      </svg>

      {/* Transparent Female Student with Smooth Floating + Gentle Greeting Tilt */}
      <div className="relative z-10 animate-float-greet-right">
        {cutoutUrl ? (
          <img
            src={cutoutUrl}
            alt={
              isEn
                ? 'Indonesian female high school student holding a book'
                : 'Siswi SMA Indonesia berseragam putih abu-abu membawa buku'
            }
            className={`w-auto object-contain drop-shadow-[0_14px_22px_rgba(8,20,38,0.45)] ${
              compact ? 'h-[130px] sm:h-[145px]' : 'h-[215px] xl:h-[245px]'
            }`}
          />
        ) : (
          <div
            className={
              compact
                ? 'h-[130px] sm:h-[145px] aspect-[282/836]'
                : 'h-[215px] xl:h-[245px] aspect-[282/836]'
            }
          />
        )}
      </div>

      {/* Subtle Soft Ground Shadow */}
      <div
        aria-hidden="true"
        className={`rounded-full bg-[#071324]/50 blur-sm ${
          compact ? 'w-14 h-2 -mt-1' : 'w-24 h-2.5 -mt-1'
        }`}
      />
    </div>
  );
}

export function HeroStudentsMobileCutoutRow({
  boyUrl,
  girlUrl,
}: {
  boyUrl?: string;
  girlUrl?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="lg:hidden pointer-events-none select-none w-full max-w-xs mx-auto pt-2 pb-1 flex items-end justify-center gap-4 sm:gap-6"
    >
      <HeroStudentBoyCutout cutoutUrl={boyUrl} compact />
      <HeroStudentGirlCutout cutoutUrl={girlUrl} compact />
    </div>
  );
}
