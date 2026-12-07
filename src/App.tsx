import { useEffect, useState } from 'react';
import { LogOut, ShieldCheck } from 'lucide-react';
import { AuthorPinModal } from './components/AuthorPinModal';
import { Footer } from './components/Footer';
import { PageCornerOrnaments } from './components/HeroEducationIllustration';
import { Navbar } from './components/Navbar';
import { EventDataProvider } from './context/EventDataContext';
import { LanguageProvider } from './context/LanguageContext';
import { PageId, UniversityCategory } from './data/eventData';
import { AdminPage } from './pages/AdminPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { HomePage } from './pages/HomePage';
import { RegistrationPage } from './pages/RegistrationPage';
import { SpeakersAgendaPage } from './pages/SpeakersAgendaPage';
import { UniversitiesPage } from './pages/UniversitiesPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('beranda');
  const [universityFilter, setUniversityFilter] = useState<
    'Semua' | UniversityCategory
  >('Semua');
  const [isAuthorUnlocked, setIsAuthorUnlocked] = useState(false);
  const [isPinModalOpen, setIsPinModalOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('panitia') === 'true') {
      setIsPinModalOpen(true);
    }
  }, []);

  const handleNavigate = (
    page: PageId,
    filter?: 'Semua' | UniversityCategory
  ) => {
    if (page === 'pengelola' && !isAuthorUnlocked) {
      setIsPinModalOpen(true);
      return;
    }
    if (page === 'universitas') {
      setUniversityFilter(filter ?? 'Semua');
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSecretTrigger = () => {
    if (isAuthorUnlocked) {
      setCurrentPage('pengelola');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setIsPinModalOpen(true);
  };

  const handlePinSuccess = () => {
    setIsAuthorUnlocked(true);
    setIsPinModalOpen(false);
    setCurrentPage('pengelola');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExitAuthorMode = () => {
    setIsAuthorUnlocked(false);
    setIsPinModalOpen(false);
    setCurrentPage('beranda');
    const url = new URL(window.location.href);
    if (url.searchParams.has('panitia')) {
      url.searchParams.delete('panitia');
      const nextUrl = `${url.pathname}${url.search}${url.hash}`;
      window.history.replaceState({}, '', nextUrl);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <LanguageProvider>
      <EventDataProvider>
      <div className="relative min-h-screen flex flex-col bg-[#FDFBF7] text-[#334155] overflow-x-clip">
        <PageCornerOrnaments />
        <Navbar
          currentPage={currentPage}
          onNavigate={(page) => handleNavigate(page)}
        />

        <main className="relative z-10 flex-1">
          <div key={currentPage} className="animate-page-fade">
            {currentPage === 'beranda' && (
              <HomePage onNavigate={handleNavigate} />
            )}
            {currentPage === 'agenda' && (
              <SpeakersAgendaPage onNavigate={(page) => handleNavigate(page)} />
            )}
            {currentPage === 'universitas' && (
              <UniversitiesPage
                onNavigate={(page) => handleNavigate(page)}
                initialCategory={universityFilter}
              />
            )}
            {currentPage === 'pendaftaran' && <RegistrationPage />}
            {currentPage === 'faq' && (
              <FaqPage onNavigate={(page) => handleNavigate(page)} />
            )}
            {currentPage === 'kontak' && <ContactPage />}
            {currentPage === 'pengelola' && isAuthorUnlocked && (
              <AdminPage
                onNavigate={(page) => handleNavigate(page)}
                onExitAuthorMode={handleExitAuthorMode}
              />
            )}
          </div>
        </main>

        <div className="relative z-10">
          <Footer
            onNavigate={(page) => handleNavigate(page)}
            onSecretTrigger={handleSecretTrigger}
            topColor="#FDFBF7"
          />
        </div>

        {/* Floating quick bar only visible when panitia is already authenticated and previewing public pages */}
        {isAuthorUnlocked && currentPage !== 'pengelola' && (
          <div className="fixed bottom-4 right-4 z-40 flex flex-wrap items-center gap-2 rounded-2xl bg-[#1B365D] text-white px-4 py-2.5 border border-[#FFD166]/45 shadow-[0_18px_40px_-14px_rgba(27,54,93,0.5)]">
            <span className="text-xs font-semibold text-[#FFD166] mr-1">
              Mode Author Aktif
            </span>
            <button
              type="button"
              onClick={() => handleNavigate('pengelola')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/12 hover:bg-white/20 text-white text-xs font-semibold cursor-pointer transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#00A896]" />
              <span>Buka Author Tools</span>
            </button>
            <button
              type="button"
              onClick={handleExitAuthorMode}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFD166] hover:bg-[#ffc642] text-[#1B365D] text-xs font-bold cursor-pointer transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar dari Mode Author</span>
            </button>
          </div>
        )}

        <AuthorPinModal
          isOpen={isPinModalOpen}
          onClose={() => setIsPinModalOpen(false)}
          onSuccess={handlePinSuccess}
        />
      </div>
      </EventDataProvider>
    </LanguageProvider>
  );
}
