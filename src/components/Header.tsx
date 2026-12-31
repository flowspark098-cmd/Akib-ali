import React, { useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onOpenConsultation: () => void;
  authUser?: User | null;
  onOpenLogin?: () => void;
  onSignOut?: () => void;
  onOpenProfile?: () => void;
  onOpenLiveChat?: () => void;
  onOpenOwnerAdmin?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onOpenConsultation,
  authUser = null,
  onOpenLogin,
  onSignOut,
  onOpenProfile,
  onOpenLiveChat,
  onOpenOwnerAdmin,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { num: '01.', line1: 'FORM', line2: 'ENGINE', id: 'engine', sectionId: 'engine' },
    { num: '02.', line1: 'CANVAS', line2: 'STUDIO', id: 'canvas', sectionId: 'engine' },
    { num: '03.', line1: 'LOCAL', line2: 'STACK', id: 'stack', sectionId: 'telemetry' },
    { num: '04.', line1: 'LIVE', line2: 'TELEMETRY', id: 'telemetry', sectionId: 'telemetry' },
    { num: '05.', line1: 'AGENCY', line2: '', id: 'agency', sectionId: 'agency' },
  ];

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (currentPage === 'home') {
      if (sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    onNavigate('home');
    setTimeout(() => {
      if (sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 120);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-[#0F172A]/25">
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-3">
        {/* Far Left: Logo + Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('top')}
          className="flex items-center gap-2.5 shrink-0 cursor-pointer text-left"
        >
          <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden shrink-0 block">
            <img
              src="/assets/aistudio/835102706_122121082125426474_1345048415319262704_n_be501be3.jpg"
              alt="Code Karigor"
              className="w-full h-full object-cover scale-[1.35] block"
            />
          </span>
          <span className="font-poster text-[15px] sm:text-[17px] font-bold uppercase tracking-[0.02em] text-[#0F172A] whitespace-nowrap">
            CODE KARIGOR
          </span>
        </button>

        {/* Desktop 5-Item Numbered Nav */}
        <nav className="hidden md:flex items-center justify-center gap-5 lg:gap-7 flex-1 min-w-0">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleLinkClick(link.sectionId)}
              className="group flex items-baseline gap-1 cursor-pointer whitespace-nowrap"
            >
              <span className="font-mono text-[9.5px] font-bold text-[#1D56DB]">
                {link.num}
              </span>
              <span className="font-poster text-[11.5px] font-bold uppercase tracking-[0.025em] text-[#0F172A] group-hover:text-[#1D56DB] transition-colors">
                {link.line1}
              </span>
            </button>
          ))}
        </nav>

        {/* Right: Single Primary Action */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenConsultation}
            className="h-8 sm:h-9 px-3 sm:px-4 bg-[#1D56DB] hover:bg-[#0F172A] text-white text-[11.5px] sm:text-[12.5px] font-bold rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
          >
            ফ্রি শুরু করুন →
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-8 h-8 flex items-center justify-center text-[#0F172A] cursor-pointer"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Numbered Index Strip — keeps exact Swiss poster rhythm visible on phones */}
      <div className="md:hidden border-t border-[#0F172A]/10 bg-[#F8FAFC] overflow-x-auto no-scrollbar">
        <div className="flex items-stretch divide-x divide-[#0F172A]/10 w-max min-w-full">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleLinkClick(link.sectionId)}
              className="flex-1 px-3 py-1.5 flex items-baseline justify-center gap-1 whitespace-nowrap cursor-pointer hover:bg-white active:bg-[#EFF6FF] transition-colors"
            >
              <span className="font-mono text-[9px] font-bold text-[#1D56DB]">
                {link.num}
              </span>
              <span className="font-poster text-[10px] font-bold uppercase tracking-[0.02em] text-[#0F172A]">
                {link.line1}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Account/Actions Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-[#0F172A] px-4 py-3 space-y-2">
          <div className="space-y-1">
            {onOpenOwnerAdmin && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenOwnerAdmin();
                }}
                className="w-full py-2.5 px-3 bg-[#0F172A] text-white text-xs font-bold rounded-[2px] cursor-pointer"
              >
                ওনার অ্যাডমিন
              </button>
            )}
            {onOpenProfile && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenProfile();
                }}
                className="w-full py-2.5 px-3 border border-[#0F172A] text-[#0F172A] text-xs font-bold rounded-[2px] cursor-pointer"
              >
                প্রোফাইল
              </button>
            )}
            {onOpenLiveChat && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenLiveChat();
                }}
                className="w-full py-2.5 px-3 border border-[#1D56DB] text-[#1D56DB] text-xs font-bold rounded-[2px] cursor-pointer"
              >
                লাইভ চ্যাট
              </button>
            )}
            {authUser ? (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSignOut?.();
                }}
                className="w-full py-2.5 px-3 border border-[#CBD5E1] text-[#0F172A] text-xs font-bold rounded-[2px] cursor-pointer"
              >
                Log out
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenLogin) onOpenLogin();
                  else onNavigate('login');
                }}
                className="w-full py-2.5 px-3 bg-[#0F172A] text-white text-xs font-bold rounded-[2px] cursor-pointer"
              >
                Log in
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
