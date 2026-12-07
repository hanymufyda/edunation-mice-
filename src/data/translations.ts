import { Language } from '../context/LanguageContext';

export const EN_ADVANTAGES: Record<
  string,
  { title: string; description: string }
> = {
  '01 · EXPLORE': {
    title: '30 Institutions, Diverse Choices',
    description:
      'Get to know various State Universities (PTN), Private Universities (PTS), and Civil Service Colleges. Find the educational path that best matches your aspirations.',
  },
  '02 · DISCOVER': {
    title: 'Direct Access to Information',
    description:
      'Find out about study programs, admission pathways, and scholarship opportunities through direct consultations with institution representatives.',
  },
  '03 · EXPERIENCE': {
    title: 'A More Memorable Experience',
    description:
      'Enjoy inspiring talk shows, free interest and aptitude tests, and interactive activities that open up new perspectives.',
  },
};

export const EN_HIGHLIGHTS: Record<string, { title: string; detail: string }> = {
  'Ngobrol Langsung Bareng Kampus': {
    title: 'Chat Directly with Campuses',
    detail:
      'Still unsure about choosing a major or curious about college life? Come chat directly with university representatives and learn more about your dream campuses!',
  },
  'Kenali Potensimu, Temukan Arahmu!': {
    title: 'Know Your Potential, Find Your Direction!',
    detail:
      'Curious about your hidden strengths? Join our free interest and aptitude test to uncover your talents and find the study field that suits you best!',
  },
  '3 Hari Penuh Inspirasi!': {
    title: '3 Days Full of Inspiration!',
    detail:
      'Ready for fresh insights? Join exciting talk shows with inspiring speakers, hear their journeys, and gain new perspectives on education and your future!',
  },
  'Kampus Impianmu, Yuk Kenalan!': {
    title: 'Meet Your Dream Campuses!',
    detail:
      'So many options await your exploration! Visit PTN, PTS, and Civil Service College booths, get to know each institution up close, and discover the right fit for you!',
  },
  'Beasiswa? Yuk, Cari Tahu!': {
    title: 'Scholarships? Let’s Find Out!',
    detail:
      'Dreaming of studying on a scholarship? Explore the various programs available, understand the requirements, and pick up practical tips to prepare your application!',
  },
};

export const EN_SPEAKERS: Record<
  string,
  {
    roleOrInstitution: string;
    dayLabel: string;
    sessionTitle: string;
    bio: string;
  }
> = {
  cania: {
    roleOrInstitution: 'Education Expert & Co-Founder of Malaka Project',
    dayLabel: 'Speaker Day 1 · Friday, Feb 26, 2027',
    sessionTitle: 'Talk Show "Choosing Your Major Without Doubt"',
    bio: 'An Indonesian education specialist and author focusing on critical thinking, national education analysis, and scientific literacy. Co-founder of Malaka Project and author of the book "Makanya, Mikir!".',
  },
  abigail: {
    roleOrInstitution: 'Education Expert & Public Communicator',
    dayLabel: 'Speaker Day 2 · Saturday, Feb 27, 2027',
    sessionTitle: 'Parent Talk Show "Choosing the Right Campus for Your Child"',
    bio: 'An Indonesian education advocate dedicated to creating critical dialogue spaces for young generations with an approachable, clear, and credible perspective.',
  },
  ferry: {
    roleOrInstitution: 'Content Creator, Education Expert & Founder of Malaka Project',
    dayLabel: 'Speaker Day 3 · Sunday, Feb 28, 2027',
    sessionTitle: 'Talk Show "From Campus to Career"',
    bio: 'A content creator, education commentator, and public speaker widely recognized for insights on education, finance, philosophy, and society, as well as founder of Malaka Project.',
  },
};

export const EN_SUPPORTING_PROGRAMS: Record<
  string,
  { title: string; description: string; organizer: string }
> = {
  'right-major': {
    title: 'Choosing the Right Major',
    description:
      'Educational seminar on selecting a university major aligned with your interests, strengths, and future career outlook.',
    organizer: 'Education Counselors & Academic Consultants',
  },
  'find-passion': {
    title: 'Find Your Passion, Shape Your Future',
    description:
      'Interest and aptitude testing sessions to help visitors identify their potential, personality, and ideal fields of study.',
    organizer: 'Tes Bakat Indonesia',
  },
  scholarship: {
    title: 'Scholarship & Study Opportunities',
    description:
      'Guidance on scholarship opportunities, registration requirements, selection stages, and practical tips for securing funding.',
    organizer: 'Kemdiktisaintek & Scholarship Partner Universities',
  },
};

export const EN_AGENDA_DAYS: Record<
  'day1' | 'day2' | 'day3',
  { label: string; dateLabel: string; theme: string }
> = {
  day1: {
    label: 'Day 1',
    dateLabel: 'Friday, February 26, 2027',
    theme: 'Grand Opening & Talk Show "Choosing Your Major Without Doubt"',
  },
  day2: {
    label: 'Day 2',
    dateLabel: 'Saturday, February 27, 2027',
    theme: 'Parent Talk Show "Choosing the Right Campus for Your Child"',
  },
  day3: {
    label: 'Day 3',
    dateLabel: 'Sunday, February 28, 2027',
    theme: 'Talk Show "From Campus to Career"',
  },
};

export const EN_DEFAULT_AGENDA_ITEMS: Record<
  string,
  { dateLabel: string; title: string; location: string; description: string }
> = {
  'day1-1': {
    dateLabel: 'Friday, February 26, 2027',
    title: 'Participant Registration Opens',
    location: 'Registration Desk · Lobby Swasana Lippo Kuningan',
    description: 'Open gate for all ticket categories',
  },
  'day1-2': {
    dateLabel: 'Friday, February 26, 2027',
    title: 'Official Opening of EDUNATION 2027',
    location: 'Main Stage · Swasana Lippo Kuningan',
    description: 'Project Manager of EDUNATION 2027',
  },
  'day1-3': {
    dateLabel: 'Friday, February 26, 2027',
    title: 'Campus Exhibition & Study Program Consultation Opens',
    location: 'University Booth Area · Swasana Lippo Kuningan',
    description: 'All participating universities open their booths',
  },
  'day1-4': {
    dateLabel: 'Friday, February 26, 2027',
    title: 'Talk Show "Choosing Your Major Without Doubt" with Cania Citta',
    location: 'Main Stage · Swasana Lippo Kuningan',
    description: 'Speaker & Moderator',
  },
  'day1-5': {
    dateLabel: 'Friday, February 26, 2027',
    title: 'Lunch Break',
    location: 'Rest Area & Foyer Swasana Lippo Kuningan',
    description: 'Midday break between morning and afternoon sessions',
  },
  'day1-6': {
    dateLabel: 'Friday, February 26, 2027',
    title: 'Free Interest & Aptitude Test Session 1',
    location: 'Aptitude Test Zone · Counseling Room',
    description: 'Tes Bakat Indonesia',
  },
  'day1-7': {
    dateLabel: 'Friday, February 26, 2027',
    title: 'Scholarship Consultation at Every Booth',
    location: 'University Booth Area · Swasana Lippo Kuningan',
    description: 'Kemdiktisaintek & Universities',
  },
  'day1-8': {
    dateLabel: 'Friday, February 26, 2027',
    title: 'Closing of EDUNATION Day 1',
    location: 'Main Stage · Swasana Lippo Kuningan',
    description: 'End of Day 1 program series',
  },
  'day2-1': {
    dateLabel: 'Saturday, February 27, 2027',
    title: 'Participant Registration Opens',
    location: 'Registration Desk · Lobby Swasana Lippo Kuningan',
    description: 'Open gate for all ticket categories',
  },
  'day2-2': {
    dateLabel: 'Saturday, February 27, 2027',
    title: 'Campus Exhibition & Study Program Consultation Opens',
    location: 'University Booth Area · Swasana Lippo Kuningan',
    description: 'Project Manager of EDUNATION 2027',
  },
  'day2-3': {
    dateLabel: 'Saturday, February 27, 2027',
    title: 'Parent Talk Show "Choosing the Right Campus for Your Child" with Abigail Limuria',
    location: 'Main Stage · Swasana Lippo Kuningan',
    description: 'Speaker & Moderator',
  },
  'day2-4': {
    dateLabel: 'Saturday, February 27, 2027',
    title: 'Lunch Break',
    location: 'Rest Area & Foyer Swasana Lippo Kuningan',
    description: 'Midday break between morning and afternoon sessions',
  },
  'day2-5': {
    dateLabel: 'Saturday, February 27, 2027',
    title: 'Interest & Aptitude Test Session 2',
    location: 'Aptitude Test Zone · Counseling Room',
    description: 'Tes Bakat Indonesia',
  },
  'day2-6': {
    dateLabel: 'Saturday, February 27, 2027',
    title: 'Scholarship Consultation at Every Booth',
    location: 'University Booth Area · Swasana Lippo Kuningan',
    description: 'Kemdiktisaintek & Universities',
  },
  'day2-7': {
    dateLabel: 'Saturday, February 27, 2027',
    title: 'Closing of EDUNATION Day 2',
    location: 'Main Stage · Swasana Lippo Kuningan',
    description: 'End of Day 2 program series',
  },
  'day3-1': {
    dateLabel: 'Sunday, February 28, 2027',
    title: 'Participant Registration Opens',
    location: 'Registration Desk · Lobby Swasana Lippo Kuningan',
    description: 'Open gate for all ticket categories',
  },
  'day3-2': {
    dateLabel: 'Sunday, February 28, 2027',
    title: 'Campus Exhibition & Study Program Consultation Opens',
    location: 'University Booth Area · Swasana Lippo Kuningan',
    description: 'Project Manager of EDUNATION 2027',
  },
  'day3-3': {
    dateLabel: 'Sunday, February 28, 2027',
    title: 'Talk Show "From Campus to Career" with Ferry Irwandi',
    location: 'Main Stage · Swasana Lippo Kuningan',
    description: 'Speaker & Moderator',
  },
  'day3-4': {
    dateLabel: 'Sunday, February 28, 2027',
    title: 'Lunch Break',
    location: 'Rest Area & Foyer Swasana Lippo Kuningan',
    description: 'Midday break between morning and afternoon sessions',
  },
  'day3-5': {
    dateLabel: 'Sunday, February 28, 2027',
    title: 'Interest & Aptitude Test Session 3',
    location: 'Aptitude Test Zone · Counseling Room',
    description: 'Tes Bakat Indonesia',
  },
  'day3-6': {
    dateLabel: 'Sunday, February 28, 2027',
    title: 'Scholarship Consultation at Every Booth',
    location: 'University Booth Area · Swasana Lippo Kuningan',
    description: 'Kemdiktisaintek & Universities',
  },
  'day3-7': {
    dateLabel: 'Sunday, February 28, 2027',
    title: 'Closing Ceremony of EDUNATION 2027',
    location: 'Main Stage · Swasana Lippo Kuningan',
    description: 'Official closing of EDUNATION 2027',
  },
};

export const EN_FAQ_ITEMS: Record<
  string,
  { question: string; answer: string }
> = {
  'faq-1': {
    question: 'Is there a ticket fee for EDUNATION 2027?',
    answer:
      'No. Visitors can enter the EDUNATION 2027 area for free by registering in advance.',
  },
  'faq-2': {
    question: 'When and where will EDUNATION 2027 be held?',
    answer:
      'EDUNATION 2027 takes place from February 26–28, 2027 at Swasana Lippo Kuningan, South Jakarta.',
  },
  'faq-3': {
    question: 'What time does the event take place?',
    answer:
      'The event runs from 09:00–17:00 WIB each day. Visitor registration opens starting at 08:30 WIB.',
  },
  'faq-4': {
    question: 'Who can visit EDUNATION 2027?',
    answer:
      'EDUNATION 2027 is open to high school/vocational students, gap year graduates, university students, parents, teachers, and the general public.',
  },
  'faq-5': {
    question: 'Do visitors need to register online?',
    answer:
      'Visitors are encouraged to register online for smoother entry and registration priority. On-site registration is also available while venue capacity lasts.',
  },
  'faq-6': {
    question: 'How many people can be registered in one form?',
    answer:
      'Each registration form can cover up to 5 people. Please make sure the number of participants is filled in as needed.',
  },
  'faq-7': {
    question: 'How do I get to the venue and is parking available?',
    answer:
      'Visitors can travel by private vehicle, public transportation, or ride-hailing services. Motorcycle and car parking areas are available on-site at rates set by the building management.',
  },
  'faq-8': {
    question: 'What should I bring when visiting?',
    answer:
      'Visitors are advised to bring proof of registration—either a screenshot or their registered name—along with stationery and a list of questions about education or their dream campuses.',
  },
  'faq-9': {
    question: 'What is the Interest and Aptitude Test?',
    answer:
      'The Interest and Aptitude Test is an activity that helps visitors discover their potential, interests, and natural strengths as a guide in deciding on education and career paths.',
  },
  'faq-10': {
    question: 'How can I contact EDUNATION 2027?',
    answer:
      'Visitors can reach us via email at halo@edunationexpo.com, WhatsApp at 0858-1037-7766, or Instagram @edunationexpo.',
  },
};

export function translateAgendaLocation(
  location: string,
  language: Language
): string {
  if (language === 'id') return location;
  return location
    .replace('Meja Registrasi · Lobby', 'Registration Desk · Lobby')
    .replace('Zona Tes Minat & Bakat · Ruang Konseling', 'Aptitude Test Zone · Counseling Room')
    .replace('Area Istirahat & Foyer', 'Rest Area & Foyer')
    .replace('Area Booth Universitas', 'University Booth Area');
}
