import { useMemo, useState } from 'react';
import { Clock, MapPin, Mic } from 'lucide-react';
import { useEventData } from '../context/EventDataContext';
import { useLanguage } from '../context/LanguageContext';
import { AGENDA_DAYS, PageId } from '../data/eventData';
import {
  EN_AGENDA_DAYS,
  EN_DEFAULT_AGENDA_ITEMS,
  EN_SPEAKERS,
  translateAgendaLocation,
} from '../data/translations';
import { SafeImage } from '../components/SafeImage';
import { ScrollReveal } from '../components/ScrollReveal';
import { SubPageHeader } from '../components/SubPageHeader';
import { WaveDivider } from '../components/WaveDivider';

interface SpeakersAgendaPageProps {
  onNavigate: (page: PageId) => void;
}

const SPEAKER_CARD_ACCENTS = [
  {
    topBorder: 'border-t-4 border-t-[#00A896]',
    bottomBarClass: 'bg-[#00A896]',
    photoBadgeClass: 'bg-[#00A896] text-white',
    dayBadgeId: 'DAY 1 · JUMAT',
    dayBadgeEn: 'DAY 1 · FRIDAY',
    pillClass: 'bg-[#00A896]/14 text-[#0F766E]',
    highlightBoxClass: 'bg-[#F0FDFA] border-[#00A896]/25',
    highlightIconClass: 'bg-[#00A896] text-white',
  },
  {
    topBorder: 'border-t-4 border-t-[#FF6B00]',
    bottomBarClass: 'bg-[#FF6B00]',
    photoBadgeClass: 'bg-[#FF6B00] text-white',
    dayBadgeId: 'DAY 2 · SABTU',
    dayBadgeEn: 'DAY 2 · SATURDAY',
    pillClass: 'bg-[#FF6B00]/12 text-[#C2410C]',
    highlightBoxClass: 'bg-[#FFF7ED] border-[#FF6B00]/25',
    highlightIconClass: 'bg-[#FF6B00] text-white',
  },
  {
    topBorder: 'border-t-4 border-t-[#FFD166]',
    bottomBarClass: 'bg-[#FFD166]',
    photoBadgeClass: 'bg-[#FFD166] text-[#1B365D]',
    dayBadgeId: 'DAY 3 · MINGGU',
    dayBadgeEn: 'DAY 3 · SUNDAY',
    pillClass: 'bg-[#FFD166]/35 text-[#1B365D]',
    highlightBoxClass: 'bg-[#FEFCE8] border-[#FFD166]/55',
    highlightIconClass: 'bg-[#FFD166] text-[#1B365D]',
  },
];

const AGENDA_DAY_SHORT_DATES: Record<
  'day1' | 'day2' | 'day3',
  { id: string; en: string }
> = {
  day1: { id: '26 Feb 2027', en: 'Feb 26, 2027' },
  day2: { id: '27 Feb 2027', en: 'Feb 27, 2027' },
  day3: { id: '28 Feb 2027', en: 'Feb 28, 2027' },
};

type AgendaCategoryMeta = {
  kind: 'talkshow' | 'aptitude' | 'expo' | 'logistics';
  dotClass: string;
  dotRingClass: string;
  cardClass: string;
  clockClass: string;
};

function getAgendaCategoryMeta(title: string): AgendaCategoryMeta {
  const lower = title.toLowerCase();

  if (lower.includes('talkshow')) {
    return {
      kind: 'talkshow',
      dotClass: 'bg-[#FF6B00]',
      dotRingClass: 'ring-[#FF6B00]/25',
      cardClass:
        'bg-[#FFF7ED]/70 border-[#FF6B00]/25 hover:bg-[#FFF7ED] hover:border-[#FF6B00]/45',
      clockClass: 'text-[#C2410C]',
    };
  }

  if (
    lower.includes('minat') ||
    lower.includes('bakat') ||
    lower.includes('aptitude')
  ) {
    return {
      kind: 'aptitude',
      dotClass: 'bg-[#00A896]',
      dotRingClass: 'ring-[#00A896]/25',
      cardClass:
        'bg-[#F0FDFA]/70 border-[#00A896]/20 hover:bg-[#F0FDFA] hover:border-[#00A896]/45',
      clockClass: 'text-[#0F766E]',
    };
  }

  if (
    lower.includes('pameran') ||
    lower.includes('beasiswa') ||
    lower.includes('konsultasi') ||
    lower.includes('pembukaan') ||
    lower.includes('exhibition') ||
    lower.includes('scholarship')
  ) {
    return {
      kind: 'expo',
      dotClass: 'bg-blue-600',
      dotRingClass: 'ring-blue-600/20',
      cardClass:
        'bg-[#FDFBF7] border-[#1B365D]/12 hover:bg-blue-50/45 hover:border-blue-300',
      clockClass: 'text-blue-700',
    };
  }

  return {
    kind: 'logistics',
    dotClass: 'bg-slate-400',
    dotRingClass: 'ring-slate-400/20',
    cardClass:
      'bg-[#FDFBF7] border-[#1B365D]/10 hover:bg-slate-50/90 hover:border-slate-300',
    clockClass: 'text-[#334155]',
  };
}

function renderTextWithItalicQuotes(text: string) {
  const parts = text.split(/("[^"]+"|“[^”]+”)/g);
  return parts.map((part, idx) => {
    if (
      (part.startsWith('"') && part.endsWith('"')) ||
      (part.startsWith('“') && part.endsWith('”'))
    ) {
      const inner = part.slice(1, -1);
      return (
        <span key={idx}>
          &ldquo;<em className="italic">{inner}</em>&rdquo;
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function SpeakersAgendaPage({ onNavigate }: SpeakersAgendaPageProps) {
  const { speakers, agendaItems } = useEventData();
  const { language } = useLanguage();
  const isEn = language === 'en';
  const [activeDay, setActiveDay] = useState<'day1' | 'day2' | 'day3'>('day1');

  const selectedDayMeta =
    AGENDA_DAYS.find((d) => d.id === activeDay) || AGENDA_DAYS[0];
  const translatedDayMeta = isEn ? EN_AGENDA_DAYS[activeDay] : undefined;

  const dayAgendaItems = useMemo(() => {
    return agendaItems.filter((item) => item.dayId === activeDay);
  }, [agendaItems, activeDay]);

  const firstSlotEn =
    isEn && dayAgendaItems[0]
      ? EN_DEFAULT_AGENDA_ITEMS[dayAgendaItems[0].id]
      : undefined;

  const findTalkshowSpeaker = (title: string, dayId: 'day1' | 'day2' | 'day3') => {
    const lower = title.toLowerCase();
    const byName = speakers.find((s) =>
      lower.includes(s.name.split(' ')[0].toLowerCase())
    );
    if (byName) return byName;
    if (dayId === 'day1') return speakers[0];
    if (dayId === 'day2') return speakers[1];
    return speakers[2];
  };

  return (
    <div>
      {/* Header Banner */}
      <SubPageHeader
        eyebrow={isEn ? 'EduTalks · 3 Days' : 'EduTalks · 3 Hari'}
        title={
          isEn ? (
            <>
              Speakers &amp; <span className="text-[#FFD166]">Agenda</span>
            </>
          ) : (
            <>
              Pengisi Acara &amp;{' '}
              <span className="text-[#FFD166]">Agenda</span>
            </>
          )
        }
        description={
          isEn
            ? 'Enjoy educational sessions with education experts, discover your potential through free interest and aptitude tests, and get insights on scholarship opportunities at EDUNATION 2027.'
            : 'Nikmati sesi edukatif bersama pakar pendidikan, temukan potensi diri melalui tes minat dan bakat gratis, serta dapatkan informasi seputar peluang beasiswa di EDUNATION 2027.'
        }
      />

      <WaveDivider topColor="#1B365D" bottomColor="#FFFFFF" variant="layered" />

      {/* Bagian 1: Pembicara Utama - Clean White (#FFFFFF) + Dot Pattern */}
      <section className="relative overflow-hidden bg-white bg-dot-pattern py-12 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -left-16 w-64 h-64 rounded-full bg-[#FFD166]/15 blur-3xl"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-10">
            <p className="text-sm font-bold tracking-wide text-[#00A896]">
              {isEn ? 'Section 01' : 'Bagian 01'}
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1B365D] mt-1">
              {isEn ? (
                <>
                  Keynote <span className="text-[#FF6B00]">Speaker Profiles</span>
                </>
              ) : (
                <>
                  Profil <span className="text-[#FF6B00]">Pembicara Utama</span>
                </>
              )}
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {speakers.map((speaker, idx) => {
              const enSpeaker = isEn ? EN_SPEAKERS[speaker.id] : undefined;
              const accent =
                SPEAKER_CARD_ACCENTS[idx % SPEAKER_CARD_ACCENTS.length];
              const displayDayLabel = enSpeaker
                ? enSpeaker.dayLabel
                : speaker.dayLabel;
              const displayRole = enSpeaker
                ? enSpeaker.roleOrInstitution
                : speaker.roleOrInstitution;
              const displaySession = enSpeaker
                ? enSpeaker.sessionTitle
                : speaker.sessionTitle;
              const displayBio = enSpeaker ? enSpeaker.bio : speaker.bio;

              return (
                <ScrollReveal key={speaker.id} delay={idx * 100} className="h-full">
                  <article
                    className={`h-full group rounded-3xl bg-[#FDFBF7] border border-[#1B365D]/10 ${accent.topBorder} overflow-hidden flex flex-col shadow-[0_14px_34px_-18px_rgba(27,54,93,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-18px_rgba(27,54,93,0.24)]`}
                  >
                    <div className="relative w-full overflow-hidden bg-[#F0FDFA]">
                      {/* Prominent Day Badge in Photo Corner */}
                      <div
                        className={`absolute top-3.5 left-3.5 z-10 inline-flex items-center px-3 py-1.5 rounded-xl text-[11px] font-extrabold tracking-wider shadow-md ${accent.photoBadgeClass}`}
                      >
                        {isEn ? accent.dayBadgeEn : accent.dayBadgeId}
                      </div>

                      {speaker.image ? (
                        <SafeImage
                          src={speaker.image}
                          alt={
                            isEn
                              ? `Profile photo of ${speaker.name}`
                              : `Foto profil ${speaker.name}`
                          }
                          fallbackLabel={speaker.name}
                          className="block w-full h-auto transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="aspect-[4/5] w-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1B365D] via-[#264c7d] to-[#00A896] text-white p-6 text-center">
                          <Mic className="w-12 h-12 text-[#FFD166] mb-3" />
                          <span className="font-display font-bold text-lg">
                            {speaker.name}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold ${accent.pillClass}`}
                        >
                          {displayDayLabel}
                        </span>
                        <h3 className="font-display font-bold text-xl sm:text-2xl text-[#1B365D] mt-3">
                          {speaker.name}
                        </h3>
                        {displayRole && (
                          <p className="text-xs font-semibold text-[#00A896] mt-0.5">
                            {displayRole}
                          </p>
                        )}

                        {/* Soft Highlight Box for Talkshow Session Title */}
                        <div
                          className={`mt-3.5 rounded-2xl border p-3.5 flex items-start gap-3 transition-colors duration-300 ${accent.highlightBoxClass}`}
                        >
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-xs ${accent.highlightIconClass}`}
                          >
                            <Mic className="w-4 h-4" />
                          </div>
                          <p className="font-semibold text-sm text-[#1B365D] leading-snug">
                            {renderTextWithItalicQuotes(displaySession)}
                          </p>
                        </div>

                        <p className="mt-3.5 text-sm text-[#334155] leading-relaxed">
                          {displayBio}
                        </p>
                      </div>
                    </div>

                    {/* Bottom Colored Accent Bar */}
                    <div
                      aria-hidden="true"
                      className={`h-1.5 w-full shrink-0 ${accent.bottomBarClass}`}
                    />
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <WaveDivider topColor="#FFFFFF" bottomColor="#FDFBF7" variant="layered" />

      {/* Bagian 2: Agenda Acara Interaktif - Soft Cream (#FDFBF7) + Dot Pattern */}
      <section className="relative overflow-hidden bg-[#FDFBF7] bg-dot-pattern py-12 sm:py-16">
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-sm font-bold tracking-wide text-[#00A896]">
                {isEn ? 'Section 02' : 'Bagian 02'}
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1B365D] mt-1">
                {isEn ? (
                  <>
                    Complete <span className="text-[#FF6B00]">Event Schedule</span>
                  </>
                ) : (
                  <>
                    Jadwal Lengkap{' '}
                    <span className="text-[#FF6B00]">Agenda Acara</span>
                  </>
                )}
              </h2>
            </div>

            {/* Interactive Day Tabs with Full Date Subtitle */}
            <div
              role="tablist"
              aria-label={isEn ? 'Select Agenda Day' : 'Pilih Hari Agenda'}
              className="grid grid-cols-3 sm:inline-flex p-1.5 rounded-2xl bg-white border border-[#1B365D]/12 shadow-xs gap-1.5 w-full sm:w-auto"
            >
              {AGENDA_DAYS.map((day) => {
                const isActive = day.id === activeDay;
                const enDay = isEn ? EN_AGENDA_DAYS[day.id] : undefined;
                const shortDate = AGENDA_DAY_SHORT_DATES[day.id];
                return (
                  <button
                    key={day.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveDay(day.id)}
                    className={`px-3 sm:px-5 py-2.5 rounded-xl whitespace-nowrap shrink-0 cursor-pointer transition-all duration-300 ease-out min-h-[48px] flex flex-col items-center justify-center text-center ${
                      isActive
                        ? 'bg-[#1B365D] text-white shadow-sm scale-[1.01]'
                        : 'text-[#334155] hover:bg-[#F0FDFA] hover:text-[#1B365D]'
                    }`}
                  >
                    <span
                      className={`font-display font-bold text-xs sm:text-sm leading-tight ${
                        isActive ? 'text-[#FFD166]' : 'text-[#1B365D]'
                      }`}
                    >
                      {enDay ? enDay.label : day.label}
                    </span>
                    <span
                      className={`text-[10px] sm:text-[11px] font-medium mt-0.5 leading-tight ${
                        isActive ? 'text-white/85' : 'text-[#334155]/75'
                      }`}
                    >
                      {isEn ? shortDate.en : shortDate.id}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            className="rounded-3xl bg-white border border-[#1B365D]/12 overflow-hidden shadow-[0_16px_38px_-20px_rgba(27,54,93,0.18)]"
          >
            <div key={activeDay} className="animate-tab-fade">
              <div className="bg-[#1B365D] text-white px-6 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#FFD166]">
                    {translatedDayMeta
                      ? translatedDayMeta.label
                      : selectedDayMeta.label}{' '}
                    ·{' '}
                    {firstSlotEn
                      ? firstSlotEn.dateLabel
                      : isEn
                      ? translatedDayMeta?.dateLabel
                      : dayAgendaItems[0]?.dateLabel || selectedDayMeta.dateLabel}
                  </p>
                  <h3 className="font-display font-bold text-lg sm:text-xl mt-0.5">
                    {renderTextWithItalicQuotes(
                      translatedDayMeta
                        ? translatedDayMeta.theme
                        : selectedDayMeta.theme
                    )}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('pendaftaran')}
                  className="self-start sm:self-center px-4 py-2 rounded-xl bg-[#FFD166] hover:bg-[#ffc642] text-[#1B365D] font-bold text-xs whitespace-nowrap cursor-pointer transition-colors"
                >
                  {isEn ? 'Register to Attend' : 'Daftar Hadir Hari Ini'}
                </button>
              </div>

              {dayAgendaItems.length === 0 ? (
                <div className="p-8 text-center text-sm text-[#334155]">
                  {isEn
                    ? 'No activities are listed for this day yet. The committee will update the schedule soon.'
                    : 'Belum ada kegiatan terdaftar untuk hari ini. Jadwal kegiatan akan segera diperbarui oleh panitia.'}
                </div>
              ) : (
                <div className="p-5 sm:p-8">
                  <div className="relative space-y-4">
                    {/* Vertical Timeline Connector Line */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-[11px] sm:left-[15px] top-4 bottom-4 w-0.5 bg-gradient-to-b from-[#00A896]/45 via-[#FF6B00]/35 to-[#1B365D]/20"
                    />

                    {dayAgendaItems.map((slot) => {
                      const enSlot = isEn
                        ? EN_DEFAULT_AGENDA_ITEMS[slot.id]
                        : undefined;
                      const displayTitle = enSlot ? enSlot.title : slot.title;
                      const displayDesc = enSlot
                        ? enSlot.description
                        : slot.description;
                      const displayLocation = enSlot
                        ? enSlot.location
                        : translateAgendaLocation(slot.location, language);

                      const catMeta = getAgendaCategoryMeta(slot.title);
                      const isTalkshow = catMeta.kind === 'talkshow';
                      const matchedSpeaker = isTalkshow
                        ? findTalkshowSpeaker(slot.title, activeDay)
                        : undefined;

                      return (
                        <div
                          key={slot.id}
                          className="relative pl-8 sm:pl-11"
                        >
                          {/* Timeline Node Marker */}
                          <span
                            aria-hidden="true"
                            className={`absolute left-[4px] sm:left-[8px] top-6 w-4 h-4 rounded-full border-2 border-white ring-4 shadow-xs ${catMeta.dotClass} ${catMeta.dotRingClass}`}
                          />

                          <div
                            className={`rounded-2xl border p-4 sm:p-5 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-16px_rgba(27,54,93,0.18)] ${catMeta.cardClass}`}
                          >
                            <div
                              className={`inline-flex items-center gap-1.5 font-bold text-xs sm:text-sm tabular-nums ${catMeta.clockClass}`}
                            >
                              <Clock className="w-3.5 h-3.5 shrink-0" />
                              <span>{slot.time} WIB</span>
                            </div>

                            <h4 className="font-display font-bold text-base sm:text-lg text-[#1B365D] mt-2 leading-snug">
                              {renderTextWithItalicQuotes(displayTitle)}
                            </h4>

                            <div className="mt-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 text-sm text-[#334155]">
                              {isTalkshow && matchedSpeaker ? (
                                <div className="inline-flex items-center gap-2.5">
                                  {matchedSpeaker.image && (
                                    <img
                                      src={matchedSpeaker.image}
                                      alt={matchedSpeaker.name}
                                      className="w-8 h-8 rounded-full object-cover object-top border-2 border-[#FF6B00]/45 shrink-0 shadow-xs"
                                    />
                                  )}
                                  <div className="flex flex-wrap items-center gap-x-1.5 text-xs sm:text-sm">
                                    <span className="font-bold text-[#1B365D]">
                                      {matchedSpeaker.name}
                                    </span>
                                    <span className="text-[#334155]/85">
                                      · {displayDesc}
                                    </span>
                                  </div>
                                </div>
                              ) : (
                                <span className="text-xs sm:text-sm text-[#334155]">
                                  {displayDesc}
                                </span>
                              )}

                              {displayLocation && (
                                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#00A896] shrink-0">
                                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                                  <span>{displayLocation}</span>
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
