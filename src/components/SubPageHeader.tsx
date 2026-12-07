import { ReactNode } from 'react';

interface SubPageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description: string;
}

export function SubPageHeader({
  eyebrow,
  title,
  description,
}: SubPageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-[#1B365D] text-white pt-12 pb-10 sm:pt-16 sm:pb-12">
      {/* Subtle 10% Dot Grid Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-pattern-header"
      />

      {/* Soft Glowing Orbs (Aqua Teal & Sunrise Orange) in Top-Right Corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-20 w-80 h-80 rounded-full bg-[#00A896]/22 blur-3xl animate-float-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 right-16 sm:right-32 w-60 h-60 rounded-full bg-[#FF6B00]/16 blur-3xl animate-float-slow-reverse"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between md:gap-8">
          {/* Left Content Column with Sequential Fade-in Slide */}
          <div className="min-w-0 flex-1">
            <p
              style={{ animationDelay: '40ms' }}
              className="text-sm font-semibold text-[#00A896] animate-header-text"
            >
              {eyebrow}
            </p>
            <h1
              style={{ animationDelay: '130ms' }}
              className="font-display font-extrabold text-3xl sm:text-5xl mt-2 leading-tight animate-header-text"
            >
              {title}
            </h1>
            <p
              style={{ animationDelay: '220ms' }}
              className="mt-3 text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed animate-header-text"
            >
              {description}
            </p>
          </div>

          {/* Right Floating Education & Event Vector Cluster (Desktop & Tablet Only) */}
          <div
            aria-hidden="true"
            className="hidden md:block relative w-64 lg:w-80 xl:w-[360px] shrink-0 self-stretch pointer-events-none select-none"
          >
            {/* Outer Circular Dashed Orbit */}
            <svg
              viewBox="0 0 220 220"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-52 h-52 lg:w-60 lg:h-60 opacity-45 animate-orbit-slow"
            >
              <circle
                cx="110"
                cy="110"
                r="98"
                stroke="#00A896"
                strokeWidth="1.5"
                strokeDasharray="6 8"
              />
              <circle cx="110" cy="12" r="4" fill="#FFD166" fillOpacity="0.85" />
              <circle cx="208" cy="110" r="3" fill="#FF6B00" fillOpacity="0.85" />
            </svg>

            {/* Inner Circular Orbit (Reverse Spin) */}
            <svg
              viewBox="0 0 160 160"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-36 lg:w-44 lg:h-44 opacity-40 animate-orbit-slow-reverse"
            >
              <circle
                cx="80"
                cy="80"
                r="68"
                stroke="#FFD166"
                strokeWidth="1.4"
                strokeDasharray="4 7"
              />
              <circle cx="20" cy="46" r="3" fill="#00A896" fillOpacity="0.9" />
            </svg>

            {/* Graduation Cap (Topi Toga) */}
            <svg
              viewBox="0 0 96 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute -top-2 right-10 lg:right-14 w-24 lg:w-28 opacity-75 animate-float-slow drop-shadow-[0_6px_14px_rgba(0,168,150,0.2)]"
            >
              <path
                d="M48 14L10 31L48 48L86 31L48 14Z"
                fill="#00A896"
                fillOpacity="0.22"
                stroke="#FFD166"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <path
                d="M25 38V53C25 58.5 35.3 63 48 63C60.7 63 71 58.5 71 53V38"
                stroke="#00A896"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M78 35V55"
                stroke="#FF6B00"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle cx="78" cy="58.5" r="3.2" fill="#FF6B00" fillOpacity="0.9" />
            </svg>

            {/* Open Book (Buku Terbuka) */}
            <svg
              viewBox="0 0 88 72"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ animationDelay: '-1.8s' }}
              className="absolute bottom-0 left-2 lg:left-6 w-20 lg:w-24 opacity-70 animate-float-drift"
            >
              <path
                d="M12 20C24 15.5 36 17.5 44 24C52 17.5 64 15.5 76 20V54C64 49.5 52 51.5 44 58C36 51.5 24 49.5 12 54V20Z"
                fill="#00A896"
                fillOpacity="0.18"
                stroke="#00A896"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M44 24V58"
                stroke="#FFD166"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M20 31C27 29 34 30 38 33M20 40C27 38 34 39 38 42M68 31C61 29 54 30 50 33M68 40C61 38 54 39 50 42"
                stroke="#FFD166"
                strokeOpacity="0.7"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>

            {/* Event Calendar (Jadwal Kalender) */}
            <svg
              viewBox="0 0 76 76"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ animationDelay: '-0.9s' }}
              className="absolute bottom-1 right-2 lg:right-4 w-16 lg:w-20 opacity-75 animate-float-bob"
            >
              <rect
                x="12"
                y="18"
                width="52"
                height="46"
                rx="10"
                fill="#FF6B00"
                fillOpacity="0.14"
                stroke="#FF6B00"
                strokeOpacity="0.85"
                strokeWidth="2.2"
              />
              <path
                d="M12 31H64"
                stroke="#FF6B00"
                strokeOpacity="0.75"
                strokeWidth="2"
              />
              <path
                d="M26 12V22M50 12V22"
                stroke="#FFD166"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <rect x="22" y="38" width="8" height="7" rx="2" fill="#00A896" fillOpacity="0.8" />
              <rect x="34" y="38" width="8" height="7" rx="2" fill="#FFD166" fillOpacity="0.85" />
              <rect x="46" y="38" width="8" height="7" rx="2" fill="#00A896" fillOpacity="0.55" />
              <rect x="22" y="49" width="8" height="7" rx="2" fill="#FFD166" fillOpacity="0.65" />
              <rect x="34" y="49" width="8" height="7" rx="2" fill="#FF6B00" fillOpacity="0.8" />
            </svg>

            {/* Sparkle Stars (Bintang Kilau) */}
            <svg
              viewBox="0 0 28 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute top-2 left-8 lg:left-14 w-6 h-6 animate-twinkle"
            >
              <path
                d="M14 2L16.8 11.2L26 14L16.8 16.8L14 26L11.2 16.8L2 14L11.2 11.2L14 2Z"
                fill="#FFD166"
                fillOpacity="0.82"
              />
            </svg>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ animationDelay: '-1.6s' }}
              className="absolute top-14 right-0 w-4 h-4 animate-twinkle"
            >
              <path
                d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
                fill="#FF6B00"
                fillOpacity="0.8"
              />
            </svg>
            <svg
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ animationDelay: '-2.7s' }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 animate-twinkle"
            >
              <path
                d="M10 1.5L12 8L18.5 10L12 12L10 18.5L8 12L1.5 10L8 8L10 1.5Z"
                fill="#00A896"
                fillOpacity="0.78"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
