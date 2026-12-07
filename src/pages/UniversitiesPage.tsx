import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Building2,
  GraduationCap,
  Landmark,
  MapPin,
  Search,
  Ticket,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  EVENT_INFO,
  PageId,
  UNIVERSITIES,
  University,
  UniversityCategory,
} from '../data/eventData';
import { ScrollReveal } from '../components/ScrollReveal';
import { SubPageHeader } from '../components/SubPageHeader';
import { WaveDivider } from '../components/WaveDivider';

type FilterOption = 'Semua' | UniversityCategory;

interface UniversitiesPageProps {
  onNavigate: (page: PageId) => void;
  initialCategory?: FilterOption;
}

const CATEGORY_SECTIONS: {
  id: UniversityCategory;
  number: string;
  titleId: string;
  titleEn: string;
  subtitleId: string;
  subtitleEn: string;
  zoneLabelId: string;
  zoneLabelEn: string;
  iconBgClass: string;
  topAccentClass: string;
  hoverBorderClass: string;
  badgeClass: string;
  eyebrowClass: string;
  icon: typeof GraduationCap;
}[] = [
  {
    id: 'PTN',
    number: '01',
    titleId: 'Perguruan Tinggi Negeri (PTN)',
    titleEn: 'State Universities (PTN)',
    subtitleId: '15 Universitas & Politeknik Negeri Unggulan Nasional',
    subtitleEn: '15 Top National State Universities & Polytechnics',
    zoneLabelId: 'Zona A · PTN',
    zoneLabelEn: 'Zone A · PTN',
    iconBgClass: 'bg-[#1B365D] text-white shadow-sm',
    topAccentClass: 'border-t-4 border-t-[#1B365D]',
    hoverBorderClass: 'hover:border-[#1B365D]/40',
    badgeClass: 'bg-[#1B365D]/10 text-[#1B365D] border border-[#1B365D]/20',
    eyebrowClass: 'text-[#1B365D]',
    icon: GraduationCap,
  },
  {
    id: 'PTS',
    number: '02',
    titleId: 'Perguruan Tinggi Swasta (PTS)',
    titleEn: 'Private Universities (PTS)',
    subtitleId: '11 Universitas Swasta Terkemuka',
    subtitleEn: '11 Leading Private Universities',
    zoneLabelId: 'Zona B · PTS',
    zoneLabelEn: 'Zone B · PTS',
    iconBgClass: 'bg-[#FF6B00] text-white shadow-sm',
    topAccentClass: 'border-t-4 border-t-[#FF6B00]',
    hoverBorderClass: 'hover:border-[#FF6B00]/45',
    badgeClass: 'bg-[#FF6B00]/12 text-[#C2410C] border border-[#FF6B00]/30',
    eyebrowClass: 'text-[#FF6B00]',
    icon: Building2,
  },
  {
    id: 'Kedinasan',
    number: '03',
    titleId: 'Sekolah Kedinasan',
    titleEn: 'Civil Service Colleges',
    subtitleId: '4 Perguruan Tinggi Kedinasan Nasional',
    subtitleEn: '4 National Civil Service Colleges',
    zoneLabelId: 'Zona C · Kedinasan',
    zoneLabelEn: 'Zone C · Civil Service',
    iconBgClass: 'bg-[#00A896] text-white shadow-sm',
    topAccentClass: 'border-t-4 border-t-[#00A896]',
    hoverBorderClass: 'hover:border-[#00A896]/50',
    badgeClass: 'bg-[#00A896]/14 text-[#0F766E] border border-[#00A896]/35',
    eyebrowClass: 'text-[#00A896]',
    icon: Landmark,
  },
];

function isUniversityMatch(uni: University, query: string): boolean {
  if (!query) return true;
  return (
    uni.name.toLowerCase().includes(query) ||
    uni.shortName.toLowerCase().includes(query) ||
    uni.city.toLowerCase().includes(query) ||
    uni.boothCode.toLowerCase().includes(query)
  );
}

const FALLBACK_BADGE_COLORS: Record<UniversityCategory, string> = {
  PTN: 'bg-[#1B365D] text-white',
  PTS: 'bg-[#FF6B00] text-white',
  Kedinasan: 'bg-[#00A896] text-white',
};

function processWebpCheckerboardLogo(src: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onerror = () => reject(new Error('Failed to load custom logo'));
    img.onload = () => {
      try {
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        if (!w || !h) {
          resolve(src);
          return;
        }

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(src);
          return;
        }

        ctx.drawImage(img, 0, 0, w, h);
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;

        const total = w * h;
        const visited = new Uint8Array(total);
        const queue = new Int32Array(total);
        let head = 0;
        let tail = 0;

        const isNeutralLight = (pIdx: number) => {
          const i = pIdx * 4;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const maxC = Math.max(r, g, b);
          const minC = Math.min(r, g, b);
          return minC >= 214 && maxC - minC <= 14;
        };

        const enqueue = (x: number, y: number) => {
          if (x < 0 || x >= w || y < 0 || y >= h) return;
          const pIdx = y * w + x;
          if (visited[pIdx]) return;
          if (!isNeutralLight(pIdx)) return;
          visited[pIdx] = 1;
          queue[tail++] = pIdx;
        };

        for (let x = 0; x < w; x++) {
          enqueue(x, 0);
          enqueue(x, h - 1);
        }
        for (let y = 1; y < h - 1; y++) {
          enqueue(0, y);
          enqueue(w - 1, y);
        }

        while (head < tail) {
          const pIdx = queue[head++];
          data[pIdx * 4 + 3] = 0;
          const x = pIdx % w;
          const y = (pIdx - x) / w;
          enqueue(x + 1, y);
          enqueue(x - 1, y);
          enqueue(x, y + 1);
          enqueue(x, y - 1);
        }

        // Remove isolated interior checkerboard light-grey squares while preserving pure white & colored details
        for (let pIdx = 0; pIdx < total; pIdx++) {
          const i = pIdx * 4;
          if (data[i + 3] === 0) continue;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const maxC = Math.max(r, g, b);
          const minC = Math.min(r, g, b);
          if (minC >= 224 && maxC <= 246 && maxC - minC <= 6) {
            data[i + 3] = 0;
          }
        }

        ctx.putImageData(imageData, 0, 0);

        let minX = w;
        let minY = h;
        let maxX = -1;
        let maxY = -1;
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            if (data[(y * w + x) * 4 + 3] > 16) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }

        if (maxX >= minX && maxY >= minY) {
          const pad = 4;
          const cropX = Math.max(0, minX - pad);
          const cropY = Math.max(0, minY - pad);
          const cropW = Math.min(w - cropX, maxX - minX + 1 + pad * 2);
          const cropH = Math.min(h - cropY, maxY - minY + 1 + pad * 2);
          const trimmed = document.createElement('canvas');
          trimmed.width = cropW;
          trimmed.height = cropH;
          const tCtx = trimmed.getContext('2d');
          if (tCtx) {
            tCtx.drawImage(canvas, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);
            resolve(trimmed.toDataURL('image/png'));
            return;
          }
        }

        resolve(canvas.toDataURL('image/png'));
      } catch {
        resolve(src);
      }
    };
    img.src = src;
  });
}

function UniversityLogo({
  uni,
  isEn,
  size = 'md',
}: {
  uni: University;
  isEn: boolean;
  size?: 'md' | 'lg';
}) {
  const [useFallback, setUseFallback] = useState(false);
  const customLogo = uni.logoUrl;
  const needsCheckerboardCleanup = Boolean(
    customLogo && customLogo.toLowerCase().endsWith('.webp')
  );
  const [cleanedCustomSrc, setCleanedCustomSrc] = useState<string | null>(null);

  useEffect(() => {
    setUseFallback(false);
  }, [uni.id]);

  useEffect(() => {
    if (!customLogo || !needsCheckerboardCleanup) {
      setCleanedCustomSrc(null);
      return;
    }
    let cancelled = false;
    processWebpCheckerboardLogo(customLogo)
      .then((res) => {
        if (!cancelled) setCleanedCustomSrc(res);
      })
      .catch(() => {
        if (!cancelled) setCleanedCustomSrc(customLogo);
      });
    return () => {
      cancelled = true;
    };
  }, [customLogo, needsCheckerboardCleanup]);

  const logoUrl = customLogo
    ? needsCheckerboardCleanup
      ? cleanedCustomSrc || customLogo
      : customLogo
    : `https://www.google.com/s2/favicons?domain=${encodeURIComponent(
        uni.domain
      )}&sz=128`;

  const initials =
    uni.shortName.length <= 6
      ? uni.shortName
      : uni.shortName.slice(0, 4).toUpperCase();

  const isLarge = size === 'lg';
  const boxSizeClass = isLarge
    ? 'w-24 h-24 rounded-2xl p-3 text-lg'
    : 'w-12 h-12 rounded-xl p-1.5 text-[10px] transition-transform duration-300 ease-out group-hover:scale-110';

  if (useFallback) {
    return (
      <div
        aria-hidden="true"
        className={`shrink-0 flex items-center justify-center shadow-xs font-display font-extrabold leading-tight text-center ${boxSizeClass} ${
          FALLBACK_BADGE_COLORS[uni.category]
        }`}
      >
        {initials}
      </div>
    );
  }

  return (
    <div
      className={`bg-white border border-[#1B365D]/12 shadow-xs shrink-0 flex items-center justify-center overflow-hidden ${boxSizeClass}`}
    >
      <img
        src={logoUrl}
        alt={isEn ? `${uni.name} logo` : `Logo ${uni.name}`}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setUseFallback(true)}
        onLoad={(e) => {
          if (customLogo) return;
          const img = e.currentTarget;
          if (img.naturalWidth < 24 || img.naturalHeight < 24) {
            setUseFallback(true);
          }
        }}
        className="w-full h-full object-contain"
      />
    </div>
  );
}

export function UniversitiesPage({
  onNavigate,
  initialCategory = 'Semua',
}: UniversitiesPageProps) {
  const { language } = useLanguage();
  const isEn = language === 'en';
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] =
    useState<FilterOption>(initialCategory);
  const [selectedUni, setSelectedUni] = useState<University | null>(null);

  useEffect(() => {
    setActiveCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    if (!selectedUni) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedUni(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedUni]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const counts = useMemo(() => {
    return {
      Semua: UNIVERSITIES.length,
      PTN: UNIVERSITIES.filter((u) => u.category === 'PTN').length,
      PTS: UNIVERSITIES.filter((u) => u.category === 'PTS').length,
      Kedinasan: UNIVERSITIES.filter((u) => u.category === 'Kedinasan').length,
    };
  }, []);

  const visibleSections = useMemo(() => {
    return CATEGORY_SECTIONS.filter(
      (sec) => activeCategory === 'Semua' || sec.id === activeCategory
    )
      .map((sec) => {
        const items = UNIVERSITIES.filter(
          (u) => u.category === sec.id && isUniversityMatch(u, normalizedQuery)
        );
        return {
          ...sec,
          items,
        };
      })
      .filter((sec) => sec.items.length > 0);
  }, [activeCategory, normalizedQuery]);

  const totalDisplayed = useMemo(() => {
    return visibleSections.reduce((sum, sec) => sum + sec.items.length, 0);
  }, [visibleSections]);

  const filterButtons: { id: FilterOption; label: string }[] = [
    {
      id: 'Semua',
      label: isEn ? `All (${counts.Semua})` : `Semua (${counts.Semua})`,
    },
    { id: 'PTN', label: `PTN (${counts.PTN})` },
    { id: 'PTS', label: `PTS (${counts.PTS})` },
    {
      id: 'Kedinasan',
      label: isEn
        ? `Civil Service (${counts.Kedinasan})`
        : `Kedinasan (${counts.Kedinasan})`,
    },
  ];

  const formatCategoryBadge = (cat: UniversityCategory) => {
    if (isEn && cat === 'Kedinasan') return 'Civil Service';
    return cat;
  };

  return (
    <div>
      <SubPageHeader
        eyebrow={
          isEn
            ? '30 Educational Institutions · 15 PTN · 11 PTS · 4 Civil Service'
            : '30 Institusi Pendidikan · 15 PTN · 11 PTS · 4 Kedinasan'
        }
        title={isEn ? 'List of Institutions' : 'Daftar Institusi'}
        description={
          isEn
            ? 'Explore the 30 educational institutions attending EDUNATION 2027 and find each of their booth locations.'
            : 'Jelajahi 30 institusi pendidikan yang hadir di EDUNATION 2027 dan temukan lokasi booth masing-masing.'
        }
      />

      <WaveDivider topColor="#1B365D" bottomColor="#FDFBF7" variant="layered" />

      <section className="relative overflow-hidden bg-[#FDFBF7] bg-dot-pattern py-10 sm:py-14">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Search & Filter Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#00A896] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isEn
                    ? 'Search campus name, abbreviation, or city...'
                    : 'Cari nama kampus, singkatan, atau kota...'
                }
                aria-label={
                  isEn
                    ? 'Search participating universities'
                    : 'Cari universitas peserta'
                }
                className="w-full pl-11 pr-10 py-3 rounded-2xl bg-white border border-[#1B365D]/15 text-sm sm:text-base text-[#1B365D] placeholder:text-[#334155]/55 focus:outline-none focus:border-[#00A896] focus:ring-2 focus:ring-[#00A896]/25 shadow-xs"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={isEn ? 'Clear search' : 'Hapus pencarian'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#334155] hover:text-[#1B365D] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div
              role="tablist"
              aria-label={
                isEn ? 'Filter institution category' : 'Filter kategori institusi'
              }
              className="flex flex-wrap items-center gap-2 self-start lg:self-auto"
            >
              {filterButtons.map((btn) => {
                const active = activeCategory === btn.id;
                return (
                  <button
                    key={btn.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(btn.id)}
                    className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 tabular-nums min-h-[42px] ${
                      active
                        ? 'bg-[#1B365D] text-[#FFD166] font-bold shadow-[0_10px_22px_-10px_rgba(27,54,93,0.55)] -translate-y-0.5'
                        : 'bg-white text-[#334155] font-semibold border border-[#1B365D]/14 hover:border-[#00A896]/60 hover:text-[#00A896] shadow-xs'
                    }`}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search Status Banner */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-sm font-medium text-[#334155]">
            <span className="tabular-nums">
              {normalizedQuery ? (
                isEn ? (
                  <>
                    Showing{' '}
                    <span className="text-[#1B365D] font-bold">
                      {totalDisplayed} campuses
                    </span>{' '}
                    matching &ldquo;{searchQuery.trim()}&rdquo;
                  </>
                ) : (
                  <>
                    Menampilkan{' '}
                    <span className="text-[#1B365D] font-bold">
                      {totalDisplayed} kampus
                    </span>{' '}
                    untuk pencarian &ldquo;{searchQuery.trim()}&rdquo;
                  </>
                )
              ) : isEn ? (
                <>
                  Showing {totalDisplayed} participating institutions across{' '}
                  {visibleSections.length} categories
                </>
              ) : (
                <>
                  Menampilkan {totalDisplayed} institusi peserta dalam{' '}
                  {visibleSections.length} kategori
                </>
              )}
            </span>

            {normalizedQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-semibold text-[#FF6B00] underline hover:text-[#1B365D] cursor-pointer"
              >
                {isEn ? 'Reset Search' : 'Reset Pencarian'}
              </button>
            )}
          </div>

          {/* Category Grids */}
          {visibleSections.length === 0 ? (
            <div className="rounded-3xl bg-white border border-[#1B365D]/12 p-10 sm:p-14 text-center space-y-3 shadow-sm">
              <Search className="w-9 h-9 text-[#00A896] mx-auto" />
              <h2 className="font-display font-bold text-xl text-[#1B365D]">
                {isEn ? 'No Universities Found' : 'Kampus Tidak Ditemukan'}
              </h2>
              <p className="text-sm text-[#334155] max-w-md mx-auto">
                {isEn ? (
                  <>
                    No universities matched the keyword &ldquo;
                    {searchQuery.trim()}&rdquo; in the selected category.
                  </>
                ) : (
                  <>
                    Tidak ada universitas yang cocok dengan kata kunci &ldquo;
                    {searchQuery.trim()}&rdquo; pada kategori yang dipilih.
                  </>
                )}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('Semua');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#1B365D] text-[#FFD166] font-semibold text-sm cursor-pointer hover:bg-[#264c7d] transition-colors"
                >
                  {isEn ? 'Show All Universities' : 'Tampilkan Semua Kampus'}
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-12">
              {visibleSections.map((section) => {
                const Icon = section.icon;
                return (
                  <div
                    key={section.id}
                    className={`rounded-3xl p-6 sm:p-8 space-y-6 border border-[#1B365D]/10 shadow-xs ${
                      section.id === 'PTS' ? 'bg-[#F0FDFA]/85' : 'bg-white/95'
                    }`}
                  >
                    {/* Category Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#1B365D]/10">
                      <div className="flex items-start sm:items-center gap-4">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${section.iconBgClass}`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <p
                            className={`text-xs font-bold tabular-nums ${section.eyebrowClass}`}
                          >
                            {isEn ? 'Category' : 'Kategori'} {section.number} ·{' '}
                            {isEn ? section.subtitleEn : section.subtitleId}
                          </p>
                          <h2 className="font-display font-bold text-xl sm:text-2xl text-[#1B365D] mt-0.5">
                            {isEn ? section.titleEn : section.titleId}
                          </h2>
                        </div>
                      </div>

                      <span
                        className={`self-start sm:self-center px-3.5 py-1.5 rounded-xl text-xs font-bold tabular-nums ${section.badgeClass}`}
                      >
                        {section.items.length}{' '}
                        {isEn ? 'Institutions' : 'Institusi'}
                      </span>
                    </div>

                    {/* Structured Card Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                      {section.items.map((uni, uniIdx) => (
                        <ScrollReveal
                          key={uni.id}
                          delay={(uniIdx % 6) * 55}
                          className="h-full"
                        >
                          <button
                            type="button"
                            onClick={() => setSelectedUni(uni)}
                            className={`group w-full h-full text-left rounded-2xl bg-white border border-[#1B365D]/12 ${section.topAccentClass} ${section.hoverBorderClass} p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-[0_12px_28px_-18px_rgba(27,54,93,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_22px_42px_-18px_rgba(27,54,93,0.24)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A896]`}
                          >
                            <div className="space-y-3 w-full">
                              <div className="flex items-center justify-between gap-2">
                                <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#FDFBF7] border border-[#1B365D]/10 text-[#1B365D] text-xs font-bold">
                                  {uni.shortName}
                                </span>
                                <span className="text-xs font-semibold text-[#00A896] tabular-nums">
                                  Booth {uni.boothCode}
                                </span>
                              </div>

                              <div className="flex items-center gap-3.5">
                                <UniversityLogo uni={uni} isEn={isEn} />
                                <div className="min-w-0 flex-1">
                                  <h3 className="font-display font-bold text-base sm:text-lg text-[#1B365D] leading-snug group-hover:text-[#00A896] transition-colors">
                                    {uni.name}
                                  </h3>
                                  <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#334155]/85">
                                    <MapPin className="w-3 h-3 text-[#FF6B00] shrink-0" />
                                    <span>{uni.city}</span>
                                  </p>
                                </div>
                              </div>
                            </div>

                            <div className="w-full pt-3 border-t border-[#1B365D]/8 flex items-center justify-between gap-2 text-xs text-[#334155]">
                              <span className="inline-flex items-center gap-1.5 font-semibold text-[#1B365D]/80">
                                <MapPin className="w-3.5 h-3.5 text-[#00A896] shrink-0" />
                                <span>
                                  {isEn
                                    ? section.zoneLabelEn
                                    : section.zoneLabelId}
                                </span>
                              </span>
                              <span
                                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold ${section.badgeClass}`}
                              >
                                {formatCategoryBadge(uni.category)}
                              </span>
                            </div>
                          </button>
                        </ScrollReveal>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Bottom CTA */}
          <div className="relative overflow-hidden rounded-3xl bg-[#1B365D] text-white p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-lg">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -bottom-12 w-56 h-56 rounded-full bg-[#00A896]/20 blur-2xl"
            />
            <div className="relative z-10 space-y-1.5">
              <h2 className="font-display font-bold text-xl sm:text-2xl">
                {isEn
                  ? 'Ready to Consult Directly with Your Dream Campus?'
                  : 'Siap Konsultasi Langsung dengan Kampus Impianmu?'}
              </h2>
              <p className="text-sm sm:text-base text-white/80">
                {isEn
                  ? 'Register for free now to get priority entry on event days.'
                  : 'Daftarkan dirimu secara gratis sekarang untuk mendapatkan akses prioritas saat hari acara.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('pendaftaran')}
              className="group relative z-10 overflow-hidden inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 sm:py-4 rounded-2xl bg-gradient-to-r from-[#FF6B00] to-[#FF8533] hover:from-[#ff7514] hover:to-[#ff944d] text-white font-bold text-sm sm:text-base whitespace-nowrap shrink-0 cursor-pointer shadow-[0_14px_30px_-6px_rgba(255,107,0,0.65)] hover:shadow-[0_18px_36px_-6px_rgba(255,107,0,0.82)] hover:scale-105 active:scale-95 transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD166]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent cta-shimmer"
              />
              <span className="relative z-10">
                {isEn ? 'Register Free Now' : 'Daftar Gratis Sekarang'}
              </span>
              <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

      {/* Institution Detail Pop-up Modal */}
      {selectedUni &&
        (() => {
          const sectionMeta =
            CATEGORY_SECTIONS.find((s) => s.id === selectedUni.category) ||
            CATEGORY_SECTIONS[0];
          const zoneLabel = isEn
            ? sectionMeta.zoneLabelEn
            : sectionMeta.zoneLabelId;

          return (
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="institution-modal-title"
              onClick={() => setSelectedUni(null)}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0f223d]/65 backdrop-blur-xs animate-tab-fade"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className={`relative w-full max-w-lg rounded-3xl bg-white border border-[#1B365D]/12 ${sectionMeta.topAccentClass} p-6 sm:p-8 shadow-[0_28px_60px_-18px_rgba(10,24,42,0.45)] space-y-6`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedUni(null)}
                  aria-label={isEn ? 'Close modal' : 'Tutup detail'}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#FDFBF7] hover:bg-[#1B365D]/8 border border-[#1B365D]/12 text-[#334155] hover:text-[#1B365D] flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="flex flex-col sm:flex-row sm:items-center gap-5 pr-8">
                  <UniversityLogo uni={selectedUni} isEn={isEn} size="lg" />
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${sectionMeta.badgeClass}`}
                      >
                        {formatCategoryBadge(selectedUni.category)}
                      </span>
                      <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#FDFBF7] border border-[#1B365D]/10 text-[#1B365D] text-xs font-bold">
                        {selectedUni.shortName}
                      </span>
                    </div>
                    <h2
                      id="institution-modal-title"
                      className="font-display font-extrabold text-xl sm:text-2xl text-[#1B365D] leading-snug"
                    >
                      {selectedUni.name}
                    </h2>
                    <p className="inline-flex items-center gap-1.5 text-sm font-medium text-[#334155]">
                      <MapPin className="w-4 h-4 text-[#FF6B00] shrink-0" />
                      <span>{selectedUni.city}</span>
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F0FDFA] border border-[#00A896]/25 p-4 sm:p-5 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#00A896]">
                      {isEn ? 'Booth Location' : 'Lokasi Zona Booth'}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-white text-[#1B365D] font-bold text-xs tabular-nums border border-[#1B365D]/10">
                      Booth {selectedUni.boothCode}
                    </span>
                  </div>
                  <p className="font-display font-bold text-base text-[#1B365D]">
                    {zoneLabel} · {EVENT_INFO.venueName}
                  </p>
                  <p className="text-xs sm:text-sm text-[#334155]">
                    {isEn
                      ? 'Swasana Lippo Kuningan, South Jakarta · February 26–28, 2027 (09:00–17:00 WIB)'
                      : 'Swasana Lippo Kuningan, Jakarta Selatan · 26–28 Februari 2027 (09.00–17.00 WIB)'}
                  </p>
                </div>

                <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setSelectedUni(null)}
                    className="px-5 py-3 rounded-2xl border border-[#1B365D]/15 text-[#334155] hover:bg-[#FDFBF7] font-semibold text-sm cursor-pointer transition-colors"
                  >
                    {isEn ? 'Close' : 'Tutup'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedUni(null);
                      onNavigate('pendaftaran');
                    }}
                    className="group relative overflow-hidden inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#FF6B00] to-[#FF8533] hover:from-[#ff7514] hover:to-[#ff944d] text-white font-bold text-sm shadow-[0_12px_28px_-6px_rgba(255,107,0,0.58)] hover:shadow-[0_16px_34px_-6px_rgba(255,107,0,0.75)] hover:scale-105 active:scale-95 cursor-pointer transition-all duration-300 ease-out whitespace-nowrap"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent cta-shimmer"
                    />
                    <Ticket className="relative z-10 w-4 h-4 shrink-0" />
                    <span className="relative z-10">
                      {isEn
                        ? 'Register & Visit Booth'
                        : 'Daftar & Kunjungi Booth'}
                    </span>
                    <ArrowRight className="relative z-10 w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          );
        })()}
    </div>
  );
}
