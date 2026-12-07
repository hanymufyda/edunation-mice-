import { ChangeEvent, FormEvent, useMemo, useRef, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  Edit3,
  ImagePlus,
  LogOut,
  MapPin,
  Mic,
  Newspaper,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { useEventData } from '../context/EventDataContext';
import { EducationNewsItem, isValidHttpUrl } from '../data/educationNews';
import { ManagedAgendaItem, PageId, Speaker } from '../data/eventData';
import { SafeImage } from '../components/SafeImage';
import { WaveDivider } from '../components/WaveDivider';

interface AdminPageProps {
  onNavigate: (page: PageId) => void;
  onExitAuthorMode: () => void;
}

type AdminTab = 'pendaftar' | 'agenda' | 'pembicara' | 'berita';

const DAY_PRESETS: Record<'day1' | 'day2' | 'day3', string> = {
  day1: 'Jumat, 26 Februari 2027',
  day2: 'Sabtu, 27 Februari 2027',
  day3: 'Minggu, 28 Februari 2027',
};

function escapeCsvCell(value: string | number): string {
  let str = String(value ?? '');
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  return `"${str.replace(/"/g, '""')}"`;
}

function isSafeImageSrc(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  return (
    trimmed.startsWith('/') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('data:image/')
  );
}

function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) {
        reject(new Error('File gambar tidak valid.'));
        return;
      }

      const img = new Image();
      img.onerror = () => reject(new Error('Format gambar tidak didukung.'));
      img.onload = () => {
        const maxSize = 720;
        let { width, height } = img;
        if (width > maxSize || height > maxSize) {
          if (width >= height) {
            height = Math.round((height * maxSize) / width);
            width = maxSize;
          } else {
            width = Math.round((width * maxSize) / height);
            height = maxSize;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.84));
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

export function AdminPage({ onNavigate, onExitAuthorMode }: AdminPageProps) {
  const {
    registrations,
    speakers,
    agendaItems,
    curatedNews,
    deleteRegistration,
    addSpeaker,
    updateSpeaker,
    deleteSpeaker,
    addAgendaItem,
    updateAgendaItem,
    deleteAgendaItem,
    updateCuratedNewsItem,
    resetCuratedNews,
    resetAllToDefault,
  } = useEventData();

  const [activeTab, setActiveTab] = useState<AdminTab>('pendaftar');
  const [confirmReset, setConfirmReset] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState('');

  // --- Curated News Edit State ---
  const [editingNewsId, setEditingNewsId] = useState<string | null>(null);
  const [newsSource, setNewsSource] = useState('');
  const [newsCategory, setNewsCategory] = useState('');
  const [newsCategoryEn, setNewsCategoryEn] = useState('');
  const [newsTitle, setNewsTitle] = useState('');
  const [newsTitleEn, setNewsTitleEn] = useState('');
  const [newsSummary, setNewsSummary] = useState('');
  const [newsSummaryEn, setNewsSummaryEn] = useState('');
  const [newsLink, setNewsLink] = useState('');
  const [newsThumbnail, setNewsThumbnail] = useState('');
  const [newsUploading, setNewsUploading] = useState(false);
  const [newsError, setNewsError] = useState('');
  const newsFileInputRef = useRef<HTMLInputElement>(null);

  // --- Pendaftar search & CSV export ---
  const [regSearch, setRegSearch] = useState('');

  const filteredRegistrations = useMemo(() => {
    const q = regSearch.trim().toLowerCase();
    if (!q) return registrations;
    return registrations.filter(
      (r) =>
        r.fullName.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.institution.toLowerCase().includes(q) ||
        r.registrationCode.toLowerCase().includes(q)
    );
  }, [registrations, regSearch]);

  const handleExportCsv = () => {
    if (filteredRegistrations.length === 0) {
      setFeedbackMsg('Tidak ada data pendaftar untuk diunduh.');
      return;
    }

    const headers = [
      'No',
      'Kode Registrasi',
      'Nama Lengkap',
      'Email',
      'Nomor WhatsApp',
      'Kategori',
      'Instansi / Sekolah',
      'Hari Kehadiran',
      'Jumlah Peserta',
      'Waktu Daftar',
    ];

    const rows = filteredRegistrations.map((row, idx) =>
      [
        idx + 1,
        row.registrationCode,
        row.fullName,
        row.email,
        row.whatsapp,
        row.category,
        row.institution,
        row.days.join(' | '),
        row.totalPeople,
        row.createdAt,
      ]
        .map(escapeCsvCell)
        .join(',')
    );

    const csvContent = `\uFEFF${[headers.map(escapeCsvCell).join(','), ...rows].join('\r\n')}`;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const dateStamp = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `Data-Pendaftar-EDUNATION-2027-${dateStamp}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setFeedbackMsg(
      `Berhasil mengunduh ${filteredRegistrations.length} data pendaftar ke file CSV (siap dibuka di Excel).`
    );
  };

  // --- Agenda CRUD state ---
  const [agendaDayFilter, setAgendaDayFilter] = useState<
    'semua' | 'day1' | 'day2' | 'day3'
  >('semua');
  const [editingAgendaId, setEditingAgendaId] = useState<string | null>(null);
  const [agendaTitle, setAgendaTitle] = useState('');
  const [agendaDayId, setAgendaDayId] = useState<'day1' | 'day2' | 'day3'>(
    'day1'
  );
  const [agendaDateLabel, setAgendaDateLabel] = useState(DAY_PRESETS.day1);
  const [agendaTime, setAgendaTime] = useState('');
  const [agendaLocation, setAgendaLocation] = useState('');
  const [agendaDesc, setAgendaDesc] = useState('');
  const [agendaError, setAgendaError] = useState('');

  const filteredAgenda = useMemo(() => {
    if (agendaDayFilter === 'semua') return agendaItems;
    return agendaItems.filter((a) => a.dayId === agendaDayFilter);
  }, [agendaItems, agendaDayFilter]);

  const resetAgendaForm = () => {
    setEditingAgendaId(null);
    setAgendaTitle('');
    setAgendaDayId('day1');
    setAgendaDateLabel(DAY_PRESETS.day1);
    setAgendaTime('');
    setAgendaLocation('');
    setAgendaDesc('');
    setAgendaError('');
  };

  const handleStartEditAgenda = (item: ManagedAgendaItem) => {
    setEditingAgendaId(item.id);
    setAgendaTitle(item.title);
    setAgendaDayId(item.dayId);
    setAgendaDateLabel(item.dateLabel);
    setAgendaTime(item.time);
    setAgendaLocation(item.location);
    setAgendaDesc(item.description);
    setAgendaError('');
    window.scrollTo({ top: 260, behavior: 'smooth' });
  };

  const handleAgendaSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      !agendaTitle.trim() ||
      !agendaDateLabel.trim() ||
      !agendaTime.trim() ||
      !agendaLocation.trim() ||
      !agendaDesc.trim()
    ) {
      setAgendaError(
        'Mohon lengkapi nama kegiatan, tanggal, waktu, lokasi, dan deskripsi.'
      );
      return;
    }

    if (editingAgendaId) {
      updateAgendaItem(editingAgendaId, {
        dayId: agendaDayId,
        dateLabel: agendaDateLabel.trim(),
        time: agendaTime.trim(),
        title: agendaTitle.trim(),
        location: agendaLocation.trim(),
        description: agendaDesc.trim(),
      });
      setFeedbackMsg(`Agenda "${agendaTitle.trim()}" berhasil diperbarui.`);
    } else {
      addAgendaItem({
        dayId: agendaDayId,
        dateLabel: agendaDateLabel.trim(),
        time: agendaTime.trim(),
        title: agendaTitle.trim(),
        location: agendaLocation.trim(),
        description: agendaDesc.trim(),
      });
      setFeedbackMsg(`Agenda baru "${agendaTitle.trim()}" berhasil ditambahkan.`);
    }
    resetAgendaForm();
  };

  // --- Speaker CRUD state ---
  const [editingSpeakerId, setEditingSpeakerId] = useState<string | null>(null);
  const [speakerName, setSpeakerName] = useState('');
  const [speakerRole, setSpeakerRole] = useState('');
  const [speakerDayLabel, setSpeakerDayLabel] = useState('');
  const [speakerSessionTitle, setSpeakerSessionTitle] = useState('');
  const [speakerBio, setSpeakerBio] = useState('');
  const [speakerImage, setSpeakerImage] = useState('');
  const [speakerUploading, setSpeakerUploading] = useState(false);
  const [speakerError, setSpeakerError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const resetSpeakerForm = () => {
    setEditingSpeakerId(null);
    setSpeakerName('');
    setSpeakerRole('');
    setSpeakerDayLabel('');
    setSpeakerSessionTitle('');
    setSpeakerBio('');
    setSpeakerImage('');
    setSpeakerError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleStartEditSpeaker = (speaker: Speaker) => {
    setEditingSpeakerId(speaker.id);
    setSpeakerName(speaker.name);
    setSpeakerRole(speaker.roleOrInstitution);
    setSpeakerDayLabel(speaker.dayLabel);
    setSpeakerSessionTitle(speaker.sessionTitle);
    setSpeakerBio(speaker.bio);
    setSpeakerImage(speaker.image);
    setSpeakerError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    window.scrollTo({ top: 260, behavior: 'smooth' });
  };

  const handlePhotoFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setSpeakerError('File harus berupa gambar (JPG, PNG, atau WebP).');
      return;
    }

    setSpeakerUploading(true);
    setSpeakerError('');
    try {
      const dataUrl = await compressImageToDataUrl(file);
      setSpeakerImage(dataUrl);
    } catch (err) {
      setSpeakerError(
        err instanceof Error ? err.message : 'Gagal memproses foto yang diunggah.'
      );
    } finally {
      setSpeakerUploading(false);
    }
  };

  const handleSpeakerSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!speakerName.trim() || !speakerRole.trim() || !speakerBio.trim()) {
      setSpeakerError(
        'Mohon lengkapi nama pengisi acara, jabatan/instansi, dan deskripsi singkat.'
      );
      return;
    }

    if (!isSafeImageSrc(speakerImage)) {
      setSpeakerError(
        'URL foto tidak valid. Gunakan tautan https://, path lokal /..., atau unggah file gambar.'
      );
      return;
    }

    if (editingSpeakerId) {
      updateSpeaker(editingSpeakerId, {
        name: speakerName.trim(),
        roleOrInstitution: speakerRole.trim(),
        dayLabel: speakerDayLabel.trim() || 'Pengisi Acara EDUNATION 2027',
        sessionTitle: speakerSessionTitle.trim() || 'Sesi Talkshow & Diskusi',
        bio: speakerBio.trim(),
        image: speakerImage.trim(),
      });
      setFeedbackMsg(
        `Data pengisi acara "${speakerName.trim()}" berhasil diperbarui.`
      );
    } else {
      addSpeaker({
        name: speakerName.trim(),
        roleOrInstitution: speakerRole.trim(),
        dayLabel: speakerDayLabel.trim() || 'Pengisi Acara EDUNATION 2027',
        sessionTitle: speakerSessionTitle.trim() || 'Sesi Talkshow & Diskusi',
        bio: speakerBio.trim(),
        image: speakerImage.trim(),
        accentColor: 'teal',
      });
      setFeedbackMsg(
        `Pengisi acara "${speakerName.trim()}" berhasil ditambahkan.`
      );
    }
    resetSpeakerForm();
  };

  // --- Curated News CRUD handlers ---
  const resetNewsForm = () => {
    setEditingNewsId(null);
    setNewsSource('');
    setNewsCategory('');
    setNewsCategoryEn('');
    setNewsTitle('');
    setNewsTitleEn('');
    setNewsSummary('');
    setNewsSummaryEn('');
    setNewsLink('');
    setNewsThumbnail('');
    setNewsError('');
    if (newsFileInputRef.current) {
      newsFileInputRef.current.value = '';
    }
  };

  const handleStartEditNews = (item: EducationNewsItem) => {
    setEditingNewsId(item.id);
    setNewsSource(item.sourceName);
    setNewsCategory(item.category);
    setNewsCategoryEn(item.categoryEn);
    setNewsTitle(item.title);
    setNewsTitleEn(item.titleEn);
    setNewsSummary(item.summary);
    setNewsSummaryEn(item.summaryEn);
    setNewsLink(item.link);
    setNewsThumbnail(item.thumbnail);
    setNewsError('');
    if (newsFileInputRef.current) {
      newsFileInputRef.current.value = '';
    }
    window.scrollTo({ top: 260, behavior: 'smooth' });
  };

  const handleNewsPhotoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setNewsError('File harus berupa gambar (JPG, PNG, atau WebP).');
      return;
    }

    setNewsUploading(true);
    setNewsError('');
    try {
      const dataUrl = await compressImageToDataUrl(file);
      setNewsThumbnail(dataUrl);
    } catch (err) {
      setNewsError(
        err instanceof Error ? err.message : 'Gagal memproses gambar yang diunggah.'
      );
    } finally {
      setNewsUploading(false);
    }
  };

  const handleNewsSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!editingNewsId) return;

    if (
      !newsSource.trim() ||
      !newsCategory.trim() ||
      !newsTitle.trim() ||
      !newsSummary.trim() ||
      !newsLink.trim()
    ) {
      setNewsError(
        'Mohon lengkapi Sumber Media, Kategori, Judul, Ringkasan, dan URL Tujuan.'
      );
      return;
    }

    if (!isValidHttpUrl(newsLink)) {
      setNewsError(
        'URL tujuan harus diawali dengan https:// atau http:// yang valid.'
      );
      return;
    }

    if (newsThumbnail && !isSafeImageSrc(newsThumbnail)) {
      setNewsError(
        'URL thumbnail tidak valid. Gunakan tautan https://, path lokal /..., atau unggah file gambar.'
      );
      return;
    }

    updateCuratedNewsItem(editingNewsId, {
      sourceName: newsSource.trim(),
      category: newsCategory.trim(),
      categoryEn: newsCategoryEn.trim() || newsCategory.trim(),
      title: newsTitle.trim(),
      titleEn: newsTitleEn.trim() || newsTitle.trim(),
      summary: newsSummary.trim(),
      summaryEn: newsSummaryEn.trim() || newsSummary.trim(),
      link: newsLink.trim(),
      thumbnail: newsThumbnail.trim(),
    });

    setFeedbackMsg(
      `Artikel "${newsTitle.trim()}" berhasil diperbarui dan langsung tampil di Beranda.`
    );
    resetNewsForm();
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-[#193653] text-white pt-12 pb-10 sm:pt-16 sm:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-[#D7EF78]">
              Author Tools · Mode Panitia Aktif
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl mt-2 leading-tight">
              Dashboard Author EDUNATION 2027
            </h1>
            <p className="mt-3 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
              Kelola jadwal agenda Day 1–3, data dan foto pengisi acara, serta
              lihat dan unduh data pendaftar ke CSV/Excel secara otomatis.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('beranda')}
              className="px-4 py-2.5 rounded-xl bg-white/12 hover:bg-white/20 border border-white/20 text-white font-semibold text-xs sm:text-sm cursor-pointer transition-colors whitespace-nowrap min-h-[44px]"
            >
              Lihat Website Publik
            </button>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-[#D7EF78] font-semibold text-xs sm:text-sm cursor-pointer transition-colors whitespace-nowrap min-h-[44px]"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset Data Awal</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetAllToDefault();
                    resetNewsForm();
                    setConfirmReset(false);
                    setFeedbackMsg(
                      'Seluruh data berhasil dikembalikan ke data awal.'
                    );
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#D7EF78] text-[#193653] font-bold text-xs cursor-pointer min-h-[44px]"
                >
                  Ya, Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-3.5 py-2.5 rounded-xl bg-white/15 text-white font-semibold text-xs cursor-pointer min-h-[44px]"
                >
                  Batal
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onExitAuthorMode}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D7EF78] hover:bg-[#cbe660] text-[#193653] font-bold text-xs sm:text-sm cursor-pointer transition-colors whitespace-nowrap min-h-[44px]"
            >
              <LogOut className="w-4 h-4" />
              <span>Keluar dari Mode Author</span>
            </button>
          </div>
        </div>
      </section>

      <WaveDivider topColor="#193653" bottomColor="#F5F2E8" variant="gentle" />

      <section className="bg-[#F5F2E8] py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Summary Stats Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            <div className="rounded-2xl bg-white border border-[#193653]/12 px-6 py-5 flex items-center justify-between shadow-[0_10px_28px_-18px_rgba(25,54,83,0.14)]">
              <div>
                <p className="text-xs font-semibold text-[#315B75]">
                  Total Pendaftar Tersimpan
                </p>
                <p className="font-display font-extrabold text-3xl text-[#193653] tabular-nums mt-1">
                  {registrations.length}
                </p>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-[#D7EF78] text-[#193653] flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-[#193653]/12 px-6 py-5 flex items-center justify-between shadow-[0_10px_28px_-18px_rgba(25,54,83,0.14)]">
              <div>
                <p className="text-xs font-semibold text-[#315B75]">
                  Jumlah Agenda & Program
                </p>
                <p className="font-display font-extrabold text-3xl text-[#193653] tabular-nums mt-1">
                  {agendaItems.length}
                </p>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-[#6AA99A]/18 text-[#193653] flex items-center justify-center">
                <Calendar className="w-5 h-5" />
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-[#193653]/12 px-6 py-5 flex items-center justify-between shadow-[0_10px_28px_-18px_rgba(25,54,83,0.14)]">
              <div>
                <p className="text-xs font-semibold text-[#315B75]">
                  Total Pengisi Acara
                </p>
                <p className="font-display font-extrabold text-3xl text-[#193653] tabular-nums mt-1">
                  {speakers.length}
                </p>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-[#193653] text-[#D7EF78] flex items-center justify-center">
                <Mic className="w-5 h-5" />
              </div>
            </div>
          </div>

          {feedbackMsg && (
            <div
              role="status"
              className="rounded-2xl bg-[#6AA99A]/14 border border-[#6AA99A]/40 px-5 py-3.5 flex items-center justify-between gap-4 text-sm text-[#193653]"
            >
              <div className="flex items-center gap-2.5 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-[#6AA99A] shrink-0" />
                <span>{feedbackMsg}</span>
              </div>
              <button
                type="button"
                onClick={() => setFeedbackMsg('')}
                aria-label="Tutup notifikasi"
                className="text-[#315B75] hover:text-[#193653] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Segmented Tabs */}
          <div
            role="tablist"
            aria-label="Menu Pengelola"
            className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-[#193653]/8 w-fit"
          >
            {[
              {
                id: 'pendaftar' as AdminTab,
                label: `Data Pendaftar (${registrations.length})`,
              },
              {
                id: 'agenda' as AdminTab,
                label: `Kelola Agenda (${agendaItems.length})`,
              },
              {
                id: 'pembicara' as AdminTab,
                label: `Kelola Pengisi Acara (${speakers.length})`,
              },
              {
                id: 'berita' as AdminTab,
                label: `Artikel Edukasi (${curatedNews.length})`,
              },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 sm:px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer transition-all duration-150 tabular-nums min-h-[42px] ${
                    active
                      ? 'bg-[#193653] text-[#D7EF78] shadow-sm'
                      : 'text-[#315B75] hover:text-[#193653]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* TAB 1: DATA PENDAFTAR */}
          {activeTab === 'pendaftar' && (
            <div className="rounded-3xl bg-white border border-[#193653]/12 overflow-hidden shadow-[0_12px_32px_-20px_rgba(25,54,83,0.16)]">
              <div className="px-6 sm:px-8 py-5 bg-[#EAE5D7] border-b border-[#193653]/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                  <h2 className="font-display font-bold text-xl text-[#193653]">
                    Tabel Data Pendaftar
                  </h2>
                  <p className="text-xs sm:text-sm text-[#315B75] mt-0.5">
                    Setiap pendaftaran baru dari Form Pendaftaran langsung muncul
                    dan dapat diunduh sebagai file CSV/Excel.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="relative w-full sm:w-64">
                    <Search className="w-4 h-4 text-[#315B75] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={regSearch}
                      onChange={(e) => setRegSearch(e.target.value)}
                      placeholder="Cari nama, email, instansi..."
                      aria-label="Cari pendaftar"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#193653]/15 text-sm text-[#193653] focus:outline-none focus:border-[#6AA99A]"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleExportCsv}
                    disabled={filteredRegistrations.length === 0}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#193653] hover:bg-[#315B75] disabled:opacity-45 disabled:cursor-not-allowed text-[#D7EF78] font-bold text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors min-h-[42px]"
                  >
                    <Download className="w-4 h-4" />
                    <span>Unduh CSV / Excel</span>
                  </button>
                </div>
              </div>

              {filteredRegistrations.length === 0 ? (
                <div className="p-10 text-center space-y-2">
                  <Users className="w-9 h-9 text-[#6AA99A] mx-auto" />
                  <p className="font-display font-bold text-base text-[#193653]">
                    Data Pendaftar Tidak Ditemukan
                  </p>
                  <p className="text-sm text-[#315B75]">
                    Silakan isi formulir pada halaman Pendaftaran atau ubah kata
                    kunci pencarian.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-[#193653]/12 text-xs font-semibold text-[#315B75] bg-[#F5F2E8]/70">
                        <th className="py-3.5 px-5 w-14">No.</th>
                        <th className="py-3.5 px-5">Nama</th>
                        <th className="py-3.5 px-5">Email</th>
                        <th className="py-3.5 px-5">Instansi / Sekolah</th>
                        <th className="py-3.5 px-5 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#193653]/10">
                      {filteredRegistrations.map((row, idx) => (
                        <tr key={row.id} className="hover:bg-[#F5F2E8]/40">
                          <td className="py-4 px-5 font-semibold text-[#315B75] tabular-nums">
                            {idx + 1}
                          </td>
                          <td className="py-4 px-5">
                            <div className="font-semibold text-[#193653]">
                              {row.fullName}
                            </div>
                            <div className="text-xs text-[#315B75]/75 tabular-nums">
                              {row.registrationCode} · {row.totalPeople} org
                            </div>
                          </td>
                          <td className="py-4 px-5 text-[#315B75]">
                            {row.email}
                          </td>
                          <td className="py-4 px-5">
                            <div className="font-semibold text-[#193653]">
                              {row.institution}
                            </div>
                            <div className="text-xs text-[#6AA99A] font-semibold">
                              {row.category}
                            </div>
                          </td>
                          <td className="py-4 px-5 text-right">
                            <button
                              type="button"
                              onClick={() => {
                                deleteRegistration(row.id);
                                setFeedbackMsg(
                                  `Data pendaftar "${row.fullName}" telah dihapus.`
                                );
                              }}
                              aria-label={`Hapus pendaftar ${row.fullName}`}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-red-200 text-red-700 hover:bg-red-50 text-xs font-semibold cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Hapus</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: KELOLA AGENDA & PROGRAM */}
          {activeTab === 'agenda' && (
            <div className="space-y-8">
              <form
                onSubmit={handleAgendaSubmit}
                className="rounded-3xl bg-white border border-[#193653]/12 p-6 sm:p-8 space-y-6 shadow-[0_12px_32px_-20px_rgba(25,54,83,0.16)]"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#193653]/10">
                  <div>
                    <h2 className="font-display font-bold text-xl text-[#193653]">
                      {editingAgendaId
                        ? 'Edit Data Agenda'
                        : 'Tambah Agenda / Program Baru'}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#315B75] mt-0.5">
                      Perubahan langsung tampil di halaman Pengisi Acara &
                      Agenda.
                    </p>
                  </div>
                  {editingAgendaId && (
                    <button
                      type="button"
                      onClick={resetAgendaForm}
                      className="self-start px-3.5 py-2 rounded-xl border border-[#193653]/20 text-xs font-semibold text-[#193653] cursor-pointer hover:bg-[#EAE5D7]"
                    >
                      Batal Edit
                    </button>
                  )}
                </div>

                {agendaError && (
                  <p className="text-xs font-semibold text-red-600">
                    {agendaError}
                  </p>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  <div className="space-y-1.5 md:col-span-2 lg:col-span-1">
                    <label
                      htmlFor="agenda-title"
                      className="block text-sm font-semibold text-[#193653]"
                    >
                      Nama Kegiatan *
                    </label>
                    <input
                      id="agenda-title"
                      type="text"
                      value={agendaTitle}
                      onChange={(e) => setAgendaTitle(e.target.value)}
                      placeholder="Contoh: Seminar Beasiswa LPDP"
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F2E8]/60 border border-[#193653]/18 text-sm text-[#193653] focus:outline-none focus:border-[#6AA99A]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="agenda-day"
                      className="block text-sm font-semibold text-[#193653]"
                    >
                      Kelompok Hari *
                    </label>
                    <select
                      id="agenda-day"
                      value={agendaDayId}
                      onChange={(e) => {
                        const val = e.target.value as 'day1' | 'day2' | 'day3';
                        setAgendaDayId(val);
                        setAgendaDateLabel(DAY_PRESETS[val]);
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F2E8]/60 border border-[#193653]/18 text-sm text-[#193653] focus:outline-none focus:border-[#6AA99A]"
                    >
                      <option value="day1">Day 1 (Jumat, 26 Feb 2027)</option>
                      <option value="day2">Day 2 (Sabtu, 27 Feb 2027)</option>
                      <option value="day3">Day 3 (Minggu, 28 Feb 2027)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="agenda-date-text"
                      className="block text-sm font-semibold text-[#193653]"
                    >
                      Tanggal *
                    </label>
                    <input
                      id="agenda-date-text"
                      type="text"
                      value={agendaDateLabel}
                      onChange={(e) => setAgendaDateLabel(e.target.value)}
                      placeholder="Jumat, 26 Februari 2027"
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F2E8]/60 border border-[#193653]/18 text-sm text-[#193653] focus:outline-none focus:border-[#6AA99A]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="agenda-time"
                      className="block text-sm font-semibold text-[#193653]"
                    >
                      Waktu *
                    </label>
                    <input
                      id="agenda-time"
                      type="text"
                      value={agendaTime}
                      onChange={(e) => setAgendaTime(e.target.value)}
                      placeholder="Contoh: 14.00 - 15.30"
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F2E8]/60 border border-[#193653]/18 text-sm text-[#193653] focus:outline-none focus:border-[#6AA99A]"
                    />
                  </div>

                  <div className="space-y-1.5 md:col-span-2">
                    <label
                      htmlFor="agenda-location"
                      className="block text-sm font-semibold text-[#193653]"
                    >
                      Lokasi *
                    </label>
                    <input
                      id="agenda-location"
                      type="text"
                      value={agendaLocation}
                      onChange={(e) => setAgendaLocation(e.target.value)}
                      placeholder="Contoh: Main Stage · Swasana Lippo Kuningan"
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F2E8]/60 border border-[#193653]/18 text-sm text-[#193653] focus:outline-none focus:border-[#6AA99A]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="agenda-desc"
                    className="block text-sm font-semibold text-[#193653]"
                  >
                    Deskripsi Kegiatan *
                  </label>
                  <textarea
                    id="agenda-desc"
                    rows={2}
                    value={agendaDesc}
                    onChange={(e) => setAgendaDesc(e.target.value)}
                    placeholder="Jelaskan pembicara, tujuan sesi, atau catatan penting peserta..."
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F2E8]/60 border border-[#193653]/18 text-sm text-[#193653] focus:outline-none focus:border-[#6AA99A]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#D7EF78] hover:bg-[#cbe660] text-[#193653] font-bold text-sm border border-[#193653]/15 cursor-pointer transition-colors min-h-[44px]"
                >
                  <Plus className="w-4 h-4" />
                  <span>
                    {editingAgendaId
                      ? 'Simpan Perubahan Agenda'
                      : 'Tambah Agenda'}
                  </span>
                </button>
              </form>

              <div className="rounded-3xl bg-white border border-[#193653]/12 overflow-hidden">
                <div className="px-6 sm:px-8 py-5 bg-[#EAE5D7] border-b border-[#193653]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <h3 className="font-display font-bold text-lg text-[#193653]">
                    Daftar Agenda & Program ({filteredAgenda.length})
                  </h3>

                  <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-white border border-[#193653]/10">
                    {(
                      [
                        { id: 'semua', label: 'Semua' },
                        { id: 'day1', label: 'Day 1' },
                        { id: 'day2', label: 'Day 2' },
                        { id: 'day3', label: 'Day 3' },
                      ] as const
                    ).map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setAgendaDayFilter(f.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                          agendaDayFilter === f.id
                            ? 'bg-[#193653] text-[#D7EF78]'
                            : 'text-[#315B75] hover:text-[#193653]'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="divide-y divide-[#193653]/10">
                  {filteredAgenda.map((item) => (
                    <div
                      key={item.id}
                      className="p-6 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-[#F5F2E8]/40"
                    >
                      <div className="space-y-1.5 flex-1">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold">
                          <span className="text-[#6AA99A] uppercase">
                            {item.dayId.replace('day', 'Day ')} ·{' '}
                            {item.dateLabel}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#193653] tabular-nums">
                            <Clock className="w-3.5 h-3.5 text-[#6AA99A]" />
                            {item.time} WIB
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#315B75]">
                            <MapPin className="w-3.5 h-3.5 text-[#6AA99A]" />
                            {item.location}
                          </span>
                        </div>
                        <h4 className="font-display font-bold text-base sm:text-lg text-[#193653]">
                          {item.title}
                        </h4>
                        <p className="text-sm text-[#315B75]">
                          {item.description}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleStartEditAgenda(item)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#193653]/20 text-[#193653] hover:bg-[#193653]/6 text-xs font-semibold cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            deleteAgendaItem(item.id);
                            if (editingAgendaId === item.id) resetAgendaForm();
                            setFeedbackMsg(`Agenda "${item.title}" dihapus.`);
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-red-200 text-red-700 hover:bg-red-50 text-xs font-semibold cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Hapus</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: KELOLA PENGISI ACARA */}
          {activeTab === 'pembicara' && (
            <div className="space-y-8">
              <form
                onSubmit={handleSpeakerSubmit}
                className="rounded-3xl bg-white border border-[#193653]/12 p-6 sm:p-8 space-y-6 shadow-[0_12px_32px_-20px_rgba(25,54,83,0.16)]"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#193653]/10">
                  <div>
                    <h2 className="font-display font-bold text-xl text-[#193653]">
                      {editingSpeakerId
                        ? 'Edit Data Pengisi Acara'
                        : 'Tambah Pengisi Acara Baru'}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#315B75] mt-0.5">
                      Perubahan langsung tampil di halaman Pengisi Acara &
                      Agenda.
                    </p>
                  </div>
                  {editingSpeakerId && (
                    <button
                      type="button"
                      onClick={resetSpeakerForm}
                      className="self-start px-3.5 py-2 rounded-xl border border-[#193653]/20 text-xs font-semibold text-[#193653] cursor-pointer hover:bg-[#EAE5D7]"
                    >
                      Batal Edit
                    </button>
                  )}
                </div>

                {speakerError && (
                  <p className="text-xs font-semibold text-red-600">
                    {speakerError}
                  </p>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="speaker-name"
                      className="block text-sm font-semibold text-[#193653]"
                    >
                      Nama Pengisi Acara *
                    </label>
                    <input
                      id="speaker-name"
                      type="text"
                      value={speakerName}
                      onChange={(e) => setSpeakerName(e.target.value)}
                      placeholder="Contoh: Dr. Rhenald Kasali"
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F2E8]/60 border border-[#193653]/18 text-sm text-[#193653] focus:outline-none focus:border-[#6AA99A]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="speaker-role"
                      className="block text-sm font-semibold text-[#193653]"
                    >
                      Jabatan / Instansi *
                    </label>
                    <input
                      id="speaker-role"
                      type="text"
                      value={speakerRole}
                      onChange={(e) => setSpeakerRole(e.target.value)}
                      placeholder="Contoh: Akademisi & Konsultan Pendidikan"
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F2E8]/60 border border-[#193653]/18 text-sm text-[#193653] focus:outline-none focus:border-[#6AA99A]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="speaker-day"
                      className="block text-sm font-semibold text-[#193653]"
                    >
                      Jadwal / Keterangan Hari
                    </label>
                    <input
                      id="speaker-day"
                      type="text"
                      value={speakerDayLabel}
                      onChange={(e) => setSpeakerDayLabel(e.target.value)}
                      placeholder="Contoh: Speaker Day 2 · Sabtu, 27 Feb 2027"
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F2E8]/60 border border-[#193653]/18 text-sm text-[#193653] focus:outline-none focus:border-[#6AA99A]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="speaker-session"
                      className="block text-sm font-semibold text-[#193653]"
                    >
                      Judul Sesi / Talkshow
                    </label>
                    <input
                      id="speaker-session"
                      type="text"
                      value={speakerSessionTitle}
                      onChange={(e) => setSpeakerSessionTitle(e.target.value)}
                      placeholder='Contoh: Talkshow "Strategi Lolos Kampus Impian"'
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F2E8]/60 border border-[#193653]/18 text-sm text-[#193653] focus:outline-none focus:border-[#6AA99A]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="speaker-bio"
                    className="block text-sm font-semibold text-[#193653]"
                  >
                    Deskripsi Singkat *
                  </label>
                  <textarea
                    id="speaker-bio"
                    rows={3}
                    value={speakerBio}
                    onChange={(e) => setSpeakerBio(e.target.value)}
                    placeholder="Profil singkat pengalaman, latar belakang, dan topik yang dibawakan..."
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F2E8]/60 border border-[#193653]/18 text-sm text-[#193653] focus:outline-none focus:border-[#6AA99A]"
                  />
                </div>

                {/* Foto Pembicara: URL atau Upload File */}
                <div className="rounded-2xl bg-[#F5F2E8]/70 border border-[#193653]/12 p-4 sm:p-5 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="block text-sm font-semibold text-[#193653]">
                        Foto Pengisi Acara (Opsional)
                      </span>
                      <p className="text-xs text-[#315B75]">
                        Tempel URL foto atau unggah file gambar baru langsung
                        dari perangkat.
                      </p>
                    </div>
                    {speakerImage && (
                      <button
                        type="button"
                        onClick={() => {
                          setSpeakerImage('');
                          if (fileInputRef.current) {
                            fileInputRef.current.value = '';
                          }
                        }}
                        className="self-start text-xs font-semibold text-red-700 hover:underline cursor-pointer"
                      >
                        Hapus Foto
                      </button>
                    )}
                  </div>

                  <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                    <div className="w-24 h-20 rounded-xl bg-white border border-[#193653]/15 overflow-hidden shrink-0 flex items-center justify-center">
                      {speakerImage && isSafeImageSrc(speakerImage) ? (
                        <SafeImage
                          src={speakerImage}
                          alt="Preview foto pembicara"
                          fallbackLabel={speakerName || 'Foto'}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <ImagePlus className="w-6 h-6 text-[#6AA99A]" />
                      )}
                    </div>

                    <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                      <div className="sm:col-span-7">
                        <label
                          htmlFor="speaker-image-url"
                          className="sr-only"
                        >
                          URL Foto Pembicara
                        </label>
                        <input
                          id="speaker-image-url"
                          type="text"
                          value={
                            speakerImage.startsWith('data:image/')
                              ? ''
                              : speakerImage
                          }
                          onChange={(e) => setSpeakerImage(e.target.value)}
                          placeholder={
                            speakerImage.startsWith('data:image/')
                              ? 'Foto baru terunggah dari perangkat'
                              : 'Tempel URL foto (https://... atau /assets/...)'
                          }
                          className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#193653]/18 text-sm text-[#193653] focus:outline-none focus:border-[#6AA99A]"
                        />
                      </div>

                      <div className="sm:col-span-5">
                        <input
                          ref={fileInputRef}
                          id="speaker-image-file"
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoFileChange}
                          className="hidden"
                        />
                        <label
                          htmlFor="speaker-image-file"
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#193653] hover:bg-[#315B75] text-white font-semibold text-xs sm:text-sm cursor-pointer transition-colors min-h-[42px]"
                        >
                          <Upload className="w-4 h-4 text-[#D7EF78]" />
                          <span>
                            {speakerUploading
                              ? 'Memproses...'
                              : 'Upload Foto Baru'}
                          </span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#D7EF78] hover:bg-[#cbe660] text-[#193653] font-bold text-sm border border-[#193653]/15 cursor-pointer transition-colors min-h-[44px]"
                >
                  <Plus className="w-4 h-4" />
                  <span>
                    {editingSpeakerId
                      ? 'Simpan Perubahan Pengisi Acara'
                      : 'Tambah Pengisi Acara'}
                  </span>
                </button>
              </form>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {speakers.map((speaker) => (
                  <article
                    key={speaker.id}
                    className="rounded-3xl bg-white border border-[#193653]/12 overflow-hidden flex flex-col justify-between shadow-[0_10px_28px_-18px_rgba(25,54,83,0.14)]"
                  >
                    <div>
                      <div className="h-44 w-full bg-[#EAE5D7] overflow-hidden">
                        {speaker.image ? (
                          <SafeImage
                            src={speaker.image}
                            alt={speaker.name}
                            fallbackLabel={speaker.name}
                            className="w-full h-full object-cover object-top"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#193653] via-[#315B75] to-[#6AA99A] text-white p-4 text-center">
                            <Mic className="w-8 h-8 text-[#D7EF78] mb-2" />
                            <span className="font-display font-bold text-sm">
                              {speaker.name}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="p-6 space-y-2">
                        <p className="text-xs font-semibold text-[#6AA99A]">
                          {speaker.dayLabel}
                        </p>
                        <h3 className="font-display font-bold text-xl text-[#193653]">
                          {speaker.name}
                        </h3>
                        <p className="text-xs font-semibold text-[#315B75]">
                          {speaker.roleOrInstitution}
                        </p>
                        <p className="font-display font-bold text-xs text-[#193653]">
                          {speaker.sessionTitle}
                        </p>
                        <p className="text-sm text-[#315B75] leading-relaxed pt-1">
                          {speaker.bio}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-3 border-t border-[#193653]/10 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleStartEditSpeaker(speaker)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#193653]/20 text-[#193653] hover:bg-[#193653]/6 text-xs font-semibold cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deleteSpeaker(speaker.id);
                          if (editingSpeakerId === speaker.id)
                            resetSpeakerForm();
                          setFeedbackMsg(
                            `Pengisi acara "${speaker.name}" dihapus.`
                          );
                        }}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-red-200 text-red-700 hover:bg-red-50 text-xs font-semibold cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Hapus</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: KELOLA ARTIKEL BERITA PENDIDIKAN TERKINI */}
          {activeTab === 'berita' && (
            <div className="space-y-8">
              {editingNewsId && (
                <form
                  onSubmit={handleNewsSubmit}
                  className="rounded-3xl bg-white border border-[#193653]/12 p-6 sm:p-8 space-y-6 shadow-[0_12px_32px_-20px_rgba(25,54,83,0.16)]"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#193653]/10">
                    <div>
                      <h2 className="font-display font-bold text-xl text-[#193653]">
                        Edit Artikel Kurasi Beranda
                      </h2>
                      <p className="text-xs sm:text-sm text-[#315B75] mt-0.5">
                        Perubahan langsung diperbarui pada kartu di bagian
                        &ldquo;Berita Pendidikan Terkini&rdquo;.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={resetNewsForm}
                      className="self-start px-3.5 py-2 rounded-xl border border-[#193653]/20 text-xs font-semibold text-[#193653] cursor-pointer hover:bg-[#EAE5D7]"
                    >
                      Batal Edit
                    </button>
                  </div>

                  {newsError && (
                    <p className="text-xs font-semibold text-red-600">
                      {newsError}
                    </p>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="news-source"
                        className="block text-sm font-semibold text-[#193653]"
                      >
                        Sumber Media *
                      </label>
                      <input
                        id="news-source"
                        type="text"
                        value={newsSource}
                        onChange={(e) => setNewsSource(e.target.value)}
                        placeholder="Contoh: Kemdiktisaintek"
                        className="w-full px-4 py-3 rounded-xl bg-[#F5F2E8]/60 border border-[#193653]/18 text-sm text-[#193653] focus:outline-none focus:border-[#6AA99A]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="news-category"
                        className="block text-sm font-semibold text-[#193653]"
                      >
                        Kategori Badge (ID) *
                      </label>
                      <input
                        id="news-category"
                        type="text"
                        value={newsCategory}
                        onChange={(e) => setNewsCategory(e.target.value)}
                        placeholder="Contoh: Info Beasiswa"
                        className="w-full px-4 py-3 rounded-xl bg-[#F5F2E8]/60 border border-[#193653]/18 text-sm text-[#193653] focus:outline-none focus:border-[#6AA99A]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="news-category-en"
                        className="block text-sm font-semibold text-[#193653]"
                      >
                        Kategori Badge (EN)
                      </label>
                      <input
                        id="news-category-en"
                        type="text"
                        value={newsCategoryEn}
                        onChange={(e) => setNewsCategoryEn(e.target.value)}
                        placeholder="Example: Scholarship Info"
                        className="w-full px-4 py-3 rounded-xl bg-[#F5F2E8]/60 border border-[#193653]/18 text-sm text-[#193653] focus:outline-none focus:border-[#6AA99A]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="news-title"
                        className="block text-sm font-semibold text-[#193653]"
                      >
                        Judul Artikel (ID) *
                      </label>
                      <input
                        id="news-title"
                        type="text"
                        value={newsTitle}
                        onChange={(e) => setNewsTitle(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#F5F2E8]/60 border border-[#193653]/18 text-sm text-[#193653] focus:outline-none focus:border-[#6AA99A]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="news-title-en"
                        className="block text-sm font-semibold text-[#193653]"
                      >
                        Judul Artikel (EN)
                      </label>
                      <input
                        id="news-title-en"
                        type="text"
                        value={newsTitleEn}
                        onChange={(e) => setNewsTitleEn(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#F5F2E8]/60 border border-[#193653]/18 text-sm text-[#193653] focus:outline-none focus:border-[#6AA99A]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="news-summary"
                        className="block text-sm font-semibold text-[#193653]"
                      >
                        Ringkasan (ID) *
                      </label>
                      <textarea
                        id="news-summary"
                        rows={2}
                        value={newsSummary}
                        onChange={(e) => setNewsSummary(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#F5F2E8]/60 border border-[#193653]/18 text-sm text-[#193653] focus:outline-none focus:border-[#6AA99A]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="news-summary-en"
                        className="block text-sm font-semibold text-[#193653]"
                      >
                        Ringkasan (EN)
                      </label>
                      <textarea
                        id="news-summary-en"
                        rows={2}
                        value={newsSummaryEn}
                        onChange={(e) => setNewsSummaryEn(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#F5F2E8]/60 border border-[#193653]/18 text-sm text-[#193653] focus:outline-none focus:border-[#6AA99A]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="news-link"
                      className="block text-sm font-semibold text-[#193653]"
                    >
                      URL Artikel Tujuan (Dibuka di Tab Baru) *
                    </label>
                    <input
                      id="news-link"
                      type="url"
                      value={newsLink}
                      onChange={(e) => setNewsLink(e.target.value)}
                      placeholder="https://..."
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F2E8]/60 border border-[#193653]/18 text-sm text-[#193653] focus:outline-none focus:border-[#6AA99A]"
                    />
                  </div>

                  {/* Thumbnail Upload / URL */}
                  <div className="rounded-2xl bg-[#F5F2E8]/70 border border-[#193653]/12 p-4 sm:p-5 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <span className="block text-sm font-semibold text-[#193653]">
                          Gambar Thumbnail Artikel
                        </span>
                        <p className="text-xs text-[#315B75]">
                          Tempel URL gambar atau unggah file gambar baru dari
                          perangkat.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                      <div className="w-28 h-20 rounded-xl bg-white border border-[#193653]/15 overflow-hidden shrink-0 flex items-center justify-center">
                        {newsThumbnail && isSafeImageSrc(newsThumbnail) ? (
                          <SafeImage
                            src={newsThumbnail}
                            alt="Preview thumbnail artikel"
                            fallbackLabel={newsSource || 'Artikel'}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <ImagePlus className="w-6 h-6 text-[#6AA99A]" />
                        )}
                      </div>

                      <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                        <div className="sm:col-span-7">
                          <label htmlFor="news-thumb-url" className="sr-only">
                            URL Thumbnail Artikel
                          </label>
                          <input
                            id="news-thumb-url"
                            type="text"
                            value={
                              newsThumbnail.startsWith('data:image/')
                                ? ''
                                : newsThumbnail
                            }
                            onChange={(e) => setNewsThumbnail(e.target.value)}
                            placeholder={
                              newsThumbnail.startsWith('data:image/')
                                ? 'Gambar baru terunggah dari perangkat'
                                : 'Tempel URL gambar (https://...)'
                            }
                            className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#193653]/18 text-sm text-[#193653] focus:outline-none focus:border-[#6AA99A]"
                          />
                        </div>

                        <div className="sm:col-span-5">
                          <input
                            ref={newsFileInputRef}
                            id="news-thumb-file"
                            type="file"
                            accept="image/*"
                            onChange={handleNewsPhotoUpload}
                            className="hidden"
                          />
                          <label
                            htmlFor="news-thumb-file"
                            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#193653] hover:bg-[#315B75] text-white font-semibold text-xs sm:text-sm cursor-pointer transition-colors min-h-[42px]"
                          >
                            <Upload className="w-4 h-4 text-[#D7EF78]" />
                            <span>
                              {newsUploading
                                ? 'Memproses...'
                                : 'Upload Thumbnail'}
                            </span>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#D7EF78] hover:bg-[#cbe660] text-[#193653] font-bold text-sm border border-[#193653]/15 cursor-pointer transition-colors min-h-[44px]"
                  >
                    <Newspaper className="w-4 h-4" />
                    <span>Simpan Perubahan Artikel</span>
                  </button>
                </form>
              )}

              <div className="rounded-3xl bg-white border border-[#193653]/12 overflow-hidden shadow-[0_12px_32px_-20px_rgba(25,54,83,0.16)]">
                <div className="px-6 sm:px-8 py-5 bg-[#EAE5D7] border-b border-[#193653]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="font-display font-bold text-xl text-[#193653]">
                      Daftar 3 Artikel Kurasi Beranda
                    </h2>
                    <p className="text-xs sm:text-sm text-[#315B75] mt-0.5">
                      Klik &ldquo;Edit&rdquo; pada salah satu kartu untuk
                      mengubah sumber, kategori, judul, ringkasan, atau tautan
                      artikel.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      resetCuratedNews();
                      resetNewsForm();
                      setFeedbackMsg(
                        'Ke-3 artikel edukasi kurasi dikembalikan ke data awal.'
                      );
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#F5F2E8] text-[#193653] font-semibold text-xs sm:text-sm border border-[#193653]/15 cursor-pointer transition-colors shrink-0 self-start sm:self-auto"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Reset 3 Artikel Default</span>
                  </button>
                </div>

                <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                  {curatedNews.map((item, idx) => (
                    <article
                      key={item.id}
                      className="rounded-3xl bg-[#F5F2E8]/60 border border-[#193653]/12 overflow-hidden flex flex-col justify-between"
                    >
                      <div>
                        <div className="h-40 w-full bg-[#EAE5D7] overflow-hidden">
                          <SafeImage
                            src={item.thumbnail || item.fallbackImage}
                            alt={item.title}
                            fallbackLabel={item.sourceName}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-5 space-y-2.5">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-bold text-[#6AA99A]">
                              Kartu {idx + 1} · {item.sourceName}
                            </span>
                            <span className="px-2 py-0.5 rounded-md bg-white border border-[#193653]/12 font-semibold text-[#193653]">
                              {item.category}
                            </span>
                          </div>
                          <h3 className="font-display font-bold text-base text-[#193653] leading-snug">
                            {item.title}
                          </h3>
                          <p className="text-xs text-[#315B75] leading-relaxed line-clamp-3">
                            {item.summary}
                          </p>
                          <p className="text-[11px] font-mono text-[#315B75]/80 truncate">
                            {item.link}
                          </p>
                        </div>
                      </div>

                      <div className="px-5 pb-5 pt-2">
                        <button
                          type="button"
                          onClick={() => handleStartEditNews(item)}
                          className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#193653] hover:bg-[#315B75] text-[#D7EF78] text-xs font-bold cursor-pointer transition-colors"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit Artikel {idx + 1}</span>
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
