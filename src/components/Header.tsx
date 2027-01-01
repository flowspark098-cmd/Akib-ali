import React, { useState } from 'react';
import type { User } from '@supabase/supabase-js';
import {
  Menu,
  X,
  Plus,
  Settings,
  User as UserIcon,
  MessageCircle,
  LogIn,
  LogOut,
} from 'lucide-react';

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
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { num: '01.', line1: 'FORM', line2: 'ENGINE', id: 'engine', sectionId: 'engine' },
    { num: '02.', line1: 'CANVAS', line2: 'STUDIO', id: 'canvas', sectionId: 'engine' },
    { num: '03.', line1: 'LOCAL', line2: 'STACK', id: 'stack', sectionId: 'telemetry' },
    { num: '04.', line1: 'LIVE', line2: 'TELEMETRY', id: 'telemetry', sectionId: 'telemetry' },
    { num: '05.', line1: 'AGENCY', line2: '', id: 'agency', sectionId: 'agency' },
  ];

  const itemCls =
    'w-full px-3.5 py-[9px] text-left text-[13px] font-bold text-[#0F172A] hover:bg-[#EFF6FF] hover:text-[#1D56DB] flex items-center gap-2.5 transition-colors cursor-pointer whitespace-nowrap';

  const runAction = (action: () => void) => {
    setMenuOpen(false);
    action();
  };

  const handleLinkClick = (sectionId: string) => {
    setMenuOpen(false);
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
    <>
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/10"
        />
      )}

      <header className="sticky top-0 z-50 w-full bg-white border-b border-[#0F172A]/25 select-none">
        <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-3">
          {/* Far Left: Logo + Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('top')}
            className="flex items-center gap-2.5 shrink-0 cursor-pointer text-left group"
          >
            <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden shrink-0 block">
              <img
                src="/assets/aistudio/835102706_122121082125426474_1345048415319262704_n_be501be3.jpg"
                alt="Code Karigor"
                className="w-full h-full object-cover scale-[1.35] block"
              />
            </span>
            <span className="font-poster text-[15px] sm:text-[17px] font-bold uppercase tracking-[0.02em] text-[#0F172A] group-hover:text-[#1D56DB] transition-colors whitespace-nowrap">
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

          {/* Right: Sharp Royal Blue Menu Button + Hanging White Panel (Matches GeneratedPageTopBar) */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenConsultation}
              className="hidden sm:inline-flex items-center h-[34px] sm:h-[38px] px-3.5 sm:px-4 bg-white hover:bg-[#0F172A] text-[#0F172A] hover:text-white border border-[#0F172A] text-[12.5px] sm:text-[13px] font-bold rounded-none transition-colors cursor-pointer whitespace-nowrap"
            >
              ফ্রি শুরু করুন →
            </button>

            <div className="relative z-50 shrink-0">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-label={menuOpen ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'}
                className="h-[34px] sm:h-[38px] px-3 sm:px-4 bg-[#1D56DB] hover:bg-[#1746B5] text-white rounded-none border border-[#1D56DB] inline-flex items-center gap-2 text-[13px] sm:text-[14px] font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>মেনু</span>
                {menuOpen ? (
                  <X className="w-[17px] h-[17px] shrink-0" strokeWidth={2} />
                ) : (
                  <Menu className="w-[17px] h-[17px] shrink-0" strokeWidth={1.9} />
                )}
              </button>

              {menuOpen && (
                <div className="absolute right-0 top-full mt-[12px] sm:mt-[14px] w-[205px] sm:w-[215px] bg-white border border-[#334155] rounded-none shadow-[0_6px_20px_rgba(15,23,42,0.14)] py-1.5 z-50">
                  <button
                    type="button"
                    onClick={() => runAction(onOpenConsultation)}
                    className={itemCls}
                  >
                    <Plus className="w-4 h-4 text-[#1D56DB] shrink-0" strokeWidth={2} />
                    <span>ফ্রি শুরু করুন</span>
                  </button>

                  {onOpenOwnerAdmin && (
                    <button
                      type="button"
                      onClick={() => runAction(onOpenOwnerAdmin)}
                      className={itemCls}
                    >
                      <Settings className="w-4 h-4 text-[#475569] shrink-0" strokeWidth={1.8} />
                      <span>ওনার অ্যাডমিন</span>
                    </button>
                  )}

                  {onOpenProfile && (
                    <button
                      type="button"
                      onClick={() => runAction(onOpenProfile)}
                      className={itemCls}
                    >
                      <UserIcon className="w-4 h-4 text-[#475569] shrink-0" strokeWidth={1.8} />
                      <span>প্রোফাইল</span>
                    </button>
                  )}

                  {onOpenLiveChat && (
                    <button
                      type="button"
                      onClick={() => runAction(onOpenLiveChat)}
                      className={itemCls}
                    >
                      <MessageCircle className="w-4 h-4 text-[#1D56DB] shrink-0" strokeWidth={1.8} />
                      <span>লাইভ চ্যাট</span>
                    </button>
                  )}

                  <div className="my-1 border-t border-[#E2E8F0]" />

                  {authUser ? (
                    <button
                      type="button"
                      onClick={() => runAction(() => onSignOut?.())}
                      className={itemCls}
                    >
                      <LogOut className="w-4 h-4 text-[#475569] shrink-0" strokeWidth={1.8} />
                      <span>লগআউট</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        runAction(() => {
                          if (onOpenLogin) onOpenLogin();
                          else onNavigate('login');
                        })
                      }
                      className={itemCls}
                    >
                      <LogIn className="w-4 h-4 text-[#1D56DB] shrink-0" strokeWidth={1.8} />
                      <span>লগইন</span>
                    </button>
                  )}
                </div>
              )}
            </div>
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
      </header>
    </>
  );
};
