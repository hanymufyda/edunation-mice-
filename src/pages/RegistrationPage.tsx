import { FormEvent, useRef, useState } from 'react';
import {
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Mail,
  Phone,
  Ticket,
  User,
  Users,
} from 'lucide-react';
import { useEventData } from '../context/EventDataContext';
import { useLanguage } from '../context/LanguageContext';
import { EVENT_INFO, RegistrationRecord } from '../data/eventData';
import { SubPageHeader } from '../components/SubPageHeader';
import { WaveDivider } from '../components/WaveDivider';

const VISITOR_CATEGORIES = [
  'Siswa SMA/SMK',
  'Orang Tua',
  'Guru BK',
  'Gapyear',
  'Umum',
] as const;

const EN_VISITOR_CATEGORIES: Record<string, string> = {
  'Siswa SMA/SMK': 'High School / Vocational Student',
  'Orang Tua': 'Parent',
  'Guru BK': 'School Counselor',
  Gapyear: 'Gap Year',
  Umum: 'General Public',
};

const ATTENDANCE_DAYS = [
  'Day 1 - Jumat 26 Feb',
  'Day 2 - Sabtu 27 Feb',
  'Day 3 - Minggu 28 Feb',
] as const;

const EN_ATTENDANCE_DAYS: Record<string, string> = {
  'Day 1 - Jumat 26 Feb': 'Day 1 - Fri, Feb 26',
  'Day 2 - Sabtu 27 Feb': 'Day 2 - Sat, Feb 27',
  'Day 3 - Minggu 28 Feb': 'Day 3 - Sun, Feb 28',
};

const DAY_CARD_DETAILS: Record<
  string,
  { shortId: string; dateId: string; shortEn: string; dateEn: string }
> = {
  'Day 1 - Jumat 26 Feb': {
    shortId: 'Day 1',
    dateId: 'Jumat, 26 Feb 2027',
    shortEn: 'Day 1',
    dateEn: 'Fri, Feb 26, 2027',
  },
  'Day 2 - Sabtu 27 Feb': {
    shortId: 'Day 2',
    dateId: 'Sabtu, 27 Feb 2027',
    shortEn: 'Day 2',
    dateEn: 'Sat, Feb 27, 2027',
  },
  'Day 3 - Minggu 28 Feb': {
    shortId: 'Day 3',
    dateId: 'Minggu, 28 Feb 2027',
    shortEn: 'Day 3',
    dateEn: 'Sun, Feb 28, 2027',
  },
};

function generateRegistrationCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const suffix =
    chars[Math.floor(Math.random() * chars.length)] +
    chars[Math.floor(Math.random() * chars.length)];
  return `EDU27-${num}${suffix}`;
}

function TicketQrSvg({ code }: { code: string }) {
  const seed = code
    .split('')
    .reduce((acc, ch, i) => acc + ch.charCodeAt(0) * (i + 7), 13);

  const cells: { x: number; y: number }[] = [];
  const size = 9;
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      const inTopLeft = row < 3 && col < 3;
      const inTopRight = row < 3 && col >= size - 3;
      const inBottomLeft = row >= size - 3 && col < 3;
      if (inTopLeft || inTopRight || inBottomLeft) continue;
      if (((row * 11 + col * 17 + seed) % 5) < 3) {
        cells.push({ x: col * 10 + 15, y: row * 10 + 15 });
      }
    }
  }

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-24 h-24 sm:w-28 sm:h-28"
    >
      <rect width="120" height="120" rx="12" fill="#FFFFFF" />
      {/* Top-Left Finder */}
      <rect x="14" y="14" width="26" height="26" rx="4" stroke="#1B365D" strokeWidth="4" />
      <rect x="22" y="22" width="10" height="10" rx="2" fill="#00A896" />
      {/* Top-Right Finder */}
      <rect x="80" y="14" width="26" height="26" rx="4" stroke="#1B365D" strokeWidth="4" />
      <rect x="88" y="22" width="10" height="10" rx="2" fill="#FF6B00" />
      {/* Bottom-Left Finder */}
      <rect x="14" y="80" width="26" height="26" rx="4" stroke="#1B365D" strokeWidth="4" />
      <rect x="22" y="88" width="10" height="10" rx="2" fill="#1B365D" />
      {/* Matrix Dots */}
      {cells.map((c, idx) => (
        <rect
          key={idx}
          x={c.x}
          y={c.y}
          width="7"
          height="7"
          rx="1.5"
          fill="#1B365D"
        />
      ))}
    </svg>
  );
}

export function RegistrationPage() {
  const { addRegistration } = useEventData();
  const { language } = useLanguage();
  const isEn = language === 'en';
  const ticketRef = useRef<HTMLDivElement | null>(null);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [category, setCategory] = useState<string>('Siswa SMA/SMK');
  const [institution, setInstitution] = useState('');
  const [selectedDays, setSelectedDays] = useState<string[]>([
    'Day 1 - Jumat 26 Feb',
  ]);
  const [totalPeople, setTotalPeople] = useState<number>(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [latestTicket, setLatestTicket] = useState<RegistrationRecord | null>(
    null
  );

  const toggleDay = (day: string) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
    if (errors.days) {
      setErrors((prev) => ({ ...prev, days: '' }));
    }
  };

  const validateForm = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = isEn
        ? 'Full name is required (at least 2 characters).'
        : 'Nama lengkap wajib diisi minimal 2 karakter.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = isEn
        ? 'Please enter a valid active email address.'
        : 'Masukkan alamat email aktif yang valid.';
    }
    const digits = whatsapp.replace(/\D/g, '');
    if (digits.length < 9 || digits.length > 15) {
      nextErrors.whatsapp = isEn
        ? 'Please enter a valid WhatsApp number (9–15 digits).'
        : 'Masukkan nomor WhatsApp yang valid (9–15 digit angka).';
    }
    if (!institution.trim()) {
      nextErrors.institution = isEn
        ? 'School or institution name is required.'
        : 'Asal sekolah atau institusi wajib diisi.';
    }
    if (selectedDays.length === 0) {
      nextErrors.days = isEn
        ? 'Please select at least 1 attendance day.'
        : 'Pilih minimal 1 hari kehadiran.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const newRecord: RegistrationRecord = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      registrationCode: generateRegistrationCode(),
      fullName: fullName.trim(),
      email: email.trim(),
      whatsapp: whatsapp.trim(),
      category,
      institution: institution.trim(),
      days: [...selectedDays],
      totalPeople,
      createdAt: new Date().toLocaleString('id-ID', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };

    addRegistration(newRecord);
    setLatestTicket(newRecord);
    setFullName('');
    setEmail('');
    setWhatsapp('');
    setInstitution('');
    setTotalPeople(1);
    setErrors({});

    window.setTimeout(() => {
      ticketRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
  };

  return (
    <div>
      <SubPageHeader
        eyebrow={
          isEn
            ? 'Free Admission Ticket · Online Priority Access'
            : 'Tiket Masuk Gratis · Prioritas Akses Online'
        }
        title={
          isEn ? (
            <>
              Visitor <span className="text-[#FFD166]">Registration</span>
            </>
          ) : (
            <>
              Pendaftaran <span className="text-[#FFD166]">Pengunjung</span>
            </>
          )
        }
        description={
          isEn
            ? 'Fill out the form below to receive your official registration pass (e-ticket). Up to 5 people can be registered in one submission.'
            : 'Isi formulir di bawah ini untuk mendapatkan bukti pendaftaran resmi (e-ticket). Maksimal 5 orang dalam satu kali pendaftaran.'
        }
      />

      <WaveDivider topColor="#1B365D" bottomColor="#FDFBF7" variant="layered" />

      <section className="relative overflow-hidden bg-[#FDFBF7] bg-dot-pattern py-10 sm:py-14">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Modern Boarding-Pass E-Ticket Card after Registration */}
          {latestTicket && (
            <div
              ref={ticketRef}
              role="status"
              aria-live="polite"
              className="max-w-4xl mx-auto rounded-3xl bg-white border border-[#00A896]/40 overflow-hidden shadow-[0_24px_55px_-22px_rgba(27,54,93,0.3)] animate-tab-fade"
            >
              {/* Navy Top Ticket Banner */}
              <div className="relative bg-[#1B365D] text-white px-6 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -right-10 w-40 h-40 rounded-full bg-[#00A896]/25 blur-2xl"
                />
                <div className="relative z-10 flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-[#00A896] text-white flex items-center justify-center shrink-0 shadow-sm ring-4 ring-white/10">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold tracking-wider uppercase text-[#FFD166]">
                      {isEn
                        ? 'Registration Successful · Official Pass'
                        : 'Pendaftaran Berhasil · E-Ticket Resmi'}
                    </p>
                    <h2 className="font-display font-extrabold text-xl sm:text-2xl leading-tight">
                      EDUNATION 2027{' '}
                      <span className="text-[#FFD166]">EVENT PASS</span>
                    </h2>
                  </div>
                </div>

                <div className="relative z-10 rounded-2xl bg-white/10 border border-white/20 px-4 py-2.5 text-left sm:text-right shrink-0">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-[#FFD166]">
                    {isEn ? 'Registration Code' : 'Kode Registrasi'}
                  </div>
                  <div className="font-display font-extrabold text-lg sm:text-xl tracking-wider tabular-nums text-white">
                    {latestTicket.registrationCode}
                  </div>
                </div>
              </div>

              {/* Perforated Dashed Ticket Divider with Side Notches */}
              <div className="relative flex items-center bg-white py-1">
                <span
                  aria-hidden="true"
                  className="w-6 h-6 -ml-3 rounded-full bg-[#FDFBF7] border-r border-[#00A896]/35 shrink-0"
                />
                <div className="flex-1 border-t-2 border-dashed border-[#1B365D]/18 mx-2" />
                <span
                  aria-hidden="true"
                  className="w-6 h-6 -mr-3 rounded-full bg-[#FDFBF7] border-l border-[#00A896]/35 shrink-0"
                />
              </div>

              {/* Ticket Body + QR Code Stub */}
              <div className="px-6 sm:px-8 py-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-xs font-semibold text-[#00A896]">
                      {isEn ? 'Registrant Name' : 'Nama Pendaftar'}
                    </span>
                    <p className="font-display font-bold text-base sm:text-lg text-[#1B365D] mt-0.5">
                      {latestTicket.fullName}
                    </p>
                  </div>

                  <div>
                    <span className="text-xs font-semibold text-[#FF6B00]">
                      {isEn ? 'Number of Visitors' : 'Jumlah Peserta'}
                    </span>
                    <p className="font-display font-bold text-base sm:text-lg text-[#1B365D] mt-0.5 tabular-nums">
                      {latestTicket.totalPeople}{' '}
                      {isEn
                        ? latestTicket.totalPeople === 1
                          ? 'Person'
                          : 'People'
                        : 'Orang'}
                    </p>
                  </div>

                  <div>
                    <span className="text-xs font-semibold text-[#00A896]">
                      {isEn
                        ? 'Category · Institution'
                        : 'Kategori · Asal Institusi'}
                    </span>
                    <p className="font-semibold text-[#1B365D] mt-0.5">
                      {isEn
                        ? EN_VISITOR_CATEGORIES[latestTicket.category] ||
                          latestTicket.category
                        : latestTicket.category}{' '}
                      · {latestTicket.institution}
                    </p>
                  </div>

                  <div>
                    <span className="text-xs font-semibold text-[#FF6B00]">
                      {isEn ? 'Registered Contact' : 'Kontak Terdaftar'}
                    </span>
                    <p className="font-medium text-[#334155] mt-0.5 break-all">
                      {latestTicket.whatsapp} · {latestTicket.email}
                    </p>
                  </div>

                  <div className="sm:col-span-2 space-y-1.5">
                    <span className="text-xs font-semibold text-[#00A896]">
                      {isEn ? 'Attendance Days' : 'Hari Kehadiran'}
                    </span>
                    <div className="flex flex-wrap gap-2 pt-0.5">
                      {latestTicket.days.map((d) => (
                        <span
                          key={d}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F0FDFA] border border-[#00A896]/30 text-[#0F766E] text-xs font-bold"
                        >
                          <Calendar className="w-3 h-3" />
                          <span>
                            {isEn ? EN_ATTENDANCE_DAYS[d] || d : d}
                          </span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* QR Code Stub */}
                <div className="md:col-span-4 flex flex-col items-center justify-center rounded-2xl bg-[#FDFBF7] border border-dashed border-[#1B365D]/20 p-4 text-center space-y-2">
                  <TicketQrSvg code={latestTicket.registrationCode} />
                  <div>
                    <div className="font-display font-extrabold text-sm tracking-wider text-[#1B365D] tabular-nums">
                      {latestTicket.registrationCode}
                    </div>
                    <div className="text-[11px] font-medium text-[#334155]">
                      {EVENT_INFO.venueName}
                    </div>
                  </div>
                </div>
              </div>

              {/* Ticket Footer Instructions & Action */}
              <div className="bg-[#F0FDFA] border-t border-[#00A896]/20 px-6 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs sm:text-sm font-medium text-[#1B365D]">
                  {isEn
                    ? 'Save or screenshot this E-Ticket to show at the registration desk.'
                    : 'Simpan atau screenshot E-Ticket ini untuk ditunjukkan di meja registrasi.'}
                </p>
                <button
                  type="button"
                  onClick={() => setLatestTicket(null)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#FF6B00] hover:bg-[#e56000] text-white font-bold text-xs sm:text-sm whitespace-nowrap cursor-pointer transition-colors shadow-xs self-start sm:self-auto"
                >
                  <span>
                    {isEn
                      ? 'Register Another Visitor'
                      : 'Daftarkan Peserta Lain'}
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* Single-Column Centered Registration Form */}
          <div className="max-w-3xl mx-auto">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl bg-white border border-[#1B365D]/12 border-t-4 border-t-[#FF6B00] p-6 sm:p-9 space-y-6 shadow-[0_18px_44px_-22px_rgba(27,54,93,0.18)]"
            >
              <div className="flex items-center gap-3.5 pb-4 border-b border-[#1B365D]/10">
                <div className="w-11 h-11 rounded-full bg-[#FFD166] text-[#1B365D] flex items-center justify-center shrink-0 shadow-xs">
                  <Ticket className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-xl text-[#1B365D]">
                    {isEn
                      ? 'Free Registration Form'
                      : 'Formulir Registrasi Gratis'}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#334155]">
                    {isEn
                      ? 'Complete all fields to issue your registration e-ticket.'
                      : 'Lengkapi seluruh kolom untuk menerbitkan kartu bukti pendaftaran.'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Nama Lengkap */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="reg-fullname"
                    className="block text-sm font-semibold text-[#1B365D]"
                  >
                    {isEn ? 'Full Name *' : 'Nama Lengkap Pendaftar *'}
                  </label>
                  <div className="relative group">
                    <User className="w-4 h-4 text-[#334155]/60 group-focus-within:text-[#00A896] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-colors" />
                    <input
                      id="reg-fullname"
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName)
                          setErrors((p) => ({ ...p, fullName: '' }));
                      }}
                      placeholder={
                        isEn
                          ? 'Example: Nadia Putri Pratama'
                          : 'Contoh: Nadia Putri Pratama'
                      }
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#1B365D]/18 text-sm sm:text-base text-[#1B365D] focus:bg-white focus:outline-none focus:border-[#00A896] focus:ring-2 focus:ring-[#00A896]/25 transition-all"
                    />
                  </div>
                  {errors.fullName && (
                    <p className="text-xs font-semibold text-red-600">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Email Aktif */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="reg-email"
                    className="block text-sm font-semibold text-[#1B365D]"
                  >
                    {isEn ? 'Active Email *' : 'Email Aktif *'}
                  </label>
                  <div className="relative group">
                    <Mail className="w-4 h-4 text-[#334155]/60 group-focus-within:text-[#00A896] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-colors" />
                    <input
                      id="reg-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                      }}
                      placeholder={isEn ? 'name@email.com' : 'nama@email.com'}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#1B365D]/18 text-sm sm:text-base text-[#1B365D] focus:bg-white focus:outline-none focus:border-[#00A896] focus:ring-2 focus:ring-[#00A896]/25 transition-all"
                    />
                  </div>
                  {errors.email && (
                    <p className="text-xs font-semibold text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Nomor WhatsApp */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="reg-whatsapp"
                    className="block text-sm font-semibold text-[#1B365D]"
                  >
                    {isEn ? 'WhatsApp Number *' : 'Nomor WhatsApp *'}
                  </label>
                  <div className="relative group">
                    <Phone className="w-4 h-4 text-[#334155]/60 group-focus-within:text-[#00A896] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-colors" />
                    <input
                      id="reg-whatsapp"
                      type="tel"
                      value={whatsapp}
                      onChange={(e) => {
                        setWhatsapp(e.target.value);
                        if (errors.whatsapp)
                          setErrors((p) => ({ ...p, whatsapp: '' }));
                      }}
                      placeholder="08xxxxxxxxxx"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#1B365D]/18 text-sm sm:text-base text-[#1B365D] focus:bg-white focus:outline-none focus:border-[#00A896] focus:ring-2 focus:ring-[#00A896]/25 transition-all"
                    />
                  </div>
                  {errors.whatsapp && (
                    <p className="text-xs font-semibold text-red-600">
                      {errors.whatsapp}
                    </p>
                  )}
                </div>

                {/* Kategori Pengunjung */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="reg-category"
                    className="block text-sm font-semibold text-[#1B365D]"
                  >
                    {isEn ? 'Visitor Category *' : 'Kategori Pengunjung *'}
                  </label>
                  <div className="relative group">
                    <Users className="w-4 h-4 text-[#334155]/60 group-focus-within:text-[#00A896] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-colors" />
                    <select
                      id="reg-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#1B365D]/18 text-sm sm:text-base text-[#1B365D] focus:bg-white focus:outline-none focus:border-[#00A896] focus:ring-2 focus:ring-[#00A896]/25 transition-all"
                    >
                      {VISITOR_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {isEn ? EN_VISITOR_CATEGORIES[cat] || cat : cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Asal Sekolah / Institusi */}
              <div className="space-y-1.5">
                <label
                  htmlFor="reg-institution"
                  className="block text-sm font-semibold text-[#1B365D]"
                >
                  {isEn ? 'School / Institution *' : 'Instansi / Sekolah *'}
                </label>
                <div className="relative group">
                  <Building2 className="w-4 h-4 text-[#334155]/60 group-focus-within:text-[#00A896] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-colors" />
                  <input
                    id="reg-institution"
                    type="text"
                    value={institution}
                    onChange={(e) => {
                      setInstitution(e.target.value);
                      if (errors.institution)
                        setErrors((p) => ({ ...p, institution: '' }));
                    }}
                    placeholder={
                      isEn
                        ? 'Example: SMAN 8 Jakarta / Parent'
                        : 'Contoh: SMAN 8 Jakarta / Orang Tua'
                    }
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#1B365D]/18 text-sm sm:text-base text-[#1B365D] focus:bg-white focus:outline-none focus:border-[#00A896] focus:ring-2 focus:ring-[#00A896]/25 transition-all"
                  />
                </div>
                {errors.institution && (
                  <p className="text-xs font-semibold text-red-600">
                    {errors.institution}
                  </p>
                )}
              </div>

              {/* Jumlah Orang yang Didaftarkan (Interactive 1–5 Number Buttons) */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="block text-sm font-semibold text-[#1B365D]">
                    {isEn
                      ? 'Number of Visitors *'
                      : 'Jumlah Orang yang Didaftarkan *'}
                  </span>
                  <span className="text-xs font-bold text-[#00A896] tabular-nums">
                    {totalPeople}{' '}
                    {isEn
                      ? totalPeople === 1
                        ? 'Person'
                        : 'People'
                      : 'Orang'}
                  </span>
                </div>

                <div
                  role="radiogroup"
                  aria-label={
                    isEn
                      ? 'Number of visitors registered'
                      : 'Jumlah orang yang didaftarkan'
                  }
                  className="grid grid-cols-5 gap-2.5"
                >
                  {[1, 2, 3, 4, 5].map((num) => {
                    const selected = totalPeople === num;
                    return (
                      <button
                        key={num}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setTotalPeople(num)}
                        className={`py-3 rounded-xl font-display font-bold text-base tabular-nums cursor-pointer transition-all duration-200 ${
                          selected
                            ? 'bg-[#1B365D] text-[#FFD166] shadow-[0_10px_20px_-10px_rgba(27,54,93,0.55)] -translate-y-0.5 ring-2 ring-[#00A896]/40'
                            : 'bg-[#FDFBF7] border border-[#1B365D]/15 text-[#1B365D] hover:border-[#00A896] hover:text-[#00A896]'
                        }`}
                      >
                        {num}
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs font-medium text-[#334155]">
                  {isEn
                    ? 'Maximum 5 people per registration'
                    : 'Maksimal 5 orang per pendaftaran'}
                </p>
              </div>

              {/* Hari Kehadiran Selectable Cards */}
              <div className="space-y-2.5">
                <span className="block text-sm font-semibold text-[#1B365D]">
                  {isEn
                    ? 'Attendance Days (Select one or more) *'
                    : 'Hari Kehadiran (Pilih satu atau lebih) *'}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {ATTENDANCE_DAYS.map((day) => {
                    const checked = selectedDays.includes(day);
                    const meta = DAY_CARD_DETAILS[day];
                    return (
                      <label
                        key={day}
                        className={`relative rounded-2xl border p-4 cursor-pointer transition-all duration-200 flex flex-col gap-2 select-none ${
                          checked
                            ? 'bg-[#F0FDFA] border-[#00A896] ring-2 ring-[#00A896]/20 shadow-[0_12px_24px_-16px_rgba(0,168,150,0.45)] -translate-y-0.5'
                            : 'bg-[#FDFBF7] border-[#1B365D]/15 hover:border-[#00A896]/60'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleDay(day)}
                          className="sr-only"
                        />
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${
                              checked
                                ? 'bg-[#00A896] text-white'
                                : 'bg-white border border-[#1B365D]/12 text-[#1B365D]'
                            }`}
                          >
                            <Calendar className="w-4 h-4" />
                          </span>
                          <span
                            className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                              checked
                                ? 'bg-[#00A896] text-white scale-105 shadow-xs'
                                : 'bg-white border border-[#1B365D]/20 text-transparent'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </span>
                        </div>
                        <div>
                          <div className="font-display font-bold text-sm text-[#1B365D]">
                            {isEn ? meta.shortEn : meta.shortId}
                          </div>
                          <div className="text-xs font-medium text-[#334155]">
                            {isEn ? meta.dateEn : meta.dateId}
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>
                {errors.days && (
                  <p className="text-xs font-semibold text-red-600">
                    {errors.days}
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#1B365D]/10">
                <p className="text-xs sm:text-sm text-[#334155]">
                  {isEn
                    ? 'Your e-ticket will be issued immediately after submitting the form.'
                    : 'E-ticket akan langsung diterbitkan setelah formulir dikirim.'}
                </p>
                <button
                  type="submit"
                  className="px-8 py-4 rounded-2xl bg-[#FFD166] hover:bg-[#ffc642] text-[#1B365D] font-bold text-base border border-[#FF6B00]/20 shadow-[0_12px_28px_-12px_rgba(27,54,93,0.28)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap min-h-[48px]"
                >
                  {isEn ? 'Register Now' : 'Daftar Sekarang'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
