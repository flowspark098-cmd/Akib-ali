import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

interface FooterProps {
  onOpenConsultation: () => void;
  onNavigate: (pageId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenConsultation, onNavigate }) => {
  const [lang, setLang] = useState<'BN' | 'EN'>('BN');

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<'BN' | 'EN'>).detail;
      if (detail === 'BN' || detail === 'EN') setLang(detail);
    };
    window.addEventListener('ck-lang-change', handler);
    return () => window.removeEventListener('ck-lang-change', handler);
  }, []);

  const handleSection = (sectionId: string) => {
    if (window.location.hash === '#home' || !window.location.hash) {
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
    <footer className="bg-white text-[#0F172A] border-t-[1.5px] border-[#0F172A]">
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        {/* Main Structured Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-0 py-10 sm:py-12">
          {/* Brand Column */}
          <div className="md:col-span-6 md:pr-10 md:border-r md:border-[#CBD5E1] space-y-4">
            <button
              type="button"
              onClick={() => handleSection('top')}
              className="flex items-center gap-3 cursor-pointer text-left shrink-0"
            >
              <span className="w-10 h-10 rounded-full overflow-hidden shrink-0 block">
                <img
                  src="/assets/aistudio/835102706_122121082125426474_1345048415319262704_n_be501be3.jpg"
                  alt="Code Karigor"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover scale-[1.35] block"
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-[18px] font-black uppercase tracking-[0.04em] text-[#0F172A] whitespace-nowrap">
                  CODE KARIGOR
                </span>
                <span className="text-[12px] font-bold text-[#475569] mt-1 leading-none whitespace-nowrap">
                  কোড কারিগর
                </span>
              </span>
            </button>

            <p className="text-[14px] leading-[1.6] text-[#475569] max-w-[38ch]">
              {lang === 'BN'
                ? 'বাংলাদেশের অনলাইন ব্যবসার জন্য দ্রুত ও পরিচ্ছন্ন ল্যান্ডিং পেজ স্টুডিও।'
                : 'Fast, clean landing page studio built for Bangladeshi online businesses.'}
            </p>
          </div>

          {/* Link Columns */}
          <div className="md:col-span-6 md:pl-10 grid grid-cols-2 gap-8">
            <div className="space-y-3">
              <h3 className="text-[12px] font-bold text-[#0F172A] uppercase tracking-[0.06em]">
                {lang === 'BN' ? 'প্ল্যাটফর্ম' : 'Platform'}
              </h3>
              <ul className="space-y-2.5 text-[14px] font-medium text-[#475569]">
                <li>
                  <button
                    type="button"
                    onClick={() => handleSection('engine')}
                    className="hover:text-[#1D56DB] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {lang === 'BN' ? 'পেজ ইঞ্জিন' : 'Page Engine'}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleSection('templates')}
                    className="hover:text-[#1D56DB] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {lang === 'BN' ? 'টেমপ্লেট' : 'Templates'}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleSection('agency')}
                    className="hover:text-[#1D56DB] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {lang === 'BN' ? 'এজেন্সি সেবা' : 'Agency'}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenConsultation}
                    className="hover:text-[#1D56DB] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {lang === 'BN' ? 'নতুন পেজ বানান' : 'Create Page'}
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-[12px] font-bold text-[#0F172A] uppercase tracking-[0.06em]">
                {lang === 'BN' ? 'সহায়তা ও নীতি' : 'Support & Legal'}
              </h3>
              <ul className="space-y-2.5 text-[14px] font-medium text-[#475569]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="hover:text-[#1D56DB] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {lang === 'BN' ? 'যোগাযোগ' : 'Contact'}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('privacy')}
                    className="hover:text-[#1D56DB] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {lang === 'BN' ? 'প্রাইভেসি পলিসি' : 'Privacy Policy'}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('terms')}
                    className="hover:text-[#1D56DB] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {lang === 'BN' ? 'শর্তাবলি' : 'Terms of Service'}
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back-to-Top Row */}
        <div className="border-t border-[#CBD5E1] py-5 flex items-center justify-between gap-4">
          <p className="text-[12.5px] font-medium text-[#475569] whitespace-nowrap">
            © {new Date().getFullYear()} Code Karigor
          </p>

          <button
            type="button"
            onClick={() => handleSection('top')}
            className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#0F172A] hover:text-[#1D56DB] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>{lang === 'BN' ? 'উপরে যান' : 'Back to top'}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Signature Bottom Royal-Blue Blueprint Rule */}
      <div className="h-[5px] w-full bg-[#1D56DB]" />
    </footer>
  );
};
