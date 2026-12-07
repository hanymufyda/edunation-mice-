import campusExpoThumb from '../assets/images/edunation_hero_expo_1796206042227.jpg';
import campusStudentsThumb from '../assets/images/hero_student_exploration_1796212548534.jpg';
import campusVenueThumb from '../assets/images/venue_swasana_ballroom_1796206043888.jpg';

export interface EducationNewsItem {
  id: string;
  sourceName: string;
  category: string;
  categoryEn: string;
  title: string;
  titleEn: string;
  summary: string;
  summaryEn: string;
  link: string;
  thumbnail: string;
  fallbackImage: string;
}

export const DEFAULT_CURATED_NEWS: EducationNewsItem[] = [
  {
    id: 'curated-1',
    sourceName: 'Puslapdik Kemendikdasmen',
    category: 'Tips Jurusan',
    categoryEn: 'Major Tips',
    title: 'Siap-Siap Kuliah, Jangan Salah Memilih Program Studi',
    titleEn: 'Get Ready for College: Do Not Choose the Wrong Study Program',
    summary:
      'Panduan lengkap memilih program studi kuliah mulai dari tes minat dan bakat, prospek karier masa depan, akreditasi kampus, hingga pertimbangan beasiswa.',
    summaryEn:
      'A complete guide to choosing a college study program, from interest and aptitude tests and future career prospects to campus accreditation and scholarship considerations.',
    link: 'https://puslapdik.kemendikdasmen.go.id/siap-siap-kuliah-jangan-salah-memilih-program-studi/',
    thumbnail: campusStudentsThumb,
    fallbackImage: campusStudentsThumb,
  },
  {
    id: 'curated-2',
    sourceName: 'Kemdiktisaintek',
    category: 'Info Beasiswa',
    categoryEn: 'Scholarship Info',
    title:
      'Portal Cari Beasiswa Nasional: Daftar Program Bantuan Kuliah D3, D4, dan S1',
    titleEn:
      "National Scholarship Search Portal: List of D3, D4, and Bachelor's Tuition Aid Programs",
    summary:
      'Telusuri berbagai program beasiswa pendidikan tinggi dalam negeri maupun bantuan biaya kuliah yang tersedia untuk calon mahasiswa baru.',
    summaryEn:
      'Explore domestic higher education scholarship programs and tuition financial aid opportunities available for incoming university students.',
    link: 'https://satubeasiswa.kemdiktisaintek.go.id/beasiswa',
    thumbnail: campusExpoThumb,
    fallbackImage: campusExpoThumb,
  },
  {
    id: 'curated-3',
    sourceName: 'EHEF Indonesia',
    category: 'Panduan Kampus',
    categoryEn: 'Campus Guide',
    title:
      'Tips Memilih Universitas yang Tepat Untukmu dan Persiapan Mendaftar Beasiswa',
    titleEn:
      'Tips for Choosing the Right University for You and Preparing Your Scholarship Application',
    summary:
      'Simak langkah penting dalam mengecek kualitas perguruan tinggi, lingkungan belajar, serta dokumen persiapan pendaftaran beasiswa.',
    summaryEn:
      'Learn essential steps to evaluate university quality, campus learning environments, and required documents for scholarship applications.',
    link: 'https://ehef.id/post/tips-memilih-universitas-yang-tepat-untukmu/id',
    thumbnail: campusVenueThumb,
    fallbackImage: campusVenueThumb,
  },
];

export function isValidHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
