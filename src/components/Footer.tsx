import { useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { EVENT_INFO, PageId } from '../data/eventData';
import { WaveDivider } from './WaveDivider';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onSecretTrigger: () => void;
  topColor?: string;
}

export function Footer({
  onNavigate,
  onSecretTrigger,
  topColor = '#FDFBF7',
}: FooterProps) {
  const { language } = useLanguage();
  const isEn = language === 'en';
  const clickCountRef = useRef(0);
  const resetTimerRef = useRef<number | null>(null);

  const handleCopyrightClick = () => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }

    clickCountRef.current += 1;

    if (clickCountRef.current >= 5) {
      clickCountRef.current = 0;
      resetTimerRef.current = null;
      onSecretTrigger();
      return;
    }

    resetTimerRef.current = window.setTimeout(() => {
      clickCountRef.current = 0;
      resetTimerRef.current = null;
    }, 3000);
  };

  const navItems: { id: PageId; labelId: string; labelEn: string }[] = [
    { id: 'beranda', labelId: 'Beranda & About', labelEn: 'Home & About' },
    {
      id: 'agenda',
      labelId: 'Pengisi Acara & Rundown',
      labelEn: 'Speakers & Rundown',
    },
    {
      id: 'universitas',
      labelId: 'Daftar Institusi',
      labelEn: 'Institution List',
    },
    { id: 'pendaftaran', labelId: 'Pendaftaran', labelEn: 'Registration' },
    { id: 'faq', labelId: 'FAQ', labelEn: 'FAQ' },
    { id: 'kontak', labelId: 'Hubungi Kami', labelEn: 'Contact Us' },
  ];

  return (
    <footer>
      <WaveDivider
        topColor={topColor}
        bottomColor="#1B365D"
        variant="layered"
      />
      <div className="relative overflow-hidden bg-[#1B365D] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#00A896]/15 blur-3xl"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5 space-y-3">
              <div className="font-display font-extrabold text-2xl tracking-tight">
                EDUNATION <span className="text-[#FFD166]">2027</span>
              </div>
              <p className="text-sm font-semibold text-[#00A896]">
                {EVENT_INFO.tagline}
              </p>
              <p className="text-sm text-white/80 leading-relaxed max-w-md">
                {isEn
                  ? 'EDUNATION 2027 is a 3-day Education Expo featuring 30 educational institutions, ranging from State Universities (PTN) and Private Universities (PTS) to Civil Service Colleges in one location.'
                  : 'EDUNATION 2027 merupakan Education Expo selama 3 hari yang menghadirkan 30 institusi pendidikan, mulai dari PTN, PTS, hingga sekolah kedinasan dalam satu lokasi.'}
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="font-display font-bold text-sm text-[#FFD166]">
                {isEn ? 'Page Navigation' : 'Navigasi Halaman'}
              </h3>
              <ul className="space-y-2">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.id)}
                      className="text-sm text-white/80 hover:text-[#FFD166] transition-colors cursor-pointer text-left"
                    >
                      {isEn ? item.labelEn : item.labelId}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h3 className="font-display font-bold text-sm text-[#FFD166]">
                {isEn ? 'Information & Venue' : 'Informasi & Lokasi'}
              </h3>
              <div className="text-sm text-white/80 space-y-1.5 leading-relaxed">
                <p className="font-medium text-white">
                  {isEn ? 'February 26 – 28, 2027' : EVENT_INFO.dateRange} ·{' '}
                  {isEn ? '08:30 – 17:00 WIB' : EVENT_INFO.openHours}
                </p>
                <p>{EVENT_INFO.venueName}</p>
                <p>
                  {isEn
                    ? 'Jalan HR. Rasuna Said Kav. B 12, RT.6/RW.7, Kuningan, South Jakarta'
                    : EVENT_INFO.venueAddress}
                </p>
                <p className="pt-2">
                  WhatsApp:{' '}
                  <a
                    href={EVENT_INFO.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#FFD166] hover:underline font-semibold"
                  >
                    {EVENT_INFO.whatsappDisplay}
                  </a>
                </p>
                <p>
                  Email:{' '}
                  <a
                    href={`mailto:${EVENT_INFO.email}`}
                    className="text-[#00A896] hover:text-[#FFD166] hover:underline font-semibold transition-colors"
                  >
                    {EVENT_INFO.email}
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/65">
            <span className="select-none">
              <span
                onClick={handleCopyrightClick}
                className="select-none touch-manipulation"
              >
                © 2027 EDUNATION 2027
              </span>
              . {isEn ? 'All rights reserved.' : 'Seluruh hak cipta dilindungi.'}
            </span>
            <span>
              {isEn
                ? 'South Jakarta, Indonesia'
                : 'Jakarta Selatan, Indonesia'}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
