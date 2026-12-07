import { FormEvent, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  Tag,
  User,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { EVENT_INFO } from '../data/eventData';
import { ScrollReveal } from '../components/ScrollReveal';
import { SubPageHeader } from '../components/SubPageHeader';
import { WaveDivider } from '../components/WaveDivider';

function WhatsAppLogoSvg({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.438-.531.078-1.203.109-1.953-.125-.453-.141-1.031-.328-1.766-.641-3.109-1.344-5.141-4.484-5.297-4.688-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.312.609-.391.813-.391.203 0 .406 0 .594.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.094.203-.156.328-.313.516-.156.188-.328.406-.469.547-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.5.125.688-.078.188-.203.797-.938 1.016-1.25.219-.313.422-.266.719-.156.297.109 1.891.891 2.219 1.047.328.156.547.234.625.375.078.141.078.813-.172 1.516z" />
    </svg>
  );
}

function GmailLogoSvg({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M2 17.5V8.5l4.5 3.4V19H3.5A1.5 1.5 0 0 1 2 17.5Z"
        fill="#4285F4"
      />
      <path
        d="M17.5 19v-7.1L22 8.5v9A1.5 1.5 0 0 1 20.5 19H17.5Z"
        fill="#34A853"
      />
      <path
        d="M17.5 11.9V6.57l.82-.61A2.3 2.3 0 0 1 22 7.8v.7l-4.5 3.4Z"
        fill="#FBBC05"
      />
      <path
        d="M6.5 11.9V6.57L12 10.7l5.5-4.13v5.33L12 16l-5.5-4.1Z"
        fill="#EA4335"
      />
      <path
        d="M2 8.5v-.7A2.3 2.3 0 0 1 5.68 5.96L6.5 6.57V11.9L2 8.5Z"
        fill="#C5221F"
      />
    </svg>
  );
}

function InstagramLogoSvg({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="2.5"
        y="2.5"
        width="19"
        height="19"
        rx="5.5"
        stroke="currentColor"
        strokeWidth="2.1"
      />
      <circle
        cx="12"
        cy="12"
        r="4.3"
        stroke="currentColor"
        strokeWidth="2.1"
      />
      <circle cx="17.3" cy="6.7" r="1.25" fill="currentColor" />
    </svg>
  );
}

export function ContactPage() {
  const { language } = useLanguage();
  const isEn = language === 'en';

  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [copiedKey, setCopiedKey] = useState<'whatsapp' | 'email' | null>(null);

  const handleCopy = async (key: 'whatsapp' | 'email', text: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
    } catch {
      // Fallback ignored if clipboard blocked
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2200);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      !senderName.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim()) ||
      !message.trim()
    ) {
      setError(
        isEn
          ? 'Please complete your name, a valid email address, and your message.'
          : 'Mohon lengkapi nama, email yang valid, dan isi pesan Anda.'
      );
      return;
    }
    setError('');
    setSent(true);
    setSenderName('');
    setSenderEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <div>
      <SubPageHeader
        eyebrow={isEn ? 'Information Services' : 'Layanan Informasi'}
        title={isEn ? 'Contact Us' : 'Hubungi Kami'}
        description={
          isEn
            ? 'Find more information about EDUNATION 2027 through our official communication channels.'
            : 'Temukan informasi lebih lanjut mengenai EDUNATION 2027 melalui layanan komunikasi resmi kami.'
        }
      />

      <WaveDivider topColor="#1B365D" bottomColor="#FDFBF7" variant="layered" />

      <section className="relative overflow-hidden bg-[#FDFBF7] bg-dot-pattern py-10 sm:py-14">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Official Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Primary WhatsApp Card */}
            <ScrollReveal className="md:col-span-2 h-full" delay={0}>
              <div className="relative overflow-hidden h-full rounded-3xl bg-[#1B365D] text-white p-7 flex flex-col justify-between gap-6 shadow-[0_18px_40px_-22px_rgba(27,54,93,0.4)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_26px_52px_-20px_rgba(27,54,93,0.5)]">
                {/* Soft Glowing Corner Circles */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-14 -right-12 w-44 h-44 rounded-full bg-[#FF6B00]/18 blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-14 -right-10 w-52 h-52 rounded-full bg-[#00A896]/25 blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-5 right-5 w-24 h-24 rounded-full border border-white/10"
                />

                <div className="relative z-10 space-y-3.5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#FFD166]">
                        <Phone className="w-4 h-4 text-[#00A896]" />
                        <span>
                          {isEn
                            ? 'Official Information & Contact'
                            : 'Informasi & Kontak Resmi'}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h2 className="font-display font-bold text-2xl sm:text-3xl tabular-nums">
                          {EVENT_INFO.whatsappDisplay}
                        </h2>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy('whatsapp', EVENT_INFO.whatsappDisplay)
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/12 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold cursor-pointer transition-colors"
                        >
                          {copiedKey === 'whatsapp' ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#FFD166]" />
                              <span className="text-[#FFD166]">
                                {isEn ? 'Copied!' : 'Berhasil disalin!'}
                              </span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>{isEn ? 'Copy' : 'Salin'}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Prominent WhatsApp Icon Badge */}
                    <div className="w-12 h-12 rounded-2xl bg-[#00A896] text-white flex items-center justify-center shrink-0 shadow-[0_10px_24px_-8px_rgba(0,168,150,0.65)] ring-4 ring-white/10">
                      <WhatsAppLogoSvg className="w-6 h-6" />
                    </div>
                  </div>

                  <div className="space-y-1 max-w-md">
                    <p className="text-sm font-bold text-white">
                      {isEn
                        ? 'Need More Information?'
                        : 'Butuh Informasi Lebih Lanjut?'}
                    </p>
                    <p className="text-sm text-white/80 leading-relaxed">
                      {isEn
                        ? 'Contact us to get more information about EDUNATION 2027. We are ready to help answer your questions.'
                        : 'Hubungi kami untuk mendapatkan informasi seputar EDUNATION 2027. Kami siap membantu menjawab pertanyaanmu.'}
                    </p>
                  </div>
                </div>

                <div className="relative z-10">
                  <a
                    href={EVENT_INFO.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#FFD166] hover:bg-[#ffc642] text-[#1B365D] font-bold text-sm transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap min-h-[44px] shadow-sm"
                  >
                    <WhatsAppLogoSvg className="w-4 h-4 shrink-0" />
                    <span>
                      {isEn
                        ? 'Chat on WhatsApp Now'
                        : 'Chat WhatsApp Sekarang'}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-85" />
                  </a>
                </div>
              </div>
            </ScrollReveal>

            {/* Email Card */}
            <ScrollReveal className="h-full" delay={90}>
              <div className="group h-full rounded-3xl bg-white border border-[#1B365D]/12 border-t-4 border-t-[#00A896] p-7 flex flex-col justify-between gap-5 shadow-[0_14px_32px_-18px_rgba(27,54,93,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#00A896]/45 hover:shadow-[0_24px_46px_-18px_rgba(0,168,150,0.25)]">
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-full bg-white border border-[#00A896]/25 flex items-center justify-center shadow-sm ring-4 ring-[#00A896]/15 transition-transform duration-300 group-hover:scale-105">
                    <GmailLogoSvg className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#1B365D]">
                    Email
                  </h3>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-[#334155] break-all">
                      {EVENT_INFO.email}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleCopy('email', EVENT_INFO.email)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F0FDFA] hover:bg-[#00A896]/15 border border-[#00A896]/25 text-[#0F766E] text-xs font-semibold cursor-pointer transition-colors"
                    >
                      {copiedKey === 'email' ? (
                        <>
                          <Check className="w-3 h-3 text-[#00A896]" />
                          <span>{isEn ? 'Copied!' : 'Berhasil disalin!'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>{isEn ? 'Copy' : 'Salin'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
                <a
                  href={`mailto:${EVENT_INFO.email}`}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#00A896] hover:text-[#1B365D] transition-colors"
                >
                  <span>{isEn ? 'Send Email' : 'Kirim Email'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </ScrollReveal>

            {/* Instagram Card */}
            <ScrollReveal className="h-full" delay={180}>
              <div className="group h-full rounded-3xl bg-white border border-[#1B365D]/12 border-t-4 border-t-[#00A896] p-7 flex flex-col justify-between gap-5 shadow-[0_14px_32px_-18px_rgba(27,54,93,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#00A896]/45 hover:shadow-[0_24px_46px_-18px_rgba(0,168,150,0.25)]">
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#00A896] text-white flex items-center justify-center shadow-sm ring-4 ring-[#00A896]/15 transition-transform duration-300 group-hover:scale-105">
                    <InstagramLogoSvg className="w-5.5 h-5.5" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#1B365D]">
                    Instagram
                  </h3>
                  <p className="text-sm font-medium text-[#334155]">
                    {EVENT_INFO.instagramHandle}
                  </p>
                </div>
                <a
                  href={EVENT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#00A896] hover:text-[#1B365D] transition-colors"
                >
                  <span>{isEn ? 'Open Instagram' : 'Buka Instagram'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Venue + Inquiry Form Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Modern Color-Accented Venue Card with Pulsing Pin + Map Visual */}
            <div className="lg:col-span-5 rounded-3xl bg-[#F0FDFA] border border-[#00A896]/25 border-t-4 border-t-[#00A896] p-7 sm:p-8 flex flex-col justify-between space-y-6 shadow-[0_14px_34px_-18px_rgba(27,54,93,0.16)]">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-sm font-bold text-[#00A896]">
                  <span className="relative flex h-3.5 w-3.5 items-center justify-center">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6B00] opacity-60" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF6B00]" />
                  </span>
                  <span>
                    {isEn ? 'Event Venue Address' : 'Alamat Venue Acara'}
                  </span>
                </div>

                {/* Location Card + Pulsing Pin beside Vector Map */}
                <div className="rounded-2xl bg-white border border-[#00A896]/20 p-4 shadow-xs grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  <div className="sm:col-span-7 space-y-1.5">
                    <div className="flex items-start gap-2.5">
                      <span className="relative mt-0.5 flex h-8 w-8 items-center justify-center shrink-0">
                        <span className="animate-ping absolute inline-flex h-7 w-7 rounded-full bg-[#FF6B00]/30" />
                        <span className="relative inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#FF6B00] text-white shadow-xs">
                          <MapPin className="w-4 h-4" />
                        </span>
                      </span>
                      <div>
                        <h2 className="font-display font-bold text-lg sm:text-xl text-[#1B365D] leading-snug">
                          {EVENT_INFO.venueName}
                        </h2>
                        <p className="text-xs font-bold text-[#00A896]">
                          {isEn ? 'South Jakarta' : EVENT_INFO.venueCity}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Clean Interactive Map Preview Visual */}
                  <a
                    href={EVENT_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={
                      isEn
                        ? 'View Swasana Lippo Kuningan on Google Maps'
                        : 'Lihat lokasi Swasana Lippo Kuningan di Google Maps'
                    }
                    className="sm:col-span-5 group/map relative overflow-hidden rounded-xl border border-[#1B365D]/12 bg-[#E6F7F5] h-24 block"
                  >
                    <svg
                      viewBox="0 0 180 100"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover/map:scale-105"
                    >
                      <rect width="180" height="100" fill="#E6F7F5" />
                      <path
                        d="M0 30H180M0 68H180M46 0V100M124 0V100"
                        stroke="#FFFFFF"
                        strokeWidth="6"
                      />
                      <path
                        d="M14 96L164 12"
                        stroke="#FFD166"
                        strokeWidth="4.5"
                        strokeOpacity="0.85"
                      />
                      <circle
                        cx="92"
                        cy="50"
                        r="18"
                        fill="#00A896"
                        fillOpacity="0.18"
                      />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <span className="relative flex items-center justify-center">
                        <span className="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-[#FF6B00]/45" />
                        <span className="relative inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#FF6B00] text-white shadow-md">
                          <MapPin className="w-3.5 h-3.5" />
                        </span>
                      </span>
                    </span>
                  </a>
                </div>

                <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                  {isEn
                    ? 'Jalan HR. Rasuna Said Kav. B 12, RT.6/RW.7, Kuningan, Karet Kuningan, Setiabudi, South Jakarta 12940'
                    : EVENT_INFO.venueAddress}
                </p>

                <div className="pt-2 space-y-1 text-sm text-[#1B365D] font-semibold">
                  <p>
                    {isEn ? 'Date:' : 'Tanggal:'}{' '}
                    {isEn ? 'February 26 – 28, 2027' : EVENT_INFO.dateRange}
                  </p>
                  <p>
                    {isEn ? 'Opening Hours:' : 'Jam Buka:'}{' '}
                    {isEn ? '08:30 – 17:00 WIB' : EVENT_INFO.openHours}
                  </p>
                </div>
              </div>

              <a
                href={EVENT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#1B365D] hover:bg-[#132847] text-white font-semibold text-sm transition-colors whitespace-nowrap min-h-[44px] shadow-sm"
              >
                <MapPin className="w-4 h-4 text-[#FFD166]" />
                <span>
                  {isEn
                    ? 'Open Location in Google Maps'
                    : 'Buka Lokasi di Google Maps'}
                </span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>
            </div>

            {/* Interactive Contact Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="lg:col-span-7 rounded-3xl bg-white border border-[#1B365D]/12 border-t-4 border-t-[#00A896] p-7 sm:p-9 space-y-5 shadow-[0_14px_34px_-18px_rgba(27,54,93,0.16)]"
            >
              <div>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-[#1B365D]">
                  {isEn ? 'Get in Touch' : 'Hubungi Kami'}
                </h2>
                <p className="text-sm text-[#334155] mt-1">
                  {isEn
                    ? 'Send your questions or information requests through the form below. We are ready to help you get more information about EDUNATION 2027.'
                    : 'Sampaikan pertanyaan atau kebutuhan informasi Anda melalui formulir berikut. Kami siap membantu Anda mendapatkan informasi lebih lanjut mengenai EDUNATION 2027.'}
                </p>
              </div>

              {sent && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-2xl bg-[#F0FDFA] border-2 border-[#00A896]/45 p-5 flex items-start gap-4 text-sm text-[#1B365D] shadow-sm animate-tab-fade"
                >
                  <div className="relative flex items-center justify-center shrink-0">
                    <span className="animate-ping absolute inline-flex h-9 w-9 rounded-full bg-[#00A896]/30" />
                    <div className="relative w-10 h-10 rounded-full bg-[#00A896] text-white flex items-center justify-center shadow-xs">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="font-display font-bold text-base text-[#1B365D]">
                      {isEn
                        ? 'Your message has been recorded.'
                        : 'Pesan Anda telah tercatat.'}
                    </p>
                    <p className="text-xs sm:text-sm text-[#334155]">
                      {isEn
                        ? `For a faster response, you can also reach us directly on WhatsApp at ${EVENT_INFO.whatsappDisplay}.`
                        : `Untuk respons lebih cepat, Anda juga dapat langsung menghubungi WhatsApp ${EVENT_INFO.whatsappDisplay}.`}
                    </p>
                  </div>
                </div>
              )}

              {error && (
                <p className="text-xs font-semibold text-red-600">{error}</p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-[#1B365D]"
                  >
                    {isEn ? 'Your Name *' : 'Nama Anda *'}
                  </label>
                  <div className="relative group">
                    <User className="w-4 h-4 text-[#334155]/60 group-focus-within:text-[#00A896] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-colors" />
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder={isEn ? 'Full name' : 'Nama lengkap'}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#1B365D]/18 text-sm text-[#1B365D] focus:bg-white focus:outline-none focus:border-[#00A896] focus:ring-2 focus:ring-[#00A896]/25 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold text-[#1B365D]"
                  >
                    {isEn ? 'Active Email *' : 'Email Aktif *'}
                  </label>
                  <div className="relative group">
                    <Mail className="w-4 h-4 text-[#334155]/60 group-focus-within:text-[#00A896] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-colors" />
                    <input
                      id="contact-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder={isEn ? 'name@email.com' : 'nama@email.com'}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#1B365D]/18 text-sm text-[#1B365D] focus:bg-white focus:outline-none focus:border-[#00A896] focus:ring-2 focus:ring-[#00A896]/25 transition-all"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-semibold text-[#1B365D]"
                >
                  {isEn ? 'Subject' : 'Subjek Pertanyaan'}
                </label>
                <div className="relative group">
                  <Tag className="w-4 h-4 text-[#334155]/60 group-focus-within:text-[#00A896] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-colors" />
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={
                      isEn
                        ? 'Example: High School Group Visit'
                        : 'Contoh: Kunjungan Rombongan SMA'
                    }
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#1B365D]/18 text-sm text-[#1B365D] focus:bg-white focus:outline-none focus:border-[#00A896] focus:ring-2 focus:ring-[#00A896]/25 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-semibold text-[#1B365D]"
                >
                  {isEn ? 'Message *' : 'Isi Pesan *'}
                </label>
                <div className="relative group">
                  <MessageSquare className="w-4 h-4 text-[#334155]/60 group-focus-within:text-[#00A896] absolute left-3.5 top-3.5 pointer-events-none transition-colors" />
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      isEn
                        ? 'Write your question or inquiry...'
                        : 'Tuliskan pertanyaan atau kebutuhan informasi Anda...'
                    }
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#1B365D]/18 text-sm text-[#1B365D] focus:bg-white focus:outline-none focus:border-[#00A896] focus:ring-2 focus:ring-[#00A896]/25 transition-all resize-y"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-[#FFD166] hover:bg-[#ffc642] text-[#1B365D] font-bold text-sm border border-[#FF6B00]/20 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer min-h-[44px] shadow-xs"
              >
                <Send className="w-4 h-4" />
                <span>{isEn ? 'Send Message' : 'Kirim Pesan'}</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
