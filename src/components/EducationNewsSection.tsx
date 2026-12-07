import { useEffect, useState } from 'react';
import { Newspaper } from 'lucide-react';
import { useEventData } from '../context/EventDataContext';
import { useLanguage } from '../context/LanguageContext';
import { ScrollReveal } from './ScrollReveal';

const CARD_STYLES = [
  {
    topAccent: 'border-t-4 border-t-[#00A896]',
    cardBgClass:
      'bg-gradient-to-br from-white via-[#F4FFFD] to-[#E3FAF6] border-[#00A896]/25 hover:border-[#00A896] hover:shadow-[0_28px_54px_-16px_rgba(0,168,150,0.34)]',
    iconBadgeClass:
      'bg-[#00A896] text-white shadow-[0_8px_18px_-4px_rgba(0,168,150,0.6)]',
    badgeClass: 'bg-[#00A896]/14 text-[#0F766E] border border-[#00A896]/35',
    sourceClass: 'text-[#0F766E]',
    glowOrbClass: 'bg-[#00A896]/12',
  },
  {
    topAccent: 'border-t-4 border-t-[#FF6B00]',
    cardBgClass:
      'bg-gradient-to-br from-white via-[#FFF9F4] to-[#FFEDE0] border-[#FF6B00]/25 hover:border-[#FF6B00] hover:shadow-[0_28px_54px_-16px_rgba(255,107,0,0.3)]',
    iconBadgeClass:
      'bg-[#FF6B00] text-white shadow-[0_8px_18px_-4px_rgba(255,107,0,0.6)]',
    badgeClass: 'bg-[#FF6B00]/14 text-[#C2410C] border border-[#FF6B00]/35',
    sourceClass: 'text-[#C2410C]',
    glowOrbClass: 'bg-[#FF6B00]/10',
  },
  {
    topAccent: 'border-t-4 border-t-[#FFD166]',
    cardBgClass:
      'bg-gradient-to-br from-white via-[#FFFDF2] to-[#FFF4D2] border-[#FFD166]/50 hover:border-[#F59E0B] hover:shadow-[0_28px_54px_-16px_rgba(245,158,11,0.34)]',
    iconBadgeClass:
      'bg-[#FFD166] text-[#1B365D] shadow-[0_8px_18px_-4px_rgba(245,158,11,0.55)]',
    badgeClass: 'bg-[#FFD166]/35 text-[#92400E] border border-[#FFD166]/75',
    sourceClass: 'text-[#1B365D]',
    glowOrbClass: 'bg-[#FFD166]/22',
  },
] as const;

function NewsCardThumbnail({
  src,
  fallbackSrc,
  alt,
}: {
  src: string;
  fallbackSrc: string;
  alt: string;
}) {
  const [currentSrc, setCurrentSrc] = useState(src || fallbackSrc);

  useEffect(() => {
    setCurrentSrc(src || fallbackSrc);
  }, [src, fallbackSrc]);

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => {
        if (currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        }
      }}
      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
    />
  );
}

export function EducationNewsSection() {
  const { curatedNews } = useEventData();
  const { language } = useLanguage();
  const isEn = language === 'en';

  return (
    <section className="relative overflow-hidden bg-white bg-dot-pattern pt-14 pb-16 sm:pt-20 sm:pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#00A896]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 w-72 h-72 rounded-full bg-[#FFD166]/14 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-bold tracking-wide text-[#00A896]">
              {isEn
                ? 'Major Tips, Scholarships & Campus Guides'
                : 'Tips Jurusan, Info Beasiswa & Panduan Kampus'}
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1B365D] mt-1">
              {isEn ? (
                <>
                  Latest{' '}
                  <span className="text-[#FF6B00]">Education News</span>
                </>
              ) : (
                <>
                  Berita{' '}
                  <span className="text-[#FF6B00]">Pendidikan Terkini</span>
                </>
              )}
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#334155]/85 max-w-md">
            {isEn
              ? 'Curated guides from official Indonesian education portals to help you choose your major, campus, and scholarships.'
              : 'Artikel pilihan dari portal pendidikan resmi Indonesia untuk membantu persiapan memilih jurusan, kampus, dan beasiswa.'}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {curatedNews.slice(0, 3).map((item, idx) => {
            const style = CARD_STYLES[idx % CARD_STYLES.length];
            const displayCategory = isEn
              ? item.categoryEn || item.category
              : item.category;
            const displayTitle = isEn
              ? item.titleEn || item.title
              : item.title;
            const displaySummary = isEn
              ? item.summaryEn || item.summary
              : item.summary;

            return (
              <ScrollReveal key={item.id} delay={idx * 90} className="h-full">
                <article
                  className={`group relative h-full rounded-3xl border ${style.cardBgClass} ${style.topAccent} overflow-hidden flex flex-col justify-between shadow-[0_14px_34px_-18px_rgba(27,54,93,0.16)] transition-all duration-300 ease-out hover:-translate-y-2`}
                >
                  {/* Dekorasi Bentuk Geometris Halus di Sudut Kanan Bawah */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -bottom-10 -right-10 w-32 h-32 rounded-full ${style.glowOrbClass} transition-transform duration-500 group-hover:scale-125`}
                  />

                  <div className="relative z-10">
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#1B365D]/8 relative">
                      <NewsCardThumbnail
                        src={item.thumbnail}
                        fallbackSrc={item.fallbackImage}
                        alt={displayTitle}
                      />
                    </div>

                    <div className="p-6 pb-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span
                          className={`inline-flex items-center gap-2 font-bold ${style.sourceClass}`}
                        >
                          <span
                            className={`inline-flex items-center justify-center w-8 h-8 rounded-xl shrink-0 transition-transform duration-300 ease-out group-hover:scale-110 group-hover:rotate-6 ${style.iconBadgeClass}`}
                          >
                            <Newspaper className="w-4 h-4" />
                          </span>
                          <span>{item.sourceName}</span>
                        </span>
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold ${style.badgeClass}`}
                        >
                          {displayCategory}
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-lg text-[#1B365D] leading-snug group-hover:text-[#00A896] transition-colors">
                        {displayTitle}
                      </h3>

                      <p className="text-sm text-[#334155] leading-relaxed line-clamp-3">
                        {displaySummary}
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 px-6 pb-6 pt-2">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 w-full px-4 py-2.5 rounded-xl bg-[#1B365D] hover:bg-[#00A896] text-white font-bold text-xs sm:text-sm transition-colors shadow-xs"
                    >
                      <span>
                        {isEn ? 'Read More ↗' : 'Baca Selengkapnya ↗'}
                      </span>
                    </a>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
