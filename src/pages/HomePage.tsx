import {
  ArrowRight,
  Award,
  Building2,
  Calendar,
  Compass,
  ExternalLink,
  GraduationCap,
  Landmark,
  MapPin,
  MessageSquareMore,
  Mic,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  EVENT_HIGHLIGHTS,
  EVENT_INFO,
  KEY_ADVANTAGES,
  PageId,
  UniversityCategory,
} from '../data/eventData';
import { EN_ADVANTAGES, EN_HIGHLIGHTS } from '../data/translations';
import { CountdownTimer } from '../components/CountdownTimer';
import { EducationNewsSection } from '../components/EducationNewsSection';
import { HeroJakartaEducationSvg } from '../components/HeroEducationIllustration';
import {
  HeroStudentBoyCutout,
  HeroStudentGirlCutout,
  HeroStudentsMobileCutoutRow,
  useStudentCutouts,
} from '../components/HeroStudentCharacters';
import { ScrollReveal } from '../components/ScrollReveal';
import { WaveDivider } from '../components/WaveDivider';

interface HomePageProps {
  onNavigate: (page: PageId, universityCategory?: 'Semua' | UniversityCategory) => void;
}

const EXHIBITOR_CATEGORIES: {
  id: UniversityCategory;
  countId: string;
  countEn: string;
  titleId: string;
  titleEn: string;
  examplesId: string;
  examplesEn: string;
  descriptionId: string;
  descriptionEn: string;
  badgeLabelId: string;
  badgeLabelEn: string;
  badgeClass: string;
  iconBgClass: string;
  topAccentClass: string;
  cardBgClass: string;
  icon: typeof GraduationCap;
}[] = [
  {
    id: 'PTN',
    countId: '15 Institusi',
    countEn: '15 Institutions',
    titleId: 'Perguruan Tinggi Negeri',
    titleEn: 'State Universities (PTN)',
    examplesId: 'UI · ITB · UGM · IPB · UNPAD · ITS · Politeknik Negeri',
    examplesEn: 'UI · ITB · UGM · IPB · UNPAD · ITS · State Polytechnics',
    descriptionId:
      'Eksplorasi jalur SNBP, SNBT, seleksi mandiri, dan program vokasi dari universitas serta politeknik negeri unggulan.',
    descriptionEn:
      'Explore SNBP, SNBT, independent admission pathways, and vocational programs from Indonesia’s top state universities and polytechnics.',
    badgeLabelId: 'PTN',
    badgeLabelEn: 'PTN',
    badgeClass: 'bg-[#1B365D]/10 text-[#1B365D] border border-[#1B365D]/20',
    iconBgClass:
      'bg-[#1B365D] text-white shadow-[0_10px_22px_-6px_rgba(27,54,93,0.55)]',
    topAccentClass: 'border-t-4 border-t-[#1B365D]',
    cardBgClass:
      'bg-gradient-to-br from-white via-[#F6F9FF] to-[#EBF2FF] border-[#1B365D]/18 hover:border-[#1B365D]/65 hover:shadow-[0_26px_52px_-16px_rgba(27,54,93,0.28)]',
    icon: GraduationCap,
  },
  {
    id: 'PTS',
    countId: '11 Institusi',
    countEn: '11 Institutions',
    titleId: 'Perguruan Tinggi Swasta',
    titleEn: 'Private Universities (PTS)',
    examplesId: 'BINUS · UPH · Trisakti · Telkom University · Prasmul',
    examplesEn: 'BINUS · UPH · Trisakti · Telkom University · Prasmul',
    descriptionId:
      'Temukan program studi berstandar global, kelas internasional, serta skema beasiswa prestasi di kampus swasta terkemuka.',
    descriptionEn:
      'Discover global-standard study programs, international tracks, and merit scholarship schemes at leading private universities.',
    badgeLabelId: 'PTS',
    badgeLabelEn: 'PTS',
    badgeClass: 'bg-[#FF6B00]/14 text-[#C2410C] border border-[#FF6B00]/35',
    iconBgClass:
      'bg-[#FF6B00] text-white shadow-[0_10px_22px_-6px_rgba(255,107,0,0.6)]',
    topAccentClass: 'border-t-4 border-t-[#FF6B00]',
    cardBgClass:
      'bg-gradient-to-br from-white via-[#FFF9F4] to-[#FFEEE0] border-[#FF6B00]/22 hover:border-[#FF6B00] hover:shadow-[0_26px_52px_-16px_rgba(255,107,0,0.3)]',
    icon: Building2,
  },
  {
    id: 'Kedinasan',
    countId: '4 Institusi',
    countEn: '4 Institutions',
    titleId: 'Sekolah Kedinasan',
    titleEn: 'Civil Service Colleges',
    examplesId: 'PKN STAN · IPDN · Politeknik Statistika STIS · STMKG',
    examplesEn: 'PKN STAN · IPDN · Politeknik Statistika STIS · STMKG',
    descriptionId:
      'Dapatkan informasi akurat seputar syarat seleksi ikatan dinas, tahapan tes, dan prospek penempatan karier.',
    descriptionEn:
      'Get accurate information on civil-service admission requirements, selection stages, and post-graduation career placement.',
    badgeLabelId: 'Kedinasan',
    badgeLabelEn: 'Civil Service',
    badgeClass: 'bg-[#00A896]/15 text-[#0F766E] border border-[#00A896]/35',
    iconBgClass:
      'bg-[#00A896] text-white shadow-[0_10px_22px_-6px_rgba(0,168,150,0.58)]',
    topAccentClass: 'border-t-4 border-t-[#00A896]',
    cardBgClass:
      'bg-gradient-to-br from-white via-[#F3FFFC] to-[#E3FAF6] border-[#00A896]/24 hover:border-[#00A896] hover:shadow-[0_26px_52px_-16px_rgba(0,168,150,0.32)]',
    icon: Landmark,
  },
];

const ADVANTAGE_STYLES = [
  {
    icon: Building2,
    circleClass:
      'bg-[#00A896] text-white shadow-[0_12px_24px_-6px_rgba(0,168,150,0.6)]',
    topAccentClass: 'border-t-4 border-t-[#00A896]',
    cardBgClass:
      'bg-gradient-to-br from-white via-[#F4FFFD] to-[#E4FAF6] border-[#00A896]/25 hover:border-[#00A896] hover:shadow-[0_28px_54px_-16px_rgba(0,168,150,0.34)]',
    pillClass: 'bg-[#00A896]/14 text-[#0F766E] border border-[#00A896]/35',
    glowOrbClass: 'bg-[#00A896]/12',
  },
  {
    icon: MessageSquareMore,
    circleClass:
      'bg-[#FF6B00] text-white shadow-[0_12px_24px_-6px_rgba(255,107,0,0.6)]',
    topAccentClass: 'border-t-4 border-t-[#FF6B00]',
    cardBgClass:
      'bg-gradient-to-br from-white via-[#FFF9F4] to-[#FFEEE0] border-[#FF6B00]/25 hover:border-[#FF6B00] hover:shadow-[0_28px_54px_-16px_rgba(255,107,0,0.3)]',
    pillClass: 'bg-[#FF6B00]/14 text-[#C2410C] border border-[#FF6B00]/35',
    glowOrbClass: 'bg-[#FF6B00]/10',
  },
  {
    icon: Sparkles,
    circleClass:
      'bg-[#FFD166] text-[#1B365D] shadow-[0_12px_24px_-6px_rgba(245,158,11,0.55)]',
    topAccentClass: 'border-t-4 border-t-[#FFD166]',
    cardBgClass:
      'bg-gradient-to-br from-white via-[#FFFDF3] to-[#FFF4D2] border-[#FFD166]/50 hover:border-[#F59E0B] hover:shadow-[0_28px_54px_-16px_rgba(245,158,11,0.34)]',
    pillClass: 'bg-[#FFD166]/35 text-[#92400E] border border-[#FFD166]/75',
    glowOrbClass: 'bg-[#FFD166]/20',
  },
];

const HIGHLIGHT_STYLES = [
  {
    icon: GraduationCap,
    circleClass:
      'bg-[#00A896] text-white shadow-[0_12px_24px_-6px_rgba(0,168,150,0.6)]',
    accentBorderClass: 'border-t-4 border-t-[#00A896]',
    cardBgClass:
      'bg-gradient-to-br from-white via-[#F4FFFD] to-[#E2FAF5] border-[#00A896]/25 hover:border-[#00A896] hover:shadow-[0_28px_54px_-16px_rgba(0,168,150,0.34)]',
    pillClass: 'bg-[#00A896]/14 text-[#0F766E] border border-[#00A896]/35',
    glowOrbClass: 'bg-[#00A896]/12',
  },
  {
    icon: Compass,
    circleClass:
      'bg-[#FF6B00] text-white shadow-[0_12px_24px_-6px_rgba(255,107,0,0.6)]',
    accentBorderClass: 'border-t-4 border-t-[#FF6B00]',
    cardBgClass:
      'bg-gradient-to-br from-white via-[#FFF9F4] to-[#FFEDE0] border-[#FF6B00]/25 hover:border-[#FF6B00] hover:shadow-[0_28px_54px_-16px_rgba(255,107,0,0.3)]',
    pillClass: 'bg-[#FF6B00]/14 text-[#C2410C] border border-[#FF6B00]/35',
    glowOrbClass: 'bg-[#FF6B00]/10',
  },
  {
    icon: Mic,
    circleClass:
      'bg-[#FFD166] text-[#1B365D] shadow-[0_12px_24px_-6px_rgba(245,158,11,0.55)]',
    accentBorderClass: 'border-t-4 border-t-[#FFD166]',
    cardBgClass:
      'bg-gradient-to-br from-white via-[#FFFDF2] to-[#FFF4D2] border-[#FFD166]/50 hover:border-[#F59E0B] hover:shadow-[0_28px_54px_-16px_rgba(245,158,11,0.34)]',
    pillClass: 'bg-[#FFD166]/35 text-[#92400E] border border-[#FFD166]/75',
    glowOrbClass: 'bg-[#FFD166]/20',
  },
  {
    icon: Building2,
    circleClass:
      'bg-[#00A896] text-white shadow-[0_12px_24px_-6px_rgba(0,168,150,0.6)]',
    accentBorderClass: 'border-t-4 border-t-[#00A896]',
    cardBgClass:
      'bg-gradient-to-br from-white via-[#F4FFFD] to-[#E2FAF5] border-[#00A896]/25 hover:border-[#00A896] hover:shadow-[0_28px_54px_-16px_rgba(0,168,150,0.34)]',
    pillClass: 'bg-[#00A896]/14 text-[#0F766E] border border-[#00A896]/35',
    glowOrbClass: 'bg-[#00A896]/12',
  },
  {
    icon: Award,
    circleClass:
      'bg-[#FF6B00] text-white shadow-[0_12px_24px_-6px_rgba(255,107,0,0.6)]',
    accentBorderClass: 'border-t-4 border-t-[#FF6B00]',
    cardBgClass:
      'bg-gradient-to-br from-white via-[#FFF9F4] to-[#FFEDE0] border-[#FF6B00]/25 hover:border-[#FF6B00] hover:shadow-[0_28px_54px_-16px_rgba(255,107,0,0.3)]',
    pillClass: 'bg-[#FF6B00]/14 text-[#C2410C] border border-[#FF6B00]/35',
    glowOrbClass: 'bg-[#FF6B00]/10',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const { language } = useLanguage();
  const isEn = language === 'en';
  const studentCutouts = useStudentCutouts();

  const stats = [
    {
      value: '30+',
      valueClass: 'text-[#FF6B00]',
      label: isEn ? 'Universities & Institutions' : 'Universitas & Institusi',
      sub: isEn
        ? 'PTN, PTS & Civil Service Colleges'
        : 'PTN, PTS & Sekolah Kedinasan',
      subClass: 'text-[#00A896]',
    },
    {
      value: isEn ? '3 Days' : '3 Hari',
      valueClass: 'text-[#00A896]',
      label: isEn ? 'Event Series' : 'Rangkaian Acara',
      sub: isEn ? 'February 26 – 28, 2027' : '26 – 28 Februari 2027',
      subClass: 'text-[#FF6B00]',
    },
    {
      value: isEn ? 'Free' : 'Gratis',
      valueClass: 'text-[#FF6B00]',
      label: isEn
        ? 'Admission & Aptitude Test'
        : 'Tiket & Tes Minat Bakat',
      sub: isEn
        ? 'Open with online registration'
        : 'Terbuka dengan registrasi online',
      subClass: 'text-[#00A896]',
    },
  ];

  return (
    <div>
      {/* Hero Section dengan Latar Belakang Navy Scholar (#1B365D) & Ilustrasi Vektor Pendidikan + Siluet Jakarta */}
      <section className="relative overflow-hidden bg-[#1B365D] text-white">
        <HeroJakartaEducationSvg />

        {/* Konten Hero dengan Karakter Siswa (Kiri) & Siswi (Kanan) Transparan di Desktop + Ringkas di Bawah CTA (Mobile) */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(170px,1fr)_minmax(0,660px)_minmax(170px,1fr)] xl:grid-cols-[minmax(210px,1fr)_minmax(0,680px)_minmax(210px,1fr)] items-start gap-6 xl:gap-8">
            {/* Desktop Left: Karakter Siswa Laki-Laki */}
            <div className="hidden lg:flex items-center justify-center lg:pt-8 xl:pt-10">
              <HeroStudentBoyCutout cutoutUrl={studentCutouts?.boyUrl} />
            </div>

            {/* Center Content */}
            <div className="max-w-3xl mx-auto w-full flex flex-col items-center text-center space-y-6">
              <div className="space-y-3.5">
                <p
                  style={{ animationDelay: '40ms' }}
                  className="text-sm font-semibold text-[#00A896] tracking-wide animate-hero-enter"
                >
                  {isEn
                    ? 'February 26 – 28, 2027 · South Jakarta'
                    : '26 – 28 Februari 2027 · Jakarta Selatan'}
                </p>

                <h1
                  style={{ animationDelay: '130ms' }}
                  className="font-display font-extrabold text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.1] tracking-tight text-white animate-hero-enter"
                >
                  EDUNATION 2027:{' '}
                  <span className="text-[#FFD166]">Let&apos;s Discover</span>
                </h1>

                <p
                  style={{ animationDelay: '210ms' }}
                  className="font-medium text-xl sm:text-2xl text-white/95 animate-hero-enter"
                >
                  {EVENT_INFO.tagline}
                </p>
              </div>

              <div className="flex flex-col items-center space-y-3.5 pt-1">
                <div
                  style={{ animationDelay: '290ms' }}
                  className="flex flex-wrap items-center justify-center gap-2.5 animate-hero-enter"
                >
                  <span className="inline-flex items-center px-3.5 py-1.5 rounded-lg bg-[#FFD166] text-[#1B365D] font-bold text-[11px] tracking-wider shadow-sm">
                    {isEn ? 'FREE ENTRY' : 'GRATIS MASUK'}
                  </span>
                  <span className="inline-flex items-center px-3.5 py-1.5 rounded-lg bg-[#FF6B00] text-white font-bold text-[11px] tracking-wider shadow-sm">
                    {isEn ? '30+ CAMPUSES' : '30+ KAMPUS'}
                  </span>
                </div>

                <div
                  style={{ animationDelay: '370ms' }}
                  className="flex flex-wrap items-center justify-center gap-3.5 animate-hero-enter"
                >
                  <button
                    type="button"
                    onClick={() => onNavigate('pendaftaran')}
                    className="group relative overflow-hidden inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-[#FFD166] hover:bg-[#ffc642] text-[#1B365D] font-bold text-base shadow-[0_14px_30px_-10px_rgba(10,24,42,0.45)] hover:scale-[1.03] hover:-translate-y-0.5 active:scale-[0.99] transition-all duration-300 ease-out cursor-pointer whitespace-nowrap min-h-[50px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD166]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/55 to-transparent cta-shimmer"
                    />
                    <span className="relative z-10">
                      {isEn ? 'Register Free Now' : 'Daftar Gratis Sekarang'}
                    </span>
                    <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('universitas', 'Semua')}
                    className="inline-flex items-center gap-2 px-6 py-4 rounded-2xl bg-white/10 hover:bg-[#00A896]/25 backdrop-blur-md border border-[#00A896]/50 text-white font-medium text-sm sm:text-base shadow-sm hover:-translate-y-0.5 transition-all duration-200 cursor-pointer whitespace-nowrap min-h-[50px]"
                  >
                    {isEn
                      ? 'View 30 Participating Campuses'
                      : 'Lihat 30 Kampus Peserta'}
                  </button>
                </div>
              </div>

              {/* Mobile / Tablet Compact Student Duo below CTA Buttons */}
              <div className="w-full lg:hidden">
                <HeroStudentsMobileCutoutRow
                  boyUrl={studentCutouts?.boyUrl}
                  girlUrl={studentCutouts?.girlUrl}
                />
              </div>

              <div
                style={{ animationDelay: '450ms' }}
                className="w-full flex flex-col items-center space-y-4 pt-2 animate-hero-enter"
              >
                <CountdownTimer />

                {/* Informasi Lokasi Acara tepat di bawah Countdown Timer */}
                <div className="relative w-full max-w-2xl rounded-2xl bg-gradient-to-br from-white/16 via-white/10 to-[#00A896]/18 backdrop-blur-xl border border-[#00A896]/50 ring-1 ring-[#FF6B00]/25 p-5 sm:p-6 shadow-[0_22px_50px_-16px_rgba(7,18,36,0.65),0_0_26px_-8px_rgba(0,168,150,0.35)] overflow-hidden">
                  {/* Top glowing gradient accent line */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#00A896] via-[#FFD166] to-[#FF6B00]"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-[1.28fr_0.92fr] items-center gap-5">
                    {/* Kolom Kiri: Detail Informasi Lokasi (Rata Kiri) */}
                    <div className="flex flex-col items-start text-left space-y-3">
                      <div className="inline-flex items-center gap-2.5">
                        {/* Ikon Pin Lokasi dengan Efek Gelombang Radar Berdenyut Halus */}
                        <span className="relative flex h-9 w-9 shrink-0 items-center justify-center">
                          <span
                            aria-hidden="true"
                            className="absolute inline-flex h-full w-full rounded-full bg-[#FF6B00]/55 animate-ping"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute inline-flex h-11 w-11 rounded-full bg-[#FF6B00]/20 animate-pulse"
                          />
                          <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FF6B00] text-white shadow-[0_6px_16px_-4px_rgba(255,107,0,0.8)]">
                            <MapPin className="w-4 h-4" />
                          </span>
                        </span>
                        <span className="text-xs font-bold tracking-wider uppercase text-[#FFD166]">
                          {isEn ? 'Event Venue' : 'Lokasi Penyelenggaraan'}
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <p className="font-display font-bold text-lg sm:text-xl text-white leading-snug">
                          {EVENT_INFO.venueName}
                        </p>
                        <p className="text-xs sm:text-[13px] text-white/85 leading-relaxed">
                          {isEn
                            ? 'Jalan HR. Rasuna Said Kav. B 12, RT.6/RW.7, Kuningan, Karet Kuningan, Setiabudi, South Jakarta 12940'
                            : EVENT_INFO.venueAddress}
                        </p>
                      </div>

                      {/* Badge/Pil Tanggal & Jam Berwarna Aqua Teal Lembut */}
                      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#00A896]/25 border border-[#00A896]/60 text-[#99F6E4] text-xs font-semibold shadow-xs">
                        <Calendar className="w-3.5 h-3.5 shrink-0 text-[#5EEAD4]" />
                        <span>
                          {isEn ? 'February 26 – 28, 2027' : EVENT_INFO.dateRange} ·{' '}
                          {isEn ? '08:30 – 17:00 WIB' : EVENT_INFO.openHours}
                        </span>
                      </div>

                      {/* Tombol Aksi Sunrise Orange dengan Efek Hover Mengangkat */}
                      <a
                        href={EVENT_INFO.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#FF6B00] hover:bg-[#ff7b1c] text-white font-bold text-xs sm:text-sm shadow-[0_12px_24px_-8px_rgba(255,107,0,0.75)] hover:shadow-[0_16px_30px_-8px_rgba(255,107,0,0.9)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap min-h-[42px]"
                      >
                        <MapPin className="w-4 h-4 shrink-0" />
                        <span>
                          {isEn ? 'Open in Google Maps' : 'Buka di Google Maps'}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 opacity-90" />
                      </a>
                    </div>

                    {/* Kolom Kanan: Mini Preview Peta Lokasi & Ilustrasi 3D Gedung Jakarta */}
                    <div
                      aria-hidden="true"
                      className="relative w-full h-44 sm:h-full min-h-[176px] rounded-xl bg-[#0D213D]/90 border border-[#00A896]/40 shadow-inner overflow-hidden flex items-center justify-center"
                    >
                      <svg
                        viewBox="0 0 240 200"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-full h-full object-cover"
                      >
                        {/* Map Grid & Kuningan Streets */}
                        <rect width="240" height="200" fill="#0D213D" />
                        <path
                          d="M0 40H240M0 90H240M0 140H240M50 0V200M115 0V200M185 0V200"
                          stroke="#1B3B66"
                          strokeWidth="1"
                        />
                        {/* Green Urban Park Patches */}
                        <rect x="16" y="102" width="42" height="32" rx="6" fill="#0F4C5C" fillOpacity="0.65" />
                        <rect x="172" y="24" width="50" height="36" rx="6" fill="#0F4C5C" fillOpacity="0.55" />

                        {/* Main Avenue (Jl. H.R. Rasuna Said) */}
                        <path
                          d="M-10 158L250 56"
                          stroke="#1E467A"
                          strokeWidth="16"
                          strokeLinecap="round"
                        />
                        <path
                          d="M-10 158L250 56"
                          stroke="#00A896"
                          strokeOpacity="0.45"
                          strokeWidth="1.5"
                          strokeDasharray="6 6"
                        />
                        <path
                          d="M36 -10L128 210"
                          stroke="#183A66"
                          strokeWidth="10"
                        />

                        {/* Background Jakarta City Skyline Silhouette */}
                        <rect x="18" y="42" width="18" height="44" rx="2" fill="#17355E" />
                        <rect x="40" y="28" width="22" height="58" rx="2" fill="#1D4172" />
                        <rect x="188" y="84" width="22" height="56" rx="2" fill="#17355E" />
                        <rect x="213" y="68" width="16" height="72" rx="2" fill="#1D4172" />

                        {/* 3D Isometric Swasana Lippo Kuningan Tower */}
                        {/* Tower Shadow */}
                        <ellipse cx="122" cy="146" rx="44" ry="12" fill="#071324" fillOpacity="0.7" />
                        {/* Left Facade */}
                        <path
                          d="M88 86L120 72V140L88 128V86Z"
                          fill="#1B365D"
                          stroke="#00A896"
                          strokeOpacity="0.6"
                          strokeWidth="1.2"
                        />
                        {/* Right Facade */}
                        <path
                          d="M120 72L152 86V128L120 140V72Z"
                          fill="#274E82"
                          stroke="#00A896"
                          strokeOpacity="0.6"
                          strokeWidth="1.2"
                        />
                        {/* Roof Top */}
                        <path
                          d="M88 86L120 72L152 86L120 99L88 86Z"
                          fill="#00A896"
                        />
                        {/* Glowing Tower Windows */}
                        <path
                          d="M96 96L113 89M96 106L113 99M96 116L113 109"
                          stroke="#FFD166"
                          strokeOpacity="0.75"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        <path
                          d="M127 89L144 96M127 99L144 106M127 109L144 116"
                          stroke="#5EEAD4"
                          strokeOpacity="0.8"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />

                        {/* Radar Rings Around Venue */}
                        <circle
                          cx="120"
                          cy="84"
                          r="22"
                          stroke="#FF6B00"
                          strokeOpacity="0.45"
                          strokeWidth="1.5"
                          strokeDasharray="4 4"
                        />
                        <circle cx="120" cy="84" r="10" fill="#FF6B00" fillOpacity="0.3" />

                        {/* 3D Floating Location Pin */}
                        <g className="animate-float-bob">
                          <path
                            d="M120 26C106.7 26 96 36.7 96 50C96 67 120 88 120 88C120 88 144 67 144 50C144 36.7 133.3 26 120 26Z"
                            fill="#FF6B00"
                            stroke="#FDFBF7"
                            strokeWidth="2.2"
                          />
                          <path
                            d="M120 26C133.3 26 144 36.7 144 50C144 67 120 88 120 88V26Z"
                            fill="#EA580C"
                            fillOpacity="0.45"
                          />
                          <circle cx="120" cy="49" r="9" fill="#FDFBF7" />
                          <circle cx="120" cy="49" r="4" fill="#1B365D" />
                        </g>
                      </svg>

                      {/* Mini Map Corner Pill */}
                      <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-[#09182E]/85 backdrop-blur-sm border border-white/15">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-white/95 truncate">
                          <span className="w-2 h-2 rounded-full bg-[#00A896] shrink-0" />
                          <span>
                            {isEn
                              ? 'Kuningan · South Jakarta'
                              : 'Kuningan · Jakarta Selatan'}
                          </span>
                        </span>
                        <span className="text-[10px] font-bold text-[#FFD166] shrink-0">
                          EDUNATION
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Desktop Right: Karakter Siswi Perempuan */}
            <div className="hidden lg:flex items-center justify-center lg:pt-8 xl:pt-10">
              <HeroStudentGirlCutout cutoutUrl={studentCutouts?.girlUrl} />
            </div>
          </div>

          {/* Highlighted Statistics Strip */}
          <div
            style={{ animationDelay: '520ms' }}
            className="mt-12 sm:mt-14 rounded-3xl bg-white text-[#1B365D] p-6 sm:p-8 border border-[#1B365D]/12 shadow-[0_22px_50px_-20px_rgba(10,24,42,0.42)] animate-hero-enter"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 divide-y sm:divide-y-0 sm:divide-x divide-[#1B365D]/12">
              {stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`${
                    idx > 0 ? 'pt-5 sm:pt-0' : ''
                  } px-4 sm:px-6 flex flex-col items-center justify-center text-center`}
                >
                  <div
                    className={`font-display font-extrabold text-3xl sm:text-4xl tabular-nums leading-none ${stat.valueClass}`}
                  >
                    {stat.value}
                  </div>
                  <div className="mt-2.5 font-semibold text-sm sm:text-base text-[#1B365D]">
                    {stat.label}
                  </div>
                  <div className={`mt-1 text-xs font-medium ${stat.subClass}`}>
                    {stat.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom wave transition into Sunrise Orange Marquee Ribbon */}
        <div className="relative z-10">
          <WaveDivider
            topColor="transparent"
            bottomColor="#FF6B00"
            variant="layered"
          />
        </div>
      </section>

      {/* Infinite Smooth Marquee Ribbon between Hero and Tentang EDUNATION 2027 */}
      <div
        aria-label={
          isEn ? 'EDUNATION 2027 Highlights' : 'Sorotan Utama EDUNATION 2027'
        }
        className="relative z-20 bg-[#FF6B00] text-white py-3.5 overflow-hidden border-y border-white/15 shadow-sm"
      >
        <div className="flex w-max items-center animate-marquee hover:[animation-play-state:paused]">
          {[0, 1].map((dupIdx) => {
            const marqueeText = isEn
              ? '★ 30+ EDUCATIONAL INSTITUTIONS ★ 15 PTN • 11 PTS • 4 CIVIL SERVICE ★ FREE ADMISSION ★ INTEREST & APTITUDE TEST ★ EDUCATIONAL TALK SHOWS '
              : '★ 30+ INSTITUSI PENDIDIKAN ★ 15 PTN • 11 PTS • 4 KEDINASAN ★ GRATIS TIKET MASUK ★ TES MINAT & BAKAT ★ TALKSHOW EDUKATIF ';
            return (
              <div
                key={dupIdx}
                aria-hidden={dupIdx === 1}
                className="flex shrink-0 items-center font-display font-bold text-xs sm:text-sm tracking-wider whitespace-nowrap"
              >
                <span className="pr-1">{marqueeText}</span>
                <span className="pr-1">{marqueeText}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tentang Edunation 2027 - Soft Cream (#FDFBF7) + Dot Pattern + Soft Glow */}
      <section className="relative overflow-hidden bg-[#FDFBF7] bg-dot-pattern py-14 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#FFD166]/20 blur-3xl"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <ScrollReveal className="lg:col-span-5 space-y-3" delay={0}>
              <p className="text-sm font-bold tracking-wide text-[#00A896]">
                {isEn
                  ? 'About EDUNATION 2027 (Education for the Next Generation)'
                  : 'Tentang EDUNATION 2027 (Education for the Next Generation)'}
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-4xl text-[#1B365D] leading-tight">
                {isEn ? (
                  <>
                    Bridging Campus Information{' '}
                    <span className="text-[#FF6B00]">Under One Roof</span>
                  </>
                ) : (
                  <>
                    Jembatan Informasi Kampus dalam{' '}
                    <span className="text-[#FF6B00]">Satu Lokasi</span>
                  </>
                )}
              </h2>
            </ScrollReveal>

            <ScrollReveal
              className="lg:col-span-7 space-y-5 text-base sm:text-lg text-[#334155] leading-relaxed text-justify"
              delay={110}
            >
              {isEn ? (
                <>
                  <p className="text-justify">
                    <strong className="text-[#1B365D]">EDUNATION 2027</strong>{' '}
                    is a 3-day Education Expo featuring{' '}
                    <strong className="text-[#1B365D]">
                      30 educational institutions
                    </strong>
                    , ranging from State Universities (PTN) and Private
                    Universities (PTS) to Civil Service Colleges in one
                    location.
                  </p>
                  <p className="text-justify">
                    Visitors gain comprehensive insights into study program
                    options, university admission pathways, scholarship
                    opportunities, free interest and aptitude tests, as well as
                    educational seminars with credible national speakers.
                  </p>
                </>
              ) : (
                <>
                  <p className="text-justify">
                    <strong className="text-[#1B365D]">EDUNATION 2027</strong>{' '}
                    merupakan Education Expo selama 3 hari yang menghadirkan{' '}
                    <strong className="text-[#1B365D]">
                      30 institusi pendidikan
                    </strong>
                    , mulai dari PTN, PTS, hingga sekolah kedinasan dalam satu
                    lokasi.
                  </p>
                  <p className="text-justify">
                    Pengunjung akan mendapatkan informasi komprehensif mengenai
                    pilihan program studi, jalur masuk perguruan tinggi, peluang
                    beasiswa, tes minat dan bakat gratis, serta rangkaian seminar
                    pendidikan bersama narasumber kredibel.
                  </p>
                </>
              )}
            </ScrollReveal>
          </div>
        </div>
      </section>

      <WaveDivider topColor="#FDFBF7" bottomColor="#F0FDFA" variant="gentle" />

      {/* 3 Keunggulan Edunation 2027 - Soft Teal Blue (#F0FDFA) */}
      <section className="relative overflow-hidden bg-[#F0FDFA] py-14 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#00A896]/12 blur-3xl"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-2xl mb-10">
            <p className="text-sm font-bold tracking-wide text-[#FF6B00]">
              {isEn
                ? 'One Place, Endless Opportunities'
                : 'Satu Tempat, Segudang Peluang'}
            </p>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#1B365D] mt-1">
              {isEn ? (
                <>
                  <span className="text-[#00A896]">
                    Explore the World of Education
                  </span>{' '}
                  Up Close!
                </>
              ) : (
                <>
                  <span className="text-[#00A896]">
                    Jelajahi Dunia Pendidikan
                  </span>{' '}
                  Lebih Dekat!
                </>
              )}
            </h3>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {KEY_ADVANTAGES.map((adv, idx) => {
              const translated = isEn ? EN_ADVANTAGES[adv.number] : undefined;
              const style = ADVANTAGE_STYLES[idx % ADVANTAGE_STYLES.length];
              const Icon = style.icon;
              return (
                <ScrollReveal key={adv.number} delay={idx * 100} className="h-full">
                  <article
                    className={`group relative overflow-hidden h-full rounded-3xl border ${style.cardBgClass} ${style.topAccentClass} p-7 sm:p-8 flex flex-col justify-between shadow-[0_14px_34px_-18px_rgba(27,54,93,0.16)] transition-all duration-300 ease-out hover:-translate-y-2`}
                  >
                    {/* Dekorasi Geometris Halus di Sudut Kanan Bawah */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -bottom-10 -right-10 w-36 h-36 rounded-full ${style.glowOrbClass} transition-transform duration-500 group-hover:scale-125`}
                    />

                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-3">
                        <div
                          className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl transition-transform duration-300 ease-out group-hover:scale-110 group-hover:rotate-6 ${style.circleClass}`}
                        >
                          <Icon className="w-6 h-6" />
                        </div>
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full font-display font-extrabold text-xs tracking-wider tabular-nums ${style.pillClass}`}
                        >
                          {adv.number}
                        </span>
                      </div>
                      <h4 className="font-display font-bold text-xl text-[#1B365D] mt-6">
                        {translated ? translated.title : adv.title}
                      </h4>
                      <p className="mt-3 text-sm sm:text-base text-[#334155] leading-relaxed">
                        {translated ? translated.description : adv.description}
                      </p>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <WaveDivider topColor="#F0FDFA" bottomColor="#FFFFFF" variant="layered" />

      {/* Kategori Peserta Pameran - Clean White (#FFFFFF) + Dot Pattern */}
      <section className="relative overflow-hidden bg-white bg-dot-pattern pt-14 pb-14 sm:pt-20 sm:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-72 h-72 rounded-full bg-[#FF6B00]/8 blur-3xl"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-bold tracking-wide text-[#00A896]">
                {isEn
                  ? 'Explore Participating Exhibitors'
                  : 'Eksplorasi Peserta Pameran'}
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1B365D] mt-1">
                {isEn ? (
                  <>
                    Higher Education{' '}
                    <span className="text-[#FF6B00]">Categories</span>
                  </>
                ) : (
                  <>
                    Kategori{' '}
                    <span className="text-[#FF6B00]">Institusi Pendidikan</span>
                  </>
                )}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('universitas', 'Semua')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B365D] hover:text-[#FF6B00] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>
                {isEn ? 'View All 30 Campuses' : 'Lihat Seluruh 30 Kampus'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EXHIBITOR_CATEGORIES.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <ScrollReveal key={cat.id} delay={idx * 100} className="h-full">
                  <button
                    type="button"
                    onClick={() => onNavigate('universitas', cat.id)}
                    className={`group relative overflow-hidden w-full h-full text-left rounded-3xl border ${cat.cardBgClass} ${cat.topAccentClass} p-7 flex flex-col justify-between gap-6 shadow-[0_12px_32px_-18px_rgba(27,54,93,0.15)] transition-all duration-300 ease-out hover:-translate-y-2 cursor-pointer`}
                  >

                    <div className="relative z-10 space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <div
                          className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-6 ${cat.iconBgClass}`}
                        >
                          <Icon className="w-6 h-6" />
                        </div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold ${cat.badgeClass}`}
                          >
                            {isEn ? cat.badgeLabelEn : cat.badgeLabelId}
                          </span>
                          <span className="text-xs font-semibold text-[#334155] tabular-nums">
                            {isEn ? cat.countEn : cat.countId}
                          </span>
                        </div>
                      </div>

                      <div>
                        <h3 className="font-display font-bold text-xl text-[#1B365D]">
                          {isEn ? cat.titleEn : cat.titleId}
                        </h3>
                        <p className="mt-2 text-sm text-[#334155] leading-relaxed">
                          {isEn ? cat.descriptionEn : cat.descriptionId}
                        </p>
                      </div>
                    </div>

                    <div className="relative z-10 pt-4 border-t border-[#1B365D]/10 space-y-3 w-full">
                      <p className="text-xs font-medium text-[#334155]/85">
                        {isEn ? cat.examplesEn : cat.examplesId}
                      </p>
                      <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1B365D] group-hover:text-[#00A896] transition-colors">
                        <span>
                          {isEn
                            ? `Explore ${cat.id} Category`
                            : `Jelajahi Kategori ${cat.id}`}
                        </span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </button>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <WaveDivider topColor="#FFFFFF" bottomColor="#FDFBF7" variant="gentle" />

      {/* Highlight Acara - Soft Cream (#FDFBF7) + Dot Pattern Teal + Colored Icon Circles */}
      <section className="relative overflow-hidden bg-[#FDFBF7] bg-dot-pattern-teal pt-14 pb-16 sm:pt-18 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-12 w-80 h-80 rounded-full bg-[#FFD166]/18 blur-3xl"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-bold tracking-wide text-[#FF6B00]">
                {isEn ? 'Activity Lineup' : 'Rangkaian Aktivitas'}
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1B365D] mt-1">
                {isEn ? (
                  <>
                    Main Event{' '}
                    <span className="text-[#00A896]">Highlights</span>
                  </>
                ) : (
                  <>
                    Highlight <span className="text-[#00A896]">Acara Utama</span>
                  </>
                )}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('agenda')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B365D] hover:text-[#00A896] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>
                {isEn
                  ? 'View Full Schedule & Speakers'
                  : 'Lihat Jadwal & Pembicara Lengkap'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {EVENT_HIGHLIGHTS.map((item, idx) => {
              const translated = isEn ? EN_HIGHLIGHTS[item.title] : undefined;
              const style = HIGHLIGHT_STYLES[idx % HIGHLIGHT_STYLES.length];
              const Icon = style.icon;
              return (
                <ScrollReveal
                  key={item.title}
                  delay={idx * 80}
                  className={idx === 0 ? 'lg:col-span-2 h-full' : 'h-full'}
                >
                  <div
                    className={`group relative overflow-hidden h-full rounded-3xl border ${style.cardBgClass} ${style.accentBorderClass} p-6 sm:p-7 transition-all duration-300 ease-out hover:-translate-y-2 shadow-[0_14px_34px_-18px_rgba(27,54,93,0.16)]`}
                  >
                    {/* Dekorasi Bentuk Geometris Halus di Sudut Kanan Bawah */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -bottom-10 -right-10 w-36 h-36 rounded-full ${style.glowOrbClass} transition-transform duration-500 group-hover:scale-125`}
                    />

                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-3">
                        <div
                          className={`w-13 h-13 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-300 ease-out group-hover:scale-110 group-hover:rotate-6 ${style.circleClass}`}
                        >
                          <Icon className="w-6 h-6" />
                        </div>
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full font-bold text-[11px] tracking-wider tabular-nums ${style.pillClass}`}
                        >
                          {item.label}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-lg sm:text-xl mt-5 text-[#1B365D]">
                        {translated ? translated.title : item.title}
                      </h3>
                      <p
                        className={`mt-2.5 text-sm sm:text-base leading-relaxed text-[#334155] ${
                          idx === 0 ? 'max-w-xl' : ''
                        }`}
                      >
                        {translated ? translated.detail : item.detail}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <WaveDivider topColor="#FDFBF7" bottomColor="#FFFFFF" variant="layered" />

      {/* Berita Pendidikan Terkini - Clean White (#FFFFFF) + Dot Pattern */}
      <EducationNewsSection />

      <WaveDivider topColor="#FFFFFF" bottomColor="#FDFBF7" variant="gentle" />
    </div>
  );
}
