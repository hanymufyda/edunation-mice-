import { useMemo, useState } from 'react';
import {
  Backpack,
  Car,
  ChevronDown,
  ClipboardCheck,
  Clock,
  Compass,
  FileText,
  MapPin,
  MessageCircle,
  PhoneCall,
  Search,
  Ticket,
  Users,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { FAQ_ITEMS, PageId } from '../data/eventData';
import { EN_FAQ_ITEMS } from '../data/translations';
import { ScrollReveal } from '../components/ScrollReveal';
import { SubPageHeader } from '../components/SubPageHeader';
import { WaveDivider } from '../components/WaveDivider';

interface FaqPageProps {
  onNavigate: (page: PageId) => void;
}

type FaqCategory = 'all' | 'tickets' | 'schedule' | 'activities';

const FAQ_CATEGORIES: {
  id: FaqCategory;
  labelId: string;
  labelEn: string;
  ids?: string[];
}[] = [
  { id: 'all', labelId: 'Semua', labelEn: 'All' },
  {
    id: 'tickets',
    labelId: 'Tiket & Pendaftaran',
    labelEn: 'Tickets & Registration',
    ids: ['faq-1', 'faq-4', 'faq-5', 'faq-6'],
  },
  {
    id: 'schedule',
    labelId: 'Jadwal & Lokasi',
    labelEn: 'Schedule & Venue',
    ids: ['faq-2', 'faq-3', 'faq-7'],
  },
  {
    id: 'activities',
    labelId: 'Kegiatan & Info',
    labelEn: 'Activities & Info',
    ids: ['faq-8', 'faq-9', 'faq-10'],
  },
];

const FAQ_CARD_ACCENTS = [
  {
    badgeClass: 'bg-[#00A896] text-white',
    hoverBorderClass: 'hover:border-[#00A896]/45',
  },
  {
    badgeClass: 'bg-[#FF6B00] text-white',
    hoverBorderClass: 'hover:border-[#FF6B00]/45',
  },
  {
    badgeClass: 'bg-[#1B365D] text-white',
    hoverBorderClass: 'hover:border-[#1B365D]/35',
  },
];

const FAQ_TOPIC_ICONS: Record<string, typeof Ticket> = {
  'faq-1': Ticket,
  'faq-2': MapPin,
  'faq-3': Clock,
  'faq-4': Users,
  'faq-5': ClipboardCheck,
  'faq-6': FileText,
  'faq-7': Car,
  'faq-8': Backpack,
  'faq-9': Compass,
  'faq-10': PhoneCall,
};

export function FaqPage({ onNavigate }: FaqPageProps) {
  const { language } = useLanguage();
  const isEn = language === 'en';
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<FaqCategory>('all');

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const indexedFaqs = useMemo(() => {
    return FAQ_ITEMS.map((item, idx) => ({
      item,
      numberLabel: String(idx + 1).padStart(2, '0'),
      accent: FAQ_CARD_ACCENTS[idx % FAQ_CARD_ACCENTS.length],
      Icon: FAQ_TOPIC_ICONS[item.id] || Ticket,
    }));
  }, []);

  const filteredFaqs = useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase();
    const categoryDef = FAQ_CATEGORIES.find((c) => c.id === activeCategory);

    return indexedFaqs.filter(({ item }) => {
      if (categoryDef?.ids && !categoryDef.ids.includes(item.id)) {
        return false;
      }
      if (!normalized) return true;
      const enFaq = EN_FAQ_ITEMS[item.id];
      const searchable = [
        item.question,
        item.answer,
        enFaq?.question || '',
        enFaq?.answer || '',
      ]
        .join(' ')
        .toLowerCase();
      return searchable.includes(normalized);
    });
  }, [indexedFaqs, searchQuery, activeCategory]);

  return (
    <div>
      <SubPageHeader
        eyebrow={
          isEn
            ? 'Visitor Information Center · FAQ'
            : 'Pusat Informasi Pengunjung · FAQ'
        }
        title={
          isEn ? (
            <>
              Frequently Asked{' '}
              <span className="text-[#FFD166]">Questions</span>
            </>
          ) : (
            <>
              Pertanyaan yang{' '}
              <span className="text-[#FFD166]">Sering Diajukan</span>
            </>
          )
        }
        description={
          isEn
            ? 'Curious about EDUNATION 2027? Find answers to your questions and essential information before you visit!'
            : 'Penasaran dengan EDUNATION 2027? Temukan jawaban atas pertanyaanmu dan berbagai informasi penting sebelum berkunjung!'
        }
      />

      <WaveDivider topColor="#1B365D" bottomColor="#FDFBF7" variant="layered" />

      <section className="relative overflow-hidden bg-[#FDFBF7] bg-dot-pattern-teal py-10 sm:py-14">
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Instant Search Bar & Category Filter Pills */}
          <div className="rounded-3xl bg-white border border-[#1B365D]/12 p-5 sm:p-6 shadow-[0_14px_34px_-18px_rgba(27,54,93,0.16)] space-y-4">
            <div className="relative">
              <Search className="w-4 h-4 text-[#00A896] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isEn
                    ? 'Search questions, e.g.: ticket, parking, schedule...'
                    : 'Cari pertanyaan, misal: tiket, parkir, jadwal...'
                }
                aria-label={
                  isEn ? 'Search FAQ questions' : 'Cari pertanyaan FAQ'
                }
                className="w-full pl-11 pr-10 py-3 rounded-2xl border border-[#1B365D]/15 bg-[#FDFBF7] text-sm sm:text-base text-[#1B365D] placeholder:text-[#334155]/60 focus:outline-none focus:border-[#00A896] focus:ring-2 focus:ring-[#00A896]/20 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={isEn ? 'Clear search' : 'Hapus pencarian'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[#334155]/70 hover:text-[#1B365D] hover:bg-[#1B365D]/5 cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div
              role="group"
              aria-label={
                isEn ? 'Filter FAQ categories' : 'Filter kategori FAQ'
              }
              className="flex flex-wrap items-center gap-2"
            >
              {FAQ_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                const count = cat.ids ? cat.ids.length : FAQ_ITEMS.length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer transition-all duration-200 min-h-[38px] ${
                      isActive
                        ? 'bg-[#1B365D] text-[#FFD166] shadow-sm'
                        : 'bg-[#FDFBF7] text-[#334155] border border-[#1B365D]/12 hover:border-[#00A896]/50 hover:text-[#00A896]'
                    }`}
                  >
                    <span>{isEn ? cat.labelEn : cat.labelId}</span>
                    <span
                      className={`text-[11px] tabular-nums ${
                        isActive ? 'text-white/80' : 'text-[#334155]/65'
                      }`}
                    >
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* FAQ Accordion Cards */}
          {filteredFaqs.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#1B365D]/12 p-8 text-center shadow-[0_12px_30px_-18px_rgba(27,54,93,0.16)] space-y-3">
              <p className="font-display font-bold text-lg text-[#1B365D]">
                {isEn
                  ? 'No matching questions found'
                  : 'Pertanyaan tidak ditemukan'}
              </p>
              <p className="text-sm text-[#334155]">
                {isEn
                  ? 'Try another keyword or reset the category filter.'
                  : 'Coba gunakan kata kunci lain atau tampilkan semua kategori.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                }}
                className="inline-flex items-center px-4 py-2 rounded-xl bg-[#00A896] hover:bg-[#008e7e] text-white font-semibold text-xs cursor-pointer transition-colors"
              >
                {isEn ? 'Reset Filter' : 'Tampilkan Semua'}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFaqs.map(({ item, numberLabel, accent, Icon }, idx) => {
                const isOpen = openId === item.id;
                const enFaq = isEn ? EN_FAQ_ITEMS[item.id] : undefined;
                return (
                  <ScrollReveal key={item.id} delay={idx * 40}>
                    <div
                      className={`rounded-2xl border transition-all duration-300 ease-out hover:-translate-y-1 ${
                        isOpen
                          ? 'bg-[#F0FDFA]/55 border-[#00A896] ring-2 ring-[#00A896]/15 shadow-[0_18px_38px_-18px_rgba(0,168,150,0.28)]'
                          : `bg-white border-[#1B365D]/12 ${accent.hoverBorderClass} shadow-[0_12px_28px_-18px_rgba(27,54,93,0.16)] hover:shadow-[0_18px_36px_-18px_rgba(27,54,93,0.22)]`
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleItem(item.id)}
                        className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer min-h-[56px]"
                      >
                        <span className="flex items-center gap-3.5 font-semibold text-base sm:text-lg text-[#1B365D] leading-snug">
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-display font-extrabold text-xs sm:text-sm tabular-nums shrink-0 shadow-xs ${accent.badgeClass}`}
                          >
                            <Icon className="w-3.5 h-3.5 shrink-0" />
                            <span>{numberLabel}</span>
                          </span>
                          <span>{enFaq ? enFaq.question : item.question}</span>
                        </span>
                        <span
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300 ${
                            isOpen
                              ? 'bg-[#00A896] text-white'
                              : 'bg-[#1B365D]/6 text-[#00A896]'
                          }`}
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-300 ease-out ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </span>
                      </button>

                      <div
                        aria-hidden={!isOpen}
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                          isOpen
                            ? 'grid-rows-[1fr] opacity-100'
                            : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="px-6 pb-5 pt-3 text-sm sm:text-base text-[#334155] leading-relaxed border-t border-[#00A896]/20 bg-white/75 rounded-b-2xl">
                            {enFaq ? enFaq.answer : item.answer}
                          </div>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          )}

          <ScrollReveal delay={100}>
            <div className="rounded-3xl bg-[#F0FDFA] border border-[#00A896]/25 p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xs">
              <div className="space-y-1">
                <h2 className="font-display font-bold text-xl text-[#1B365D]">
                  {isEn ? 'Information & Support' : 'Informasi & Bantuan'}
                </h2>
                <p className="text-sm text-[#334155]">
                  {isEn
                    ? 'Contact us via WhatsApp, email, or Instagram to get more information about EDUNATION 2027.'
                    : 'Hubungi kami melalui WhatsApp, email, atau Instagram untuk mendapatkan informasi lebih lanjut seputar EDUNATION 2027.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('kontak')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#1B365D] hover:bg-[#132847] text-white font-semibold text-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors min-h-[44px] shadow-sm"
              >
                <MessageCircle className="w-4 h-4 text-[#FFD166]" />
                <span>{isEn ? 'Contact Committee' : 'Hubungi Panitia'}</span>
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
