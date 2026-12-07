import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageId } from '../data/eventData';
import { TransparentLogo } from './TransparentLogo';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_LINKS: { id: PageId; labelId: string; labelEn: string }[] = [
  { id: 'beranda', labelId: 'Beranda', labelEn: 'Home' },
  { id: 'agenda', labelId: 'Pengisi Acara & Rundown', labelEn: 'Speakers & Rundown' },
  { id: 'universitas', labelId: 'Daftar Institusi', labelEn: 'Institutions' },
  { id: 'faq', labelId: 'FAQ', labelEn: 'FAQ' },
  { id: 'kontak', labelId: 'Kontak', labelEn: 'Contact' },
];

const MOBILE_NAV_LINKS: { id: PageId; labelId: string; labelEn: string }[] = [
  { id: 'beranda', labelId: 'Beranda & About', labelEn: 'Home & About' },
  {
    id: 'agenda',
    labelId: 'Pengisi Acara & Rundown',
    labelEn: 'Speakers & Rundown',
  },
  { id: 'universitas', labelId: 'Daftar Institusi', labelEn: 'Institution List' },
  { id: 'pendaftaran', labelId: 'Pendaftaran', labelEn: 'Registration' },
  { id: 'faq', labelId: 'FAQ', labelEn: 'FAQ' },
  { id: 'kontak', labelId: 'Hubungi Kami', labelEn: 'Contact Us' },
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { language, setLanguage } = useLanguage();

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FDFBF7]/95 backdrop-blur-md border-b border-[#1B365D]/10">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-2 sm:gap-6">
        {/* Zone 1: Transparent Logo + Brand wordmark (clicks back to Home & About) */}
        <button
          type="button"
          onClick={() => handleSelect('beranda')}
          aria-label={
            language === 'id'
              ? 'EDUNATION 2027 - Kembali ke Beranda & About'
              : 'EDUNATION 2027 - Back to Home & About'
          }
          className="inline-flex items-center gap-2 sm:gap-2.5 font-display font-extrabold text-sm sm:text-xl tracking-tight text-[#1B365D] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B365D] rounded-lg"
        >
          <TransparentLogo
            src="/assets/aistudio/logo_4ab37eae.jpeg"
            alt="Logo EDUNATION 2027"
            className="h-8 sm:h-10 w-auto object-contain shrink-0"
          />
          <span>
            EDUNATION <span className="text-[#FF6B00]">2027</span>
          </span>
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label={language === 'id' ? 'Navigasi Utama' : 'Main Navigation'}
          className="hidden lg:flex items-center gap-4 xl:gap-7"
        >
          {NAV_LINKS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B365D] rounded ${
                  active
                    ? 'text-[#1B365D] font-bold'
                    : 'text-[#334155] hover:text-[#00A896]'
                }`}
              >
                {language === 'id' ? item.labelId : item.labelEn}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-1 h-0.5 rounded-full bg-gradient-to-r from-[#00A896] to-[#FF6B00]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language Toggle (ID | EN) + Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label={
              language === 'id' ? 'Pilihan Bahasa' : 'Language Switcher'
            }
            className="inline-flex items-center rounded-xl bg-white border border-[#1B365D]/15 p-0.5 sm:p-1 shadow-xs"
          >
            <button
              type="button"
              onClick={() => setLanguage('id')}
              aria-pressed={language === 'id'}
              className={`px-1.5 sm:px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-bold cursor-pointer transition-colors ${
                language === 'id'
                  ? 'bg-[#1B365D] text-[#FFD166]'
                  : 'text-[#334155] hover:text-[#1B365D]'
              }`}
            >
              ID
            </button>
            <span
              aria-hidden="true"
              className="px-0.5 text-[11px] font-medium text-[#1B365D]/30 select-none"
            >
              |
            </span>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`px-1.5 sm:px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-bold cursor-pointer transition-colors ${
                language === 'en'
                  ? 'bg-[#1B365D] text-[#FFD166]'
                  : 'text-[#334155] hover:text-[#1B365D]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleSelect('pendaftaran')}
            className={`group relative overflow-hidden inline-flex items-center justify-center gap-1.5 px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-[#FF6B00] to-[#FF8533] hover:from-[#ff7514] hover:to-[#ff944d] text-white font-bold text-[11px] sm:text-sm whitespace-nowrap shrink-0 cursor-pointer shadow-[0_8px_20px_-6px_rgba(255,107,0,0.65)] hover:shadow-[0_12px_26px_-6px_rgba(255,107,0,0.8)] hover:scale-105 active:scale-95 transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B00] ${
              currentPage === 'pendaftaran'
                ? 'ring-2 ring-[#1B365D]/35 ring-offset-2 ring-offset-[#FDFBF7]'
                : ''
            }`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent cta-shimmer"
            />
            <span className="relative z-10">
              {language === 'id' ? 'Daftar Gratis' : 'Register Free'}
            </span>
            <ArrowRight className="relative z-10 w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen
                ? language === 'id'
                  ? 'Tutup menu navigasi'
                  : 'Close navigation menu'
                : language === 'id'
                ? 'Buka menu navigasi'
                : 'Open navigation menu'
            }
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-xl text-[#1B365D] hover:bg-[#1B365D]/8 cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center focus-visible:outline-2 focus-visible:outline-[#1B365D]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label={language === 'id' ? 'Navigasi Mobile' : 'Mobile Navigation'}
          className="lg:hidden bg-[#FDFBF7] border-b border-[#1B365D]/12 px-4 py-4 space-y-1.5"
        >
          {MOBILE_NAV_LINKS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full text-left px-4 py-3 rounded-xl font-medium text-sm transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1B365D] text-[#FFD166]'
                    : 'text-[#1B365D] hover:bg-[#00A896]/10'
                }`}
              >
                {language === 'id' ? item.labelId : item.labelEn}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
