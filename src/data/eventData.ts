export type PageId =
  | 'beranda'
  | 'agenda'
  | 'universitas'
  | 'pendaftaran'
  | 'faq'
  | 'kontak'
  | 'pengelola';

export interface Speaker {
  id: string;
  name: string;
  roleOrInstitution: string;
  dayLabel: string;
  sessionTitle: string;
  bio: string;
  image: string;
  accentColor: 'orange' | 'teal' | 'navy';
}

export interface SupportingProgram {
  id: string;
  number: string;
  title: string;
  description: string;
  organizer: string;
  accent: string;
}

export interface AgendaItem {
  time: string;
  title: string;
  detail: string;
}

export interface AgendaDay {
  id: 'day1' | 'day2' | 'day3';
  label: string;
  dateLabel: string;
  theme: string;
  items: AgendaItem[];
}

export interface ManagedAgendaItem {
  id: string;
  dayId: 'day1' | 'day2' | 'day3';
  dateLabel: string;
  time: string;
  title: string;
  location: string;
  description: string;
}

export interface RegistrationRecord {
  id: string;
  registrationCode: string;
  fullName: string;
  email: string;
  whatsapp: string;
  category: string;
  institution: string;
  days: string[];
  totalPeople: number;
  createdAt: string;
}

export type UniversityCategory = 'PTN' | 'PTS' | 'Kedinasan';

export interface University {
  id: string;
  name: string;
  shortName: string;
  category: UniversityCategory;
  city: string;
  boothCode: string;
  domain: string;
  logoUrl?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const EVENT_INFO = {
  title: 'EDUNATION 2027',
  heroHeadline: "EDUNATION 2027: Let's Discover",
  tagline: 'Explore Your Future, Find Your Campus!',
  dateRange: '26 – 28 Februari 2027',
  openHours: '08.30 – 17.00 WIB',
  targetDateIso: '2027-02-26T08:30:00+07:00',
  venueName: 'Swasana Lippo Kuningan',
  venueCity: 'Jakarta Selatan',
  venueAddress:
    'Jalan HR. Rasuna Said Kav. B 12, RT.6/RW.7, Kuningan, Jakarta Selatan',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Swasana+Lippo+Kuningan+Jakarta+Selatan',
  heroImage: '/src/assets/images/edunation_hero_expo_1796206042227.jpg',
  heroStudentImage: '/src/assets/images/hero_student_exploration_1796212548534.jpg',
  venueImage: '/src/assets/images/venue_swasana_ballroom_1796206043888.jpg',
  whatsappDisplay: '0858-1037-7766',
  whatsappLink:
    'https://wa.me/6285810377766?text=Halo%20Panitia%20EDUNATION%202027%2C%20saya%20ingin%20bertanya%20mengenai%20acara.',
  email: 'halo@edunationexpo.com',
  instagramHandle: '@edunationexpo',
  instagramUrl: 'https://instagram.com/edunationexpo',
};

export const KEY_ADVANTAGES = [
  {
    number: '01 · EXPLORE',
    title: '30 Institusi, Beragam Pilihan',
    description:
      'Kenali berbagai PTN, PTS, dan sekolah kedinasan. Temukan pilihan pendidikan yang paling sesuai dengan cita-citamu.',
    accentBg: 'bg-[#D7EF78]',
    accentText: 'text-[#193653]',
  },
  {
    number: '02 · DISCOVER',
    title: 'Akses Informasi Langsung',
    description:
      'Cari tahu program studi, jalur masuk, hingga peluang beasiswa melalui konsultasi langsung dengan perwakilan institusi.',
    accentBg: 'bg-[#6AA99A]/18',
    accentText: 'text-[#193653]',
  },
  {
    number: '03 · EXPERIENCE',
    title: 'Pengalaman yang Lebih Berkesan',
    description:
      'Nikmati talkshow inspiratif, tes minat dan bakat gratis, serta aktivitas interaktif yang membuka wawasan baru.',
    accentBg: 'bg-[#193653]',
    accentText: 'text-[#D7EF78]',
  },
];

export const EVENT_HIGHLIGHTS = [
  {
    label: '01 · CONNECT',
    title: 'Ngobrol Langsung Bareng Kampus',
    detail:
      'Masih bingung pilih jurusan atau penasaran sama kehidupan kuliah? Yuk, ngobrol langsung dengan perwakilan universitas dan cari tahu lebih banyak tentang kampus incaranmu!',
  },
  {
    label: '02 · KNOW YOURSELF',
    title: 'Kenali Potensimu, Temukan Arahmu!',
    detail:
      'Penasaran dengan potensi dirimu? Ikuti tes minat dan bakat gratis untuk mengenali kelebihan diri dan menemukan bidang studi yang paling cocok buatmu!',
  },
  {
    label: '03 · GET INSPIRED',
    title: '3 Hari Penuh Inspirasi!',
    detail:
      'Siap dapat insight baru? Ikuti talkshow seru bersama para pembicara inspiratif, dengarkan pengalaman mereka, dan temukan perspektif baru tentang pendidikan dan masa depan!',
  },
  {
    label: '04 · EXPLORE',
    title: 'Kampus Impianmu, Yuk Kenalan!',
    detail:
      'Ada banyak pilihan yang bisa kamu jelajahi! Kunjungi booth PTN, PTS, dan sekolah kedinasan, kenali lebih dekat setiap institusi, dan temukan pilihan yang menarik buatmu!',
  },
  {
    label: '05 · UNLOCK OPPORTUNITIES',
    title: 'Beasiswa? Yuk, Cari Tahu!',
    detail:
      'Punya impian kuliah dengan beasiswa? Cari tahu berbagai program yang tersedia, pahami persyaratannya, dan dapatkan tips agar persiapan pendaftaranmu makin matang!',
  },
];

export const SPEAKERS: Speaker[] = [
  {
    id: 'cania',
    name: 'Cania Citta',
    roleOrInstitution: 'Pakar Pendidikan & Co-Founder Malaka Project',
    dayLabel: 'Speaker Day 1 · Jumat, 26 Feb 2027',
    sessionTitle: 'Talkshow "Pilih Jurusan Tanpa Galau"',
    bio: 'Pakar pendidikan dan penulis asal Indonesia yang fokus pada berpikir kritis, analisis pendidikan di Indonesia, serta literasi sains. Salah satu pendiri proyek sosial Malaka (Malaka Project) dan penulis buku "Makanya, Mikir!".',
    image: '/assets/aistudio/cania_citra_fix_4a76bf9e.jpeg',
    accentColor: 'navy',
  },
  {
    id: 'abigail',
    name: 'Abigail Limuria',
    roleOrInstitution: 'Pakar Pendidikan & Komunikator Publik',
    dayLabel: 'Speaker Day 2 · Sabtu, 27 Feb 2027',
    sessionTitle: 'Talkshow Orang Tua "Memilih Kampus untuk Anak"',
    bio: 'Pakar pendidikan Indonesia yang konsisten membangun ruang dialog kritis bagi generasi muda dengan pendekatan dekat, ringan, mudah dicerna, namun tetap sarat makna dan kredibel.',
    image: '/assets/aistudio/abigail_fix_5a5e96de.jpeg',
    accentColor: 'teal',
  },
  {
    id: 'ferry',
    name: 'Ferry Irwandi',
    roleOrInstitution: 'Kreator Konten, Pakar Pendidikan & Pendiri Malaka Project',
    dayLabel: 'Speaker Day 3 · Minggu, 28 Feb 2027',
    sessionTitle: 'Talkshow "Dari Kampus ke Dunia Kerja"',
    bio: 'Kreator konten, pakar pendidikan, dan pemengaruh media sosial yang dikenal berkat komentar pendidikan, keuangan, filsafat, dan sosial, serta pendiri Malaka Project.',
    image: '/assets/aistudio/ferry_fix_ff2b459e.jpeg',
    accentColor: 'navy',
  },
];

export const SUPPORTING_PROGRAMS: SupportingProgram[] = [
  {
    id: 'right-major',
    number: '01',
    title: 'Choosing the Right Major',
    description:
      'Seminar edukasi memilih jurusan kuliah sesuai minat, kemampuan, dan proyeksi karier masa depan.',
    organizer: 'Konselor Pendidikan & Konsultan Pendidikan',
    accent: '#315B75',
  },
  {
    id: 'find-passion',
    number: '02',
    title: 'Find Your Passion, Shape Your Future',
    description:
      'Kegiatan tes minat dan bakat untuk membantu peserta mengenali potensi, kepribadian, serta bidang studi yang tepat.',
    organizer: 'Tes Bakat Indonesia',
    accent: '#6AA99A',
  },
  {
    id: 'scholarship',
    number: '03',
    title: 'Scholarship & Study Opportunities',
    description:
      'Edukasi peluang, syarat pendaftaran, tahapan seleksi, dan tips praktis mendapatkan program beasiswa.',
    organizer: 'Kemdiktisaintek & Universitas Program Beasiswa',
    accent: '#193653',
  },
];

export const AGENDA_DAYS: AgendaDay[] = [
  {
    id: 'day1',
    label: 'Day 1',
    dateLabel: 'Jumat, 26 Februari 2027',
    theme: 'Pembukaan & Talkshow "Pilih Jurusan Tanpa Galau"',
    items: [
      {
        time: '08.30 - 09.00',
        title: 'Registrasi Peserta Dibuka',
        detail: 'Open gate untuk semua kategori tiket',
      },
      {
        time: '09.00 - 09.05',
        title: 'Pembukaan Resmi Edunation 2027',
        detail: 'Project Manager Edunation 2027',
      },
      {
        time: '09.05',
        title: 'Pameran Kampus & Konsultasi Prodi Dibuka',
        detail: 'Universitas yang membuka booth',
      },
      {
        time: '10.00 - 12.00',
        title: 'Talkshow "Pilih Jurusan Tanpa Galau" bersama Cania Citta',
        detail: 'Speaker & Moderator',
      },
      {
        time: '12.00 - 13.00',
        title: 'Istirahat Makan Siang',
        detail: 'Break sesi pagi menuju sesi siang',
      },
      {
        time: '13.00 - 15.00',
        title: 'Tes Minat Bakat Gratis Sesi 1',
        detail: 'Tes Bakat Indonesia',
      },
      {
        time: '15.00 - 17.00',
        title: 'Konsultasi Beasiswa di Setiap Booth Dimulai',
        detail: 'Kemdiktisaintek & Universitas',
      },
      {
        time: '17.00',
        title: 'Penutupan Edunation Day 1',
        detail: 'Selesai rangkaian hari pertama',
      },
    ],
  },
  {
    id: 'day2',
    label: 'Day 2',
    dateLabel: 'Sabtu, 27 Februari 2027',
    theme: 'Talkshow Orang Tua "Memilih Kampus untuk Anak"',
    items: [
      {
        time: '08.30 - 09.00',
        title: 'Registrasi Peserta Dibuka',
        detail: 'Open gate untuk semua kategori tiket',
      },
      {
        time: '09.00',
        title: 'Pameran Kampus & Konsultasi Prodi Dibuka',
        detail: 'Project Manager Edunation 2027',
      },
      {
        time: '09.05 - 11.30',
        title:
          'Talkshow Orang Tua "Memilih Kampus untuk Anak" bersama Abigail Limuria',
        detail: 'Speaker & Moderator',
      },
      {
        time: '11.30 - 12.30',
        title: 'Istirahat Makan Siang',
        detail: 'Break sesi pagi menuju sesi siang',
      },
      {
        time: '12.30 - 15.00',
        title: 'Tes Minat Bakat Sesi 2',
        detail: 'Tes Bakat Indonesia',
      },
      {
        time: '15.00 - 17.00',
        title: 'Konsultasi Beasiswa di Setiap Booth Dimulai',
        detail: 'Kemdiktisaintek & Universitas',
      },
      {
        time: '17.00',
        title: 'Penutupan Edunation Day 2',
        detail: 'Selesai rangkaian hari kedua',
      },
    ],
  },
  {
    id: 'day3',
    label: 'Day 3',
    dateLabel: 'Minggu, 28 Februari 2027',
    theme: 'Talkshow "Dari Kampus ke Dunia Kerja"',
    items: [
      {
        time: '08.30 - 09.00',
        title: 'Registrasi Peserta Dibuka',
        detail: 'Open gate untuk semua kategori tiket',
      },
      {
        time: '09.00',
        title: 'Pameran Kampus & Konsultasi Prodi Dibuka',
        detail: 'Project Manager Edunation 2027',
      },
      {
        time: '09.05 - 11.30',
        title: 'Talkshow "Dari Kampus ke Dunia Kerja" bersama Ferry Irwandi',
        detail: 'Speaker & Moderator',
      },
      {
        time: '11.30 - 12.30',
        title: 'Istirahat Makan Siang',
        detail: 'Break sesi pagi menuju sesi siang',
      },
      {
        time: '12.30 - 15.00',
        title: 'Tes Minat Bakat Sesi 3',
        detail: 'Tes Bakat Indonesia',
      },
      {
        time: '15.00 - 17.00',
        title: 'Konsultasi Beasiswa di Setiap Booth Dimulai',
        detail: 'Kemdiktisaintek & Universitas',
      },
      {
        time: '17.00',
        title: 'Penutupan Edunation Day 3',
        detail: 'Penutupan resmi EDUNATION 2027',
      },
    ],
  },
];

function inferDefaultLocation(title: string): string {
  const lower = title.toLowerCase();
  if (lower.includes('registrasi')) return 'Meja Registrasi · Lobby Swasana Lippo Kuningan';
  if (lower.includes('talkshow') || lower.includes('pembukaan') || lower.includes('penutupan')) {
    return 'Main Stage · Swasana Lippo Kuningan';
  }
  if (lower.includes('tes minat')) return 'Zona Tes Minat & Bakat · Ruang Konseling';
  if (lower.includes('makan siang')) return 'Area Istirahat & Foyer Swasana Lippo Kuningan';
  return 'Area Booth Universitas · Swasana Lippo Kuningan';
}

export const DEFAULT_AGENDA_ITEMS: ManagedAgendaItem[] = AGENDA_DAYS.flatMap(
  (day) =>
    day.items.map((item, idx) => ({
      id: `${day.id}-${idx + 1}`,
      dayId: day.id,
      dateLabel: day.dateLabel,
      time: item.time,
      title: item.title,
      location: inferDefaultLocation(item.title),
      description: item.detail,
    }))
);

export const DEFAULT_REGISTRATIONS: RegistrationRecord[] = [
  {
    id: 'sample-1',
    registrationCode: 'EDU27-1042AB',
    fullName: 'Nadia Putri Pratama',
    email: 'nadia.pratama@gmail.com',
    whatsapp: '081234567890',
    category: 'Siswa SMA/SMK',
    institution: 'SMAN 8 Jakarta',
    days: ['Day 1 - Jumat 26 Feb'],
    totalPeople: 2,
    createdAt: '2 Des 2026, 09.15',
  },
  {
    id: 'sample-2',
    registrationCode: 'EDU27-2189CD',
    fullName: 'Budi Santoso',
    email: 'budi.santoso@yahoo.co.id',
    whatsapp: '081398765432',
    category: 'Orang Tua',
    institution: 'Orang Tua Siswa SMAN 70 Jakarta',
    days: ['Day 2 - Sabtu 27 Feb'],
    totalPeople: 3,
    createdAt: '2 Des 2026, 10.40',
  },
  {
    id: 'sample-3',
    registrationCode: 'EDU27-3571EF',
    fullName: 'Raka Wijaya Kusuma',
    email: 'raka.wijaya@smkn1jkt.sch.id',
    whatsapp: '085711223344',
    category: 'Siswa SMA/SMK',
    institution: 'SMKN 1 Jakarta',
    days: ['Day 1 - Jumat 26 Feb', 'Day 3 - Minggu 28 Feb'],
    totalPeople: 1,
    createdAt: '2 Des 2026, 13.05',
  },
  {
    id: 'sample-4',
    registrationCode: 'EDU27-4902GH',
    fullName: 'Siti Rahmawati, S.Pd',
    email: 'siti.bk@sman28jkt.sch.id',
    whatsapp: '081122334455',
    category: 'Guru BK',
    institution: 'SMAN 28 Jakarta',
    days: [
      'Day 1 - Jumat 26 Feb',
      'Day 2 - Sabtu 27 Feb',
      'Day 3 - Minggu 28 Feb',
    ],
    totalPeople: 5,
    createdAt: '2 Des 2026, 14.20',
  },
];

export const UNIVERSITIES: University[] = [
  // Perguruan Tinggi Negeri (15)
  { id: 'ptn-1', name: 'Universitas Indonesia', shortName: 'UI', category: 'PTN', city: 'Depok', boothCode: 'A01', domain: 'ui.ac.id' },
  { id: 'ptn-2', name: 'Universitas Negeri Jakarta', shortName: 'UNJ', category: 'PTN', city: 'Jakarta Timur', boothCode: 'A02', domain: 'unj.ac.id' },
  { id: 'ptn-3', name: 'Institut Pertanian Bogor', shortName: 'IPB', category: 'PTN', city: 'Bogor', boothCode: 'A03', domain: 'ipb.ac.id' },
  { id: 'ptn-4', name: 'Institut Teknologi Bandung', shortName: 'ITB', category: 'PTN', city: 'Bandung', boothCode: 'A04', domain: 'itb.ac.id' },
  { id: 'ptn-5', name: 'Universitas Gadjah Mada', shortName: 'UGM', category: 'PTN', city: 'Yogyakarta', boothCode: 'A05', domain: 'ugm.ac.id', logoUrl: '/assets/aistudio/ugm_79749b77.webp' },
  { id: 'ptn-6', name: 'Universitas Padjadjaran', shortName: 'UNPAD', category: 'PTN', city: 'Sumedang', boothCode: 'A06', domain: 'unpad.ac.id', logoUrl: '/assets/aistudio/unpad_e70cbc00.webp' },
  { id: 'ptn-7', name: 'Universitas Diponegoro', shortName: 'UNDIP', category: 'PTN', city: 'Semarang', boothCode: 'A07', domain: 'undip.ac.id' },
  { id: 'ptn-8', name: 'Universitas Brawijaya', shortName: 'UB', category: 'PTN', city: 'Malang', boothCode: 'A08', domain: 'ub.ac.id' },
  { id: 'ptn-9', name: 'Universitas Airlangga', shortName: 'UNAIR', category: 'PTN', city: 'Surabaya', boothCode: 'A09', domain: 'unair.ac.id' },
  { id: 'ptn-10', name: 'Institut Teknologi Sepuluh Nopember', shortName: 'ITS', category: 'PTN', city: 'Surabaya', boothCode: 'A10', domain: 'its.ac.id', logoUrl: '/assets/aistudio/its_c24ffa56.webp' },
  { id: 'ptn-11', name: 'Politeknik Negeri Jakarta', shortName: 'PNJ', category: 'PTN', city: 'Depok', boothCode: 'A11', domain: 'pnj.ac.id' },
  { id: 'ptn-12', name: 'Politeknik Negeri Bandung', shortName: 'POLBAN', category: 'PTN', city: 'Bandung', boothCode: 'A12', domain: 'polban.ac.id' },
  { id: 'ptn-13', name: 'Politeknik Negeri Media Kreatif', shortName: 'Polimedia', category: 'PTN', city: 'Jakarta Selatan', boothCode: 'A13', domain: 'polimedia.ac.id' },
  { id: 'ptn-14', name: 'Politeknik Negeri Bali', shortName: 'PNB', category: 'PTN', city: 'Badung', boothCode: 'A14', domain: 'pnb.ac.id' },
  { id: 'ptn-15', name: 'Politeknik Negeri Semarang', shortName: 'POLINES', category: 'PTN', city: 'Semarang', boothCode: 'A15', domain: 'polines.ac.id' },

  // Perguruan Tinggi Swasta (11)
  { id: 'pts-1', name: 'Universitas Bina Nusantara', shortName: 'BINUS', category: 'PTS', city: 'Jakarta', boothCode: 'B01', domain: 'binus.ac.id', logoUrl: '/assets/aistudio/binus_35fe0c13.webp' },
  { id: 'pts-2', name: 'Universitas Pelita Harapan', shortName: 'UPH', category: 'PTS', city: 'Tangerang', boothCode: 'B02', domain: 'uph.edu' },
  { id: 'pts-3', name: 'Universitas Trisakti', shortName: 'USAKTI', category: 'PTS', city: 'Jakarta Barat', boothCode: 'B03', domain: 'trisakti.ac.id' },
  { id: 'pts-4', name: 'Universitas Tarumanagara', shortName: 'UNTAR', category: 'PTS', city: 'Jakarta Barat', boothCode: 'B04', domain: 'untar.ac.id' },
  { id: 'pts-5', name: 'Universitas Gunadarma', shortName: 'UG', category: 'PTS', city: 'Depok', boothCode: 'B05', domain: 'gunadarma.ac.id' },
  { id: 'pts-6', name: 'Universitas Muhammadiyah Jakarta', shortName: 'UMJ', category: 'PTS', city: 'Tangerang Selatan', boothCode: 'B06', domain: 'umj.ac.id' },
  { id: 'pts-7', name: 'Universitas Muhammadiyah Yogyakarta', shortName: 'UMY', category: 'PTS', city: 'Yogyakarta', boothCode: 'B07', domain: 'umy.ac.id' },
  { id: 'pts-8', name: 'Universitas Islam Indonesia', shortName: 'UII', category: 'PTS', city: 'Yogyakarta', boothCode: 'B08', domain: 'uii.ac.id' },
  { id: 'pts-9', name: 'Telkom University', shortName: 'Tel-U', category: 'PTS', city: 'Bandung', boothCode: 'B09', domain: 'telkomuniversity.ac.id' },
  { id: 'pts-10', name: 'President University', shortName: 'PresUniv', category: 'PTS', city: 'Cikarang', boothCode: 'B10', domain: 'president.ac.id' },
  { id: 'pts-11', name: 'Universitas Prasetiya Mulya', shortName: 'Prasmul', category: 'PTS', city: 'BSD City', boothCode: 'B11', domain: 'prasetiyamulya.ac.id' },

  // Sekolah Kedinasan (4)
  { id: 'ked-1', name: 'Politeknik Keuangan Negara STAN', shortName: 'PKN STAN', category: 'Kedinasan', city: 'Tangerang Selatan', boothCode: 'C01', domain: 'pknstan.ac.id', logoUrl: '/assets/aistudio/stan_5bf97b5c.png' },
  { id: 'ked-2', name: 'Institut Pemerintahan Dalam Negeri', shortName: 'IPDN', category: 'Kedinasan', city: 'Sumedang', boothCode: 'C02', domain: 'ipdn.ac.id' },
  { id: 'ked-3', name: 'Politeknik Statistika STIS', shortName: 'STIS', category: 'Kedinasan', city: 'Jakarta Timur', boothCode: 'C03', domain: 'stis.ac.id' },
  { id: 'ked-4', name: 'Sekolah Tinggi Meteorologi Klimatologi dan Geofisika', shortName: 'STMKG', category: 'Kedinasan', city: 'Tangerang Selatan', boothCode: 'C04', domain: 'stmkg.ac.id' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Apakah tiket EDUNATION 2027 berbayar?',
    answer:
      'Tidak. Pengunjung dapat memasuki area EDUNATION 2027 secara gratis dengan melakukan pendaftaran terlebih dahulu.',
  },
  {
    id: 'faq-2',
    question: 'Kapan dan di mana EDUNATION 2027 diselenggarakan?',
    answer:
      'EDUNATION 2027 berlangsung pada 26–28 Februari 2027 di Swasana Lippo Kuningan, Jakarta Selatan.',
  },
  {
    id: 'faq-3',
    question: 'Pukul berapa acara berlangsung?',
    answer:
      'Acara berlangsung pukul 09.00–17.00 WIB setiap hari. Registrasi pengunjung dibuka mulai pukul 08.30 WIB.',
  },
  {
    id: 'faq-4',
    question: 'Siapa saja yang dapat mengunjungi EDUNATION 2027?',
    answer:
      'EDUNATION 2027 terbuka untuk siswa SMA/SMK/sederajat, lulusan yang sedang menjalani gap year, mahasiswa, orang tua, guru, serta masyarakat umum.',
  },
  {
    id: 'faq-5',
    question: 'Apakah pengunjung harus mendaftar secara online?',
    answer:
      'Pengunjung disarankan untuk mendaftar secara online agar proses masuk lebih mudah dan mendapatkan prioritas registrasi. Pendaftaran langsung di lokasi juga tersedia selama kapasitas masih mencukupi.',
  },
  {
    id: 'faq-6',
    question: 'Berapa orang yang dapat didaftarkan dalam satu formulir?',
    answer:
      'Setiap formulir pendaftaran dapat digunakan untuk maksimal 5 orang. Pastikan jumlah peserta diisi sesuai dengan kebutuhan.',
  },
  {
    id: 'faq-7',
    question: 'Bagaimana cara menuju lokasi dan apakah tersedia area parkir?',
    answer:
      'Pengunjung dapat menggunakan kendaraan pribadi, transportasi umum, maupun ojek daring. Area parkir motor dan mobil tersedia di lokasi dengan tarif mengikuti ketentuan pengelola gedung.',
  },
  {
    id: 'faq-8',
    question: 'Apa saja yang perlu dibawa saat berkunjung?',
    answer:
      'Pengunjung disarankan membawa bukti pendaftaran, baik berupa tangkapan layar maupun nama yang terdaftar, serta alat tulis dan daftar pertanyaan seputar pendidikan atau kampus impian.',
  },
  {
    id: 'faq-9',
    question: 'Apa yang dimaksud dengan Tes Minat dan Bakat?',
    answer:
      'Tes Minat dan Bakat merupakan kegiatan yang membantu pengunjung mengenali potensi, minat, serta kecenderungan kemampuan diri sebagai bahan pertimbangan dalam menentukan pilihan pendidikan dan karier.',
  },
  {
    id: 'faq-10',
    question: 'Bagaimana cara menghubungi EDUNATION 2027?',
    answer:
      'Pengunjung dapat menghubungi kami melalui email halo@edunationexpo.com, WhatsApp 0858-1037-7766, atau Instagram @edunationexpo.',
  },
];
