import React, { useState } from 'react';
import { UserCheck, Send, Menu, X, ChevronRight } from 'lucide-react';
import srmTrpLogo from '../assets/images/srm_trp_engineering_college_logo.png';

export type PageId =
  | 'home'
  | 'about'
  | 'program'
  | 'authors'
  | 'tracks'
  | 'speakers'
  | 'committees'
  | 'advisory'
  | 'registration'
  | 'travel'
  | 'contact';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenSubmitModal: () => void;
  onOpenRegisterModal: () => void;
}

interface NavItem {
  id: PageId;
  label: string;
  line1?: string;
  line2?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenSubmitModal,
  onOpenRegisterModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Exact structure and order matching the conference reference bar:
  // Home | About | Program | Instructions | Paper Submission | Keynote Speakers | Committees | Advisory Board | Registration | Plan Travel | Reach Us
  const navItems: NavItem[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'program', label: 'Program' },
    { id: 'authors', label: 'Instructions', line1: 'Instructions' },
    { id: 'tracks', label: 'Tracks', line1: 'Conference', line2: 'Tracks' },
    { id: 'speakers', label: 'Keynote Speakers', line1: 'Keynote', line2: 'Speakers' },
    { id: 'committees', label: 'Committees' },
    { id: 'advisory', label: 'Advisory Board', line1: 'Advisory', line2: 'Board' },
    { id: 'registration', label: 'Registration' },
    { id: 'travel', label: 'Plan Travel', line1: 'Plan', line2: 'Travel' },
    { id: 'contact', label: 'Reach Us', line1: 'Reach', line2: 'Us' },
  ];

  const handleSelectNav = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      {/* 1. Brand & Conference Header Bar */}
      <div className="border-b border-stone-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Original SRM TRP Engineering College Logo */}
            <button
              onClick={() => handleSelectNav('home')}
              className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-800 rounded py-1 group cursor-pointer"
              aria-label="SRM TRP Engineering College - Home"
            >
              <div className="flex items-center">
                <img
                  src={srmTrpLogo}
                  alt="SRM TRP Engineering College"
                  className="h-10 sm:h-12 md:h-13 w-auto max-w-[260px] sm:max-w-[340px] md:max-w-[400px] object-contain transition-transform group-hover:scale-[1.01]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </button>

            {/* Mobile Menu Toggle */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Standard Mobile Menu Bar Button (Visible on mobile/tablet, hidden on desktop) */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-md text-stone-700 hover:text-stone-900 hover:bg-stone-100 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-amber-800 cursor-pointer flex items-center gap-1.5 ml-1"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              >
                {mobileMenuOpen ? (
                  <>
                    <X className="w-5 h-5" />
                    <span className="text-xs font-medium hidden xs:inline">Close</span>
                  </>
                ) : (
                  <>
                    <Menu className="w-5 h-5" />
                    <span className="text-xs font-medium hidden xs:inline">Menu</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Desktop Horizontal Navbar (from reference image - Visible on Desktop lg+) */}
      <div className="hidden lg:block w-full bg-white border-b border-stone-200 shadow-[0_2px_4px_rgba(0,0,0,0.04)]">
        <div className="max-w-7xl mx-auto px-2 lg:px-6">
          <nav className="flex items-stretch justify-center h-[58px] overflow-x-auto scrollbar-none">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelectNav(item.id)}
                  className={`flex items-center justify-center px-4 xl:px-5 text-[14px] font-semibold tracking-normal transition-colors cursor-pointer text-center shrink-0 border-r border-stone-100 last:border-r-0 ${
                    isActive
                      ? 'bg-[#fbb03b] text-black font-bold shadow-xs'
                      : 'text-stone-900 hover:bg-stone-50 hover:text-black'
                  }`}
                >
                  {item.line2 ? (
                    <span className="flex flex-col items-center justify-center leading-tight">
                      <span>{item.line1}</span>
                      <span>{item.line2}</span>
                    </span>
                  ) : (
                    <span>{item.label}</span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* 3. Normal Mobile Menu Bar Dropdown (Visible when opened on Mobile/Tablet) */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-stone-200 bg-white shadow-xl animate-in slide-in-from-top-2 duration-150">
          <div className="px-4 py-3 bg-stone-50 border-b border-stone-100 flex items-center justify-between">
            <span className="text-xs font-semibold text-stone-600 uppercase tracking-wider">
              Navigation Menu
            </span>
          </div>

          <nav className="divide-y divide-stone-100 max-h-[calc(100vh-140px)] overflow-y-auto">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelectNav(item.id)}
                  className={`w-full flex items-center justify-between px-5 py-3 text-sm transition-colors text-left ${
                    isActive
                      ? 'bg-[#fbb03b] text-black font-bold'
                      : 'text-stone-800 hover:bg-stone-50'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight
                    className={`w-4 h-4 ${isActive ? 'text-black' : 'text-stone-400'}`}
                  />
                </button>
              );
            })}
          </nav>

          <div className="p-4 bg-stone-50 border-t border-stone-200 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSubmitModal();
              }}
              className="w-full py-2.5 px-4 text-xs font-semibold text-stone-800 bg-white hover:bg-stone-100 border border-stone-300 rounded flex items-center justify-center gap-2 shadow-2xs"
            >
              <Send className="w-3.5 h-3.5 text-stone-600" />
              <span>Submit Paper via CMT Portal</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRegisterModal();
              }}
              className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-amber-900 hover:bg-amber-950 rounded flex items-center justify-center gap-2 shadow-xs"
            >
              <UserCheck className="w-3.5 h-3.5 text-amber-300" />
              <span>Online Author & Delegate Registration</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
