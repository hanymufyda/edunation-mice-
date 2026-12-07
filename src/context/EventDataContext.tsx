import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';
import {
  DEFAULT_CURATED_NEWS,
  EducationNewsItem,
} from '../data/educationNews';
import {
  DEFAULT_AGENDA_ITEMS,
  DEFAULT_REGISTRATIONS,
  ManagedAgendaItem,
  RegistrationRecord,
  SPEAKERS,
  Speaker,
} from '../data/eventData';

const STORAGE_KEYS = {
  registrations: 'edunation_2027_registrations_v1',
  speakers: 'edunation_2027_speakers_v1',
  agenda: 'edunation_2027_agenda_v1',
  curatedNews: 'edunation_2027_curated_news_v1',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T) : fallback;
  } catch {
    return fallback;
  }
}

interface EventDataContextValue {
  registrations: RegistrationRecord[];
  speakers: Speaker[];
  agendaItems: ManagedAgendaItem[];
  curatedNews: EducationNewsItem[];
  addRegistration: (record: RegistrationRecord) => void;
  deleteRegistration: (id: string) => void;
  clearRegistrations: () => void;
  addSpeaker: (speaker: Omit<Speaker, 'id'>) => void;
  updateSpeaker: (id: string, updates: Partial<Speaker>) => void;
  deleteSpeaker: (id: string) => void;
  addAgendaItem: (item: Omit<ManagedAgendaItem, 'id'>) => void;
  updateAgendaItem: (id: string, updates: Partial<ManagedAgendaItem>) => void;
  deleteAgendaItem: (id: string) => void;
  updateCuratedNewsItem: (id: string, updates: Partial<EducationNewsItem>) => void;
  resetCuratedNews: () => void;
  resetAllToDefault: () => void;
}

const EventDataContext = createContext<EventDataContextValue | null>(null);

function loadSpeakersWithUpdatedPhotos(): Speaker[] {
  const stored = loadFromStorage<Speaker[]>(STORAGE_KEYS.speakers, SPEAKERS);
  const photoOverrides: Record<string, string> = {
    cania: '/assets/aistudio/cania_citra_fix_4a76bf9e.jpeg',
    abigail: '/assets/aistudio/abigail_fix_5a5e96de.jpeg',
    ferry: '/assets/aistudio/ferry_fix_ff2b459e.jpeg',
  };
  const legacyDefaultImages = new Set([
    '/assets/aistudio/cania_citta_44384f69.webp',
    '/assets/aistudio/abigail_2_65c452a2.png',
    '/assets/aistudio/ferry_a0145f74.jpg',
  ]);
  return stored.map((speaker) => {
    const override = photoOverrides[speaker.id];
    if (
      override &&
      (speaker.image.startsWith('/src/assets/images/speaker_') ||
        legacyDefaultImages.has(speaker.image))
    ) {
      return { ...speaker, image: override };
    }
    return speaker;
  });
}

function loadAgendaWithoutBallroom(): ManagedAgendaItem[] {
  const stored = loadFromStorage<ManagedAgendaItem[]>(
    STORAGE_KEYS.agenda,
    DEFAULT_AGENDA_ITEMS
  );
  return stored
    .filter((item) => {
      if (
        item.id === 'day1-8' &&
        item.title === 'Penutupan Edunation Day 1'
      ) {
        return false;
      }
      if (
        item.id === 'day2-7' &&
        item.title === 'Penutupan Edunation Day 2'
      ) {
        return false;
      }
      return true;
    })
    .map((item) => {
      let nextTime = item.time;
      let nextTitle = item.title;
      let nextDescription = item.description;

      if (
        (item.id === 'day1-1' || item.id === 'day2-1' || item.id === 'day3-1') &&
        item.time === '08.30 - 09.00'
      ) {
        nextTime = '08.30';
      }

      if (
        item.id === 'day1-6' &&
        item.title === 'Tes Minat Bakat Gratis Sesi 1'
      ) {
        nextTitle = 'Tes Minat Bakat Sesi 1';
      }

      if (
        item.id === 'day3-7' &&
        item.title === 'Penutupan Edunation Day 3'
      ) {
        nextTitle = 'Penutupan Resmi EDUNATION 2027';
        nextDescription = 'Selesai rangkaian acara 3 hari EDUNATION 2027';
      }

      return {
        ...item,
        time: nextTime,
        title: nextTitle,
        description: nextDescription,
        location: item.location
          .replace(/Swasana Lippo Kuningan Ballroom/gi, 'Swasana Lippo Kuningan')
          .replace(/Swasana Ballroom/gi, 'Swasana Lippo Kuningan')
          .replace(/Foyer Ballroom/gi, 'Foyer Swasana Lippo Kuningan')
          .replace(/\s*Ballroom\b/gi, ''),
      };
    });
}

function loadRegistrationsClean(): RegistrationRecord[] {
  const stored = loadFromStorage<
    Array<RegistrationRecord & { selectedEvent?: unknown }>
  >(STORAGE_KEYS.registrations, DEFAULT_REGISTRATIONS);
  return stored.map(({ selectedEvent: _removed, ...rest }) => rest);
}

function loadCuratedNews(): EducationNewsItem[] {
  const stored = loadFromStorage<EducationNewsItem[]>(
    STORAGE_KEYS.curatedNews,
    DEFAULT_CURATED_NEWS
  );
  if (stored.length === 0) return DEFAULT_CURATED_NEWS;
  return stored.slice(0, 3).map((item, idx) => {
    const def = DEFAULT_CURATED_NEWS[idx] || DEFAULT_CURATED_NEWS[0];
    if (
      item.id === 'curated-1' &&
      item.link.includes('fip.unesa.ac.id')
    ) {
      return def;
    }
    return {
      ...def,
      ...item,
      fallbackImage: def.fallbackImage,
      thumbnail: item.thumbnail || def.thumbnail,
    };
  });
}

export function EventDataProvider({ children }: { children: ReactNode }) {
  const [registrations, setRegistrations] = useState<RegistrationRecord[]>(() =>
    loadRegistrationsClean()
  );
  const [speakers, setSpeakers] = useState<Speaker[]>(() =>
    loadSpeakersWithUpdatedPhotos()
  );
  const [agendaItems, setAgendaItems] = useState<ManagedAgendaItem[]>(() =>
    loadAgendaWithoutBallroom()
  );
  const [curatedNews, setCuratedNews] = useState<EducationNewsItem[]>(() =>
    loadCuratedNews()
  );

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.registrations,
        JSON.stringify(registrations)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [registrations]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.speakers, JSON.stringify(speakers));
    } catch {
      // Ignore storage quota errors
    }
  }, [speakers]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.agenda, JSON.stringify(agendaItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [agendaItems]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.curatedNews, JSON.stringify(curatedNews));
    } catch {
      // Ignore storage quota errors
    }
  }, [curatedNews]);

  const addRegistration = (record: RegistrationRecord) => {
    setRegistrations((prev) => [record, ...prev]);
  };

  const deleteRegistration = (id: string) => {
    setRegistrations((prev) => prev.filter((item) => item.id !== id));
  };

  const clearRegistrations = () => {
    setRegistrations([]);
  };

  const addSpeaker = (speaker: Omit<Speaker, 'id'>) => {
    const newSpeaker: Speaker = {
      ...speaker,
      id: `speaker-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    };
    setSpeakers((prev) => [...prev, newSpeaker]);
  };

  const updateSpeaker = (id: string, updates: Partial<Speaker>) => {
    setSpeakers((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updates } : s))
    );
  };

  const deleteSpeaker = (id: string) => {
    setSpeakers((prev) => prev.filter((s) => s.id !== id));
  };

  const addAgendaItem = (item: Omit<ManagedAgendaItem, 'id'>) => {
    const newItem: ManagedAgendaItem = {
      ...item,
      id: `agenda-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    };
    setAgendaItems((prev) => [...prev, newItem]);
  };

  const updateAgendaItem = (
    id: string,
    updates: Partial<ManagedAgendaItem>
  ) => {
    setAgendaItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  };

  const deleteAgendaItem = (id: string) => {
    setAgendaItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateCuratedNewsItem = (
    id: string,
    updates: Partial<EducationNewsItem>
  ) => {
    setCuratedNews((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  };

  const resetCuratedNews = () => {
    setCuratedNews(DEFAULT_CURATED_NEWS);
  };

  const resetAllToDefault = () => {
    setRegistrations(DEFAULT_REGISTRATIONS);
    setSpeakers(SPEAKERS);
    setAgendaItems(DEFAULT_AGENDA_ITEMS);
    setCuratedNews(DEFAULT_CURATED_NEWS);
  };

  return (
    <EventDataContext.Provider
      value={{
        registrations,
        speakers,
        agendaItems,
        curatedNews,
        addRegistration,
        deleteRegistration,
        clearRegistrations,
        addSpeaker,
        updateSpeaker,
        deleteSpeaker,
        addAgendaItem,
        updateAgendaItem,
        deleteAgendaItem,
        updateCuratedNewsItem,
        resetCuratedNews,
        resetAllToDefault,
      }}
    >
      {children}
    </EventDataContext.Provider>
  );
}

export function useEventData() {
  const ctx = useContext(EventDataContext);
  if (!ctx) {
    throw new Error('useEventData must be used inside EventDataProvider');
  }
  return ctx;
}
