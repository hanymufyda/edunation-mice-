import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { EVENT_INFO } from '../data/eventData';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isLive: boolean;
}

function calculateTimeLeft(): TimeLeft {
  const target = new Date(EVENT_INFO.targetDateIso).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isLive: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isLive: false };
}

function padTwo(val: number): string {
  return String(val).padStart(2, '0');
}

export function CountdownTimer() {
  const { language } = useLanguage();
  const isEn = language === 'en';
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  if (timeLeft.isLive) {
    return (
      <div className="rounded-2xl bg-[#1B365D] border border-[#FFD166]/40 text-white px-6 py-4 inline-flex items-center gap-3 shadow-md">
        <span className="font-display font-extrabold text-base sm:text-lg text-[#FFD166]">
          {isEn
            ? 'EDUNATION 2027 Is Now Live!'
            : 'EDUNATION 2027 Sedang Berlangsung!'}
        </span>
      </div>
    );
  }

  const blocks = [
    {
      label: isEn ? 'Days' : 'Hari',
      value: String(timeLeft.days),
      accentBorder: 'border-t-[3px] border-t-[#FF6B00]',
      labelColor: 'text-[#FF6B00]',
    },
    {
      label: isEn ? 'Hours' : 'Jam',
      value: padTwo(timeLeft.hours),
      accentBorder: 'border-t-[3px] border-t-[#00A896]',
      labelColor: 'text-[#00A896]',
    },
    {
      label: isEn ? 'Minutes' : 'Menit',
      value: padTwo(timeLeft.minutes),
      accentBorder: 'border-t-[3px] border-t-[#FFD166]',
      labelColor: 'text-[#00A896]',
    },
    {
      label: isEn ? 'Seconds' : 'Detik',
      value: padTwo(timeLeft.seconds),
      accentBorder: 'border-t-[3px] border-t-[#1B365D]',
      labelColor: 'text-[#FF6B00]',
    },
  ];

  return (
    <div className="w-full max-w-lg">
      <div className="rounded-3xl bg-white/95 backdrop-blur-md border border-white/40 p-4 sm:p-5 shadow-[0_18px_40px_-16px_rgba(10,24,42,0.38)]">
        <div className="flex items-center justify-between gap-3 mb-3">
          <p className="text-xs font-semibold text-[#00A896] tracking-wide">
            {isEn
              ? 'Opening Countdown · Feb 26, 2027, 08:30 WIB'
              : 'Hitung Mundur Pembukaan · 26 Feb 2027, 08.30 WIB'}
          </p>
        </div>
        <div className="grid grid-cols-4 gap-2.5 sm:gap-3.5">
          {blocks.map((block) => (
            <div
              key={block.label}
              className={`rounded-2xl bg-[#FDFBF7] border border-[#1B365D]/10 ${block.accentBorder} px-2.5 py-3 sm:py-3.5 text-center shadow-xs transition-transform duration-200 hover:-translate-y-0.5`}
            >
              <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#1B365D] tabular-nums leading-none">
                {block.value}
              </div>
              <div className={`mt-1.5 text-xs font-semibold ${block.labelColor}`}>
                {block.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
