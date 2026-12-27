/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar, PageId } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { AboutView } from './components/AboutView';
import { TracksView } from './components/TracksView';
import { AuthorsView } from './components/AuthorsView';
import { SpeakersView } from './components/SpeakersView';
import { ProgramView } from './components/ProgramView';
import { CommitteesView } from './components/CommitteesView';
import { AdvisoryBoardView } from './components/AdvisoryBoardView';
import { RegistrationView } from './components/RegistrationView';
import { TravelView } from './components/TravelView';
import { ContactView } from './components/ContactView';
import { SubmissionModal } from './components/SubmissionModal';
import { RegistrationModal } from './components/RegistrationModal';
import { CampusImageProvider } from './context/CampusImageContext';
import { ChevronUp, FileText, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [preselectedTrack, setPreselectedTrack] = useState<number | undefined>(undefined);
  const [preselectedCategory, setPreselectedCategory] = useState<string | undefined>(undefined);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scroll for back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSubmitModal = (trackNum?: number) => {
    setPreselectedTrack(trackNum);
    setIsSubmitModalOpen(true);
  };

  const handleOpenRegisterModal = (cat?: string) => {
    setPreselectedCategory(cat);
    setIsRegisterModalOpen(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <CampusImageProvider>
      <div className="min-h-screen flex flex-col bg-stone-50 text-stone-900 selection:bg-amber-100 selection:text-stone-900">
        {/* 1-Row 3-Zone Top Navigation Bar */}
        <Navbar
          currentPage={currentPage}
          onNavigate={handleNavigate}
          onOpenSubmitModal={() => handleOpenSubmitModal()}
          onOpenRegisterModal={() => handleOpenRegisterModal()}
        />

        {/* Main Page Content */}
        <main className="flex-1">
          {currentPage === 'home' && (
            <HomeView
              onNavigate={handleNavigate}
              onOpenSubmitModal={handleOpenSubmitModal}
              onOpenRegisterModal={() => handleOpenRegisterModal()}
            />
          )}

          {currentPage === 'about' && <AboutView />}

          {currentPage === 'tracks' && (
            <TracksView
              onOpenSubmitModal={handleOpenSubmitModal}
              onNavigateToAuthors={() => handleNavigate('authors')}
            />
          )}

          {currentPage === 'authors' && (
            <AuthorsView
              onOpenSubmitModal={() => handleOpenSubmitModal()}
              onNavigateToRegistration={() => handleNavigate('registration')}
              onOpenRegisterModal={() => handleOpenRegisterModal()}
            />
          )}

          {currentPage === 'speakers' && <SpeakersView />}

          {currentPage === 'program' && <ProgramView />}

          {currentPage === 'committees' && <CommitteesView />}

          {currentPage === 'advisory' && <AdvisoryBoardView />}

          {currentPage === 'registration' && (
            <RegistrationView onOpenRegisterModal={handleOpenRegisterModal} />
          )}

          {currentPage === 'travel' && <TravelView />}

          {currentPage === 'contact' && <ContactView />}
        </main>

        {/* Structured Multi-Column Conference Footer */}
        <Footer
          onNavigate={handleNavigate}
          onOpenSubmitModal={() => handleOpenSubmitModal()}
          onOpenRegisterModal={() => handleOpenRegisterModal()}
        />

        {/* Interactive Paper Submission Modal (Checklist + Direct CMT Gateway + Form + Status Tracker) */}
        <SubmissionModal
          isOpen={isSubmitModalOpen}
          onClose={() => setIsSubmitModalOpen(false)}
          preselectedTrack={preselectedTrack}
        />

        {/* Interactive Registration & Receipt Modal */}
        <RegistrationModal
          isOpen={isRegisterModalOpen}
          onClose={() => setIsRegisterModalOpen(false)}
          preselectedCategory={preselectedCategory}
        />

        {/* Floating Action Affordances */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-30 p-2.5 bg-stone-900/90 hover:bg-stone-950 text-white rounded-full shadow-lg border border-stone-700 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-500"
            aria-label="Scroll to top of page"
          >
            <ChevronUp className="w-5 h-5" />
          </button>
        )}
      </div>
    </CampusImageProvider>
  );
}
