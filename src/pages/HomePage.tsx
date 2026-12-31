import React, { useEffect, useState } from 'react';
import { Download, Edit, Eye, Trash2, Image as ImageIcon, Monitor, Smartphone } from 'lucide-react';
import {
  LandingPageData,
  SavedLandingPageRecord,
} from '../components/GeneratedEcommerceLandingPage';
import { ServiceItem, PortfolioItem } from '../data/agencyData';
import { LandingTemplateId, getTemplateMeta } from '../data/landingTemplates';
import { downloadSingleHtmlFile } from '../utils/exportLandingPageHtml';
import { ClientPlanState } from '../utils/subscriptionState';

interface HomePageProps {
  onOpenConsultation: () => void;
  onOpenVisualEditor?: () => void;
  onQuickStartBuilder?: (prefill: Partial<LandingPageData>) => void;
  onSelectTemplate?: (templateId: LandingTemplateId) => void;
  onNavigateToPortfolio: () => void;
  onOpenServiceDetails?: (serviceId: string) => void;
  onSelectService: (service: ServiceItem) => void;
  onSelectProject: (project: PortfolioItem) => void;
  onLaunchWithTemplate?: (
    template: Partial<LandingPageData>,
    openMode?: 'generator' | 'live'
  ) => void;
  onOpenAdminPanel?: () => void;
  savedPages?: SavedLandingPageRecord[];
  isOwner?: boolean;
  onOpenSavedPage?: (record: SavedLandingPageRecord, mode: 'live' | 'edit') => void;
  onDeleteSavedPage?: (id: string) => void;
  clientPlan?: ClientPlanState;
  onStartFreeTrial?: () => void;
  onSelectPaidPlan?: (plan: 'monthly' | 'permanent') => void;
}

const DEMO_ORDERS = [
  { id: '#2241', customer: 'Tahsin', amount: '৳৩,৮০০', method: 'bKash' },
  { id: '#2140', customer: 'Farhana', amount: '৳১,৬০০', method: 'COD' },
  { id: '#2478', customer: 'Ariful', amount: '৳৭৫০', method: 'bKash' },
];

export const HomePage: React.FC<HomePageProps> = ({
  onOpenConsultation,
  onOpenVisualEditor,
  onSelectTemplate,
  onOpenAdminPanel,
  savedPages = [],
  isOwner = false,
  onOpenSavedPage,
  onDeleteSavedPage,
}) => {
  const [lang, setLang] = useState<'BN' | 'EN'>('BN');
  const [activeField, setActiveField] = useState<string>('01. Product Name');

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<'BN' | 'EN'>).detail;
      if (detail === 'BN' || detail === 'EN') setLang(detail);
    };
    window.addEventListener('ck-lang-change', handler);
    return () => window.removeEventListener('ck-lang-change', handler);
  }, []);

  const organicTpl = getTemplateMeta('template-7');
  const gadgetTpl = getTemplateMeta('template-5');
  const fashionTpl = getTemplateMeta('template-3');
  const miniPrevs = [
    getTemplateMeta('template-2'),
    getTemplateMeta('template-6'),
    getTemplateMeta('template-8'),
  ];

  const openEditor = (tplId?: LandingTemplateId) => {
    if (tplId && onSelectTemplate) {
      onSelectTemplate(tplId);
      return;
    }
    onOpenConsultation();
  };

  return (
    <div className="w-full overflow-x-hidden bg-white text-[#0F172A]">
      {/* HERO — Full Poster Left Column + Compact Right Wireframe-to-iPhone Rail */}
      <section id="top" className="bg-white border-b border-[#0F172A]">
        <div className="mx-auto w-full max-w-[1280px] grid grid-cols-1 md:grid-cols-[1fr_250px] lg:grid-cols-[1fr_285px]">
          {/* Left Column: Full-Scale BUILD. / DESIGN. / EMPOWER. with exact per-word drafting guides */}
          <div className="px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20 min-w-0 flex flex-col justify-center">
            <h1 className="font-poster uppercase font-bold text-[clamp(3.3rem,8.4vw,6.7rem)] leading-[0.95] tracking-[-0.015em] text-[#0F172A] flex flex-col items-start">
              {/* Row 1: BUILD. */}
              <span className="relative inline-flex items-center w-fit">
                <span className="relative inline-block pr-1 border-t border-b border-l border-r border-[#0F172A]/12 py-[0.03em]">
                  <svg viewBox="0 0 11 11" aria-hidden="true" className="pointer-events-none absolute -top-[5.5px] -left-[5.5px] w-[11px] h-[11px] stroke-[#64748B]" strokeWidth="1">
                    <line x1="5.5" y1="0" x2="5.5" y2="11" />
                    <line x1="0" y1="5.5" x2="11" y2="5.5" />
                  </svg>
                  <svg viewBox="0 0 11 11" aria-hidden="true" className="pointer-events-none absolute -top-[5.5px] -right-[5.5px] w-[11px] h-[11px] stroke-[#64748B]" strokeWidth="1">
                    <line x1="5.5" y1="0" x2="5.5" y2="11" />
                    <line x1="0" y1="5.5" x2="11" y2="5.5" />
                  </svg>
                  <svg viewBox="0 0 11 11" aria-hidden="true" className="pointer-events-none absolute -bottom-[5.5px] -left-[5.5px] w-[11px] h-[11px] stroke-[#64748B]" strokeWidth="1">
                    <line x1="5.5" y1="0" x2="5.5" y2="11" />
                    <line x1="0" y1="5.5" x2="11" y2="5.5" />
                  </svg>
                  <svg viewBox="0 0 11 11" aria-hidden="true" className="pointer-events-none absolute -bottom-[5.5px] -right-[5.5px] w-[11px] h-[11px] stroke-[#64748B]" strokeWidth="1">
                    <line x1="5.5" y1="0" x2="5.5" y2="11" />
                    <line x1="0" y1="5.5" x2="11" y2="5.5" />
                  </svg>
                  BUILD.
                </span>
                <span
                  aria-hidden="true"
                  className="hidden sm:inline-flex items-center gap-1 ml-3 -mt-6 font-mono text-[10px] font-bold tracking-[0.06em] text-[#475569] leading-none whitespace-nowrap"
                >
                  +01 / CORE
                </span>
              </span>

              {/* Row 2: DESIGN. */}
              <span className="relative inline-flex items-end w-fit -mt-px">
                <span className="relative inline-block pr-1 border-t border-b border-l border-r border-[#0F172A]/12 py-[0.03em]">
                  <svg viewBox="0 0 11 11" aria-hidden="true" className="pointer-events-none absolute -top-[5.5px] -right-[5.5px] w-[11px] h-[11px] stroke-[#64748B]" strokeWidth="1">
                    <line x1="5.5" y1="0" x2="5.5" y2="11" />
                    <line x1="0" y1="5.5" x2="11" y2="5.5" />
                  </svg>
                  <svg viewBox="0 0 11 11" aria-hidden="true" className="pointer-events-none absolute -bottom-[5.5px] -left-[5.5px] w-[11px] h-[11px] stroke-[#64748B]" strokeWidth="1">
                    <line x1="5.5" y1="0" x2="5.5" y2="11" />
                    <line x1="0" y1="5.5" x2="11" y2="5.5" />
                  </svg>
                  <svg viewBox="0 0 11 11" aria-hidden="true" className="pointer-events-none absolute -bottom-[5.5px] -right-[5.5px] w-[11px] h-[11px] stroke-[#64748B]" strokeWidth="1">
                    <line x1="5.5" y1="0" x2="5.5" y2="11" />
                    <line x1="0" y1="5.5" x2="11" y2="5.5" />
                  </svg>
                  DESIGN.
                </span>
                <span
                  aria-hidden="true"
                  className="hidden sm:inline-block ml-3 mb-1.5 font-mono text-[10px] font-bold tracking-[0.06em] text-[#475569] leading-none whitespace-nowrap"
                >
                  SCALE 1:1
                </span>
              </span>

              {/* Row 3: EMPOWER. */}
              <span className="relative inline-block w-fit -mt-px pr-1 border-t border-b border-l border-r border-[#0F172A]/12 py-[0.03em]">
                <svg viewBox="0 0 11 11" aria-hidden="true" className="pointer-events-none absolute -top-[5.5px] -right-[5.5px] w-[11px] h-[11px] stroke-[#64748B]" strokeWidth="1">
                  <line x1="5.5" y1="0" x2="5.5" y2="11" />
                  <line x1="0" y1="5.5" x2="11" y2="5.5" />
                </svg>
                <svg viewBox="0 0 11 11" aria-hidden="true" className="pointer-events-none absolute -bottom-[5.5px] -left-[5.5px] w-[11px] h-[11px] stroke-[#64748B]" strokeWidth="1">
                  <line x1="5.5" y1="0" x2="5.5" y2="11" />
                  <line x1="0" y1="5.5" x2="11" y2="5.5" />
                </svg>
                <svg viewBox="0 0 11 11" aria-hidden="true" className="pointer-events-none absolute -bottom-[5.5px] -right-[5.5px] w-[11px] h-[11px] stroke-[#64748B]" strokeWidth="1">
                  <line x1="5.5" y1="0" x2="5.5" y2="11" />
                  <line x1="0" y1="5.5" x2="11" y2="5.5" />
                </svg>
                EMPOWER.
              </span>
            </h1>

            <p className="mt-6 max-w-[46ch] text-[14px] sm:text-[15.5px] leading-[1.6] text-[#1E293B]">
              {lang === 'BN'
                ? 'The dual-engine web infrastructure for Bangladeshi commerce. Auto-generate from 10 fields or craft bespoke layouts on a visual canvas.'
                : 'Dual-engine web infrastructure for Bangladeshi commerce. Generate from 10 fields or craft bespoke layouts on a visual canvas.'}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenConsultation}
                className="h-10 sm:h-11 px-5 sm:px-6 bg-[#1D56DB] hover:bg-[#0F172A] text-white text-[13px] sm:text-[13.5px] font-bold rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
              >
                {lang === 'BN' ? '১০ সেকেন্ডে পেজ বানান →' : 'Build in 10s →'}
              </button>
              <button
                type="button"
                onClick={() => (onOpenVisualEditor ? onOpenVisualEditor() : openEditor())}
                className="h-10 sm:h-11 px-5 sm:px-6 bg-white hover:bg-[#0F172A] text-[#0F172A] hover:text-white border border-[#0F172A] text-[13px] sm:text-[13.5px] font-bold rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
              >
                {lang === 'BN' ? 'ভিজ্যুয়াল এডিটর' : 'Visual Editor'}
              </button>
            </div>
          </div>

          {/* Right Pale-Slate Rail — Kept Compact: ONLY Wireframe ⇄ Blue Connectors ⇄ Live iPhone */}
          <div className="border-t md:border-t-0 md:border-l border-[#0F172A] bg-[#EEF1F5] px-3 py-5 sm:py-6 flex items-center justify-center">
            <div className="relative flex items-center justify-center gap-0">
              {/* Left Low-Fi Wireframe Card (compact) */}
              <div className="w-[82px] sm:w-[88px] shrink-0 bg-white/85 border border-[#64748B] rounded-[4px] p-1 space-y-1 shadow-sm">
                <div className="flex items-center justify-between pb-0.5 border-b border-[#CBD5E1]">
                  <span className="font-mono text-[5.5px] font-bold text-[#475569]">01</span>
                  <span className="flex gap-0.5">
                    <i className="w-1 h-1 rounded-full bg-[#94A3B8] block" />
                    <i className="w-1 h-1 rounded-full bg-[#CBD5E1] block" />
                  </span>
                </div>
                <div className="h-2.5 border border-[#94A3B8] bg-white px-0.5 flex items-center">
                  <div className="h-1 w-3/4 bg-[#CBD5E1]" />
                </div>
                <div className="h-2.5 border border-[#94A3B8] bg-white px-0.5 flex items-center">
                  <div className="h-1 w-1/2 bg-[#CBD5E1]" />
                </div>
                <div className="h-4 border border-[#94A3B8] bg-white p-0.5 space-y-0.5">
                  <div className="h-1 w-full bg-[#CBD5E1]" />
                  <div className="h-1 w-2/3 bg-[#E2E8F0]" />
                </div>
                <div className="grid grid-cols-2 gap-1 pt-0.5">
                  <div className="h-7 border border-[#94A3B8] bg-[#F8FAFC] relative overflow-hidden">
                    <svg viewBox="0 0 40 40" className="w-full h-full stroke-[#CBD5E1]" strokeWidth="1" aria-hidden="true">
                      <line x1="0" y1="0" x2="40" y2="40" />
                      <line x1="40" y1="0" x2="0" y2="40" />
                    </svg>
                  </div>
                  <div className="h-7 border border-[#94A3B8] bg-white p-0.5 flex flex-col justify-between">
                    <div className="h-1 w-full bg-[#CBD5E1]" />
                    <div className="h-1.5 w-full bg-[#1D56DB]/80" />
                  </div>
                </div>
              </div>

              {/* Curved Blue Node Connectors */}
              <svg
                viewBox="0 0 40 130"
                fill="none"
                aria-hidden="true"
                className="w-7 h-28 shrink-0 -mx-1 z-10 overflow-visible"
              >
                <path d="M 0 70 C 18 70, 14 36, 38 36" stroke="#1D56DB" strokeWidth="1.4" />
                <path d="M 0 86 C 18 86, 18 86, 38 86" stroke="#1D56DB" strokeWidth="1.4" />
                <path d="M 14 70 L 14 104 L 38 104" stroke="#1D56DB" strokeWidth="1.2" strokeDasharray="2 2" />
                <circle cx="0" cy="70" r="2.6" fill="#FFFFFF" stroke="#1D56DB" strokeWidth="1.4" />
                <circle cx="0" cy="86" r="2.6" fill="#FFFFFF" stroke="#1D56DB" strokeWidth="1.4" />
                <circle cx="38" cy="36" r="2.6" fill="#1D56DB" />
                <circle cx="38" cy="86" r="2.6" fill="#1D56DB" />
                <circle cx="38" cy="104" r="2.2" fill="#FFFFFF" stroke="#1D56DB" strokeWidth="1.3" />
              </svg>

              {/* Live Rounded iPhone Mockup (compact) */}
              <button
                type="button"
                onClick={() => openEditor('template-7')}
                aria-label="Open live product page preview"
                className="group w-[116px] sm:w-[126px] shrink-0 rounded-[18px] bg-[#0B0F17] p-[3.5px] shadow-[0_12px_24px_rgba(15,23,42,0.18)] cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 text-left"
              >
                <div className="w-full rounded-[15px] bg-white overflow-hidden">
                  <div className="px-1.5 pt-1 pb-0.5 flex items-center justify-between text-[5.5px] font-mono font-bold text-[#0F172A]">
                    <span>9:41</span>
                    <span className="w-7 h-1.5 rounded-full bg-[#0B0F17] block" />
                    <span>5G</span>
                  </div>
                  <div className="px-1.5 py-0.5 flex items-center justify-between border-b border-[#F1F5F9]">
                    <span className="w-2 h-2 rounded-full bg-[#1D56DB] block" />
                    <span className="w-2 h-[1.5px] bg-[#0F172A] block" />
                  </div>
                  <div className="bg-[#F4F3EE] p-1">
                    <img
                      src="/assets/templates8/images/beetroot_jar_podium_1798435084139.jpg"
                      alt="Organic product jar"
                      referrerPolicy="no-referrer"
                      className="w-full h-[64px] object-cover rounded-[2px] block group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="px-1.5 pt-1 pb-1.5 space-y-1">
                    <p className="text-[6.5px] font-extrabold text-[#0F172A] leading-tight truncate">
                      Pure Organic Jar
                    </p>
                    <div className="grid grid-cols-2 gap-1">
                      <div className="border border-[#E2E8F0] rounded-[2px] p-0.5 bg-[#F8FAFC]">
                        <img
                          src="/assets/templates8/images/beetroot_benefits_jars_1798435084964.jpg"
                          alt="Pack option 1"
                          referrerPolicy="no-referrer"
                          className="w-full h-6 object-cover rounded-[1px] block"
                        />
                        <span className="block font-mono text-[5px] font-bold text-[#0F172A] pt-0.5 text-center">
                          ৳500
                        </span>
                      </div>
                      <div className="border border-[#E2E8F0] rounded-[2px] p-0.5 bg-[#F8FAFC]">
                        <img
                          src="/assets/templates8/images/nogas_powder_jar_1798435084618.jpg"
                          alt="Pack option 2"
                          referrerPolicy="no-referrer"
                          className="w-full h-6 object-cover rounded-[1px] block"
                        />
                        <span className="block font-mono text-[5px] font-bold text-[#0F172A] pt-0.5 text-center">
                          ৳690
                        </span>
                      </div>
                    </div>
                    <div className="h-3.5 w-full rounded-[2px] bg-[#1D56DB] text-white text-[5.5px] font-bold flex items-center justify-center uppercase tracking-[0.04em]">
                      ORDER NOW
                    </div>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SAVED PAGES (Only rendered when user already created pages) */}
      {savedPages.length > 0 && (
        <section className="bg-[#F8FAFC] border-b border-[#0F172A] py-5">
          <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-8 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-mono text-[11px] font-bold uppercase text-[#0F172A]">
                  SAVED PAGES ({savedPages.length})
                </span>
                <span className="text-[11.5px] font-medium text-[#475569]">
                  {isOwner
                    ? 'ওনার অ্যাকাউন্ট · কোনো পেমেন্ট বাধ্যবাধকতা নেই'
                    : 'ড্রাফট সেভ ফ্রি · লাইভ প্রতি পেজ ৳৪৯/মাস বা ৳১৯৯ এককালীন'}
                </span>
              </div>
              <button
                type="button"
                onClick={onOpenConsultation}
                className="font-mono text-[11px] font-bold text-[#1D56DB] hover:underline cursor-pointer"
              >
                + NEW
              </button>
            </div>
            <div className="border border-[#0F172A] bg-white divide-y divide-[#CBD5E1]">
              {savedPages.map((item) => {
                const tplMeta = getTemplateMeta(item.data.templateId || 'template-1');
                const price = item.data.offerPrice || item.data.regularPrice || 0;
                return (
                  <div
                    key={item.id}
                    className="px-3 py-2.5 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0 flex items-baseline gap-2.5">
                      <span className="text-xs sm:text-sm font-bold text-[#0F172A] truncate">
                        {item.data.productTitle}
                      </span>
                      <span className="font-mono text-[10px] text-[#64748B] truncate hidden sm:inline">
                        {tplMeta.englishName}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <span className="font-mono text-xs font-bold mr-1">
                        {price > 0 ? `৳${price}` : 'DRAFT'}
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenSavedPage?.(item, 'live')}
                        className="h-7 px-2 bg-[#1D56DB] text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Eye className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenSavedPage?.(item, 'edit')}
                        className="h-7 px-2 border border-[#0F172A] text-[#0F172A] text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Edit className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => downloadSingleHtmlFile(item.data)}
                        className="h-7 w-7 border border-[#CBD5E1] text-[#0F172A] inline-flex items-center justify-center cursor-pointer"
                      >
                        <Download className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteSavedPage?.(item.id)}
                        className="h-7 w-7 border border-[#CBD5E1] text-[#64748B] hover:text-rose-700 inline-flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* BAND 1: HORIZONTAL TICKET & SPEC STRIP → NODE CANVAS (EXACT GROUPED STRUCTURE) */}
      <section id="engine" className="bg-white border-b border-[#0F172A] py-14 sm:py-20 lg:py-24 scroll-mt-16">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-8 space-y-10">
          <h2 className="font-poster uppercase font-bold text-[clamp(1.75rem,4.6vw,3.1rem)] leading-[1.02] tracking-[-0.01em] text-[#0F172A] max-w-[18ch]">
            BAND 1: HORIZONTAL TICKET &amp; SPEC STRIP → NODE CANVAS
          </h2>

          {/* Always side-by-side just like the screenshot */}
          <div className="grid grid-cols-[142px_1fr] sm:grid-cols-[200px_1fr] gap-3 sm:gap-5 items-stretch">
            {/* Left: EXACT 4-Group Connected Spec Stack (01 | 02-07 | 08-09 | 10) */}
            <div className="flex flex-col justify-between">
              {/* Group 1: 01 */}
              <button
                type="button"
                onClick={() => setActiveField('01. Product Name')}
                className={`w-full text-left px-2.5 sm:px-3 py-2 border border-[#0F172A] text-[10.5px] sm:text-[12px] font-medium cursor-pointer transition-colors ${
                  activeField === '01. Product Name' ? 'bg-[#EFF6FF] font-bold text-[#1D56DB]' : 'bg-white text-[#0F172A]'
                }`}
              >
                01. Product Name
              </button>

              <div className="flex flex-col items-center py-1" aria-hidden="true">
                <div className="w-px h-3 bg-[#0F172A]" />
                <div className="w-0 h-0 border-l-[3.5px] border-l-transparent border-r-[3.5px] border-r-transparent border-t-[5px] border-t-[#0F172A]" />
              </div>

              {/* Group 2: 02..07 inside ONE bordered rectangle */}
              <div className="border border-[#0F172A] bg-white divide-y divide-[#CBD5E1]">
                {[
                  '02. Price ৳',
                  '03. Dhaka COD',
                  '04. Outside COD',
                  '05. bKash / Nagad',
                  '06. Steadfast / Pathao',
                  '07. Customer Form',
                ].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setActiveField(item)}
                    className={`w-full text-left px-2.5 sm:px-3 py-1.5 text-[10.5px] sm:text-[12px] font-medium cursor-pointer transition-colors block ${
                      activeField === item ? 'bg-[#EFF6FF] font-bold text-[#1D56DB]' : 'text-[#0F172A] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="flex flex-col items-center py-1" aria-hidden="true">
                <div className="w-px h-3 bg-[#0F172A]" />
                <div className="w-0 h-0 border-l-[3.5px] border-l-transparent border-r-[3.5px] border-r-transparent border-t-[5px] border-t-[#0F172A]" />
              </div>

              {/* Group 3: 08..09 inside ONE bordered rectangle */}
              <div className="border border-[#0F172A] bg-white divide-y divide-[#CBD5E1]">
                {['08. Meta Pixel ID', '09. Live URL'].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setActiveField(item)}
                    className={`w-full text-left px-2.5 sm:px-3 py-1.5 text-[10.5px] sm:text-[12px] font-medium cursor-pointer transition-colors block ${
                      activeField === item ? 'bg-[#EFF6FF] font-bold text-[#1D56DB]' : 'text-[#0F172A] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="flex flex-col items-center py-1" aria-hidden="true">
                <div className="w-px h-3 bg-[#0F172A]" />
                <div className="w-0 h-0 border-l-[3.5px] border-l-transparent border-r-[3.5px] border-r-transparent border-t-[5px] border-t-[#0F172A]" />
              </div>

              {/* Group 4: 10 */}
              <button
                type="button"
                onClick={() => (onOpenVisualEditor ? onOpenVisualEditor() : openEditor())}
                className="w-full text-left px-2.5 sm:px-3 py-2 border border-[#0F172A] bg-white hover:bg-[#1D56DB] hover:text-white text-[10.5px] sm:text-[12px] font-bold cursor-pointer transition-colors"
              >
                10. Publish
              </button>
            </div>

            {/* Right: STUDIO CANVAS (DRAG & BUILD) with dashed SVG connectors */}
            <div className="border border-[#0F172A] bg-white p-3 sm:p-6 flex flex-col justify-between relative">
              <h3 className="font-poster uppercase text-[12px] sm:text-[15px] font-bold tracking-[0.02em] text-[#0F172A] mb-3">
                STUDIO CANVAS (DRAG &amp; BUILD)
              </h3>

              {/* Architectural Schematic Grid Canvas */}
              <div
                className="relative flex-1 min-h-[250px] sm:min-h-[300px] border border-[#E2E8F0] p-3 sm:p-5 overflow-hidden"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(148,163,184,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.12) 1px, transparent 1px)',
                  backgroundSize: '18px 18px',
                }}
              >
                {/* Dashed connector lines SVG */}
                <svg
                  viewBox="0 0 600 320"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 w-full h-full"
                  preserveAspectRatio="none"
                >
                  <path d="M 285 95 L 350 95 L 350 110 L 380 110" stroke="#475569" strokeWidth="1.2" strokeDasharray="4 4" />
                  <path d="M 205 165 L 205 205 L 340 205" stroke="#475569" strokeWidth="1.2" strokeDasharray="4 4" />
                  <path d="M 465 150 L 465 215" stroke="#475569" strokeWidth="1.2" strokeDasharray="4 4" />
                </svg>

                <div className="relative z-10 grid grid-cols-12 gap-3 sm:gap-5 items-start h-full">
                  {/* Top-Left Hero Block Node with corner selection handles */}
                  <button
                    type="button"
                    onClick={() => (onOpenVisualEditor ? onOpenVisualEditor() : openEditor())}
                    className="col-span-7 relative border border-[#0F172A] bg-white p-2.5 sm:p-3.5 shadow-[0_6px_18px_rgba(15,23,42,0.08)] cursor-pointer text-left hover:border-[#1D56DB] transition-colors"
                  >
                    <span className="absolute -top-1 -left-1 w-2 h-2 border border-[#0F172A] bg-white" />
                    <span className="absolute -top-1 -right-1 w-2 h-2 border border-[#0F172A] bg-white" />
                    <span className="absolute -bottom-1 -left-1 w-2 h-2 border border-[#0F172A] bg-white" />
                    <span className="absolute -bottom-1 -right-1 w-2 h-2 border border-[#0F172A] bg-white" />
                    <div className="h-2.5 sm:h-3 w-3/4 bg-[#0F172A] mb-2" />
                    <div className="h-1.5 w-full bg-[#CBD5E1] mb-1.5" />
                    <div className="h-1.5 w-4/5 bg-[#E2E8F0] mb-3" />
                    <div className="h-4 sm:h-5 w-16 sm:w-24 bg-[#1D56DB]" />
                  </button>

                  {/* Top-Right Compact Layout Frame Node */}
                  <div className="col-span-5 border border-[#475569] bg-white p-2 sm:p-3 shadow-sm">
                    <div className="flex items-center gap-1.5 mb-2 text-[#475569]">
                      <Monitor className="w-3 h-3" />
                      <Smartphone className="w-3 h-3" />
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <div className="h-8 sm:h-12 bg-[#F1F5F9] border border-[#CBD5E1]" />
                      <div className="h-8 sm:h-12 bg-[#EFF6FF] border border-[#CBD5E1]" />
                    </div>
                  </div>

                  {/* Bottom-Left Image Upload Node */}
                  <div className="col-span-5 border border-[#0F172A] bg-white p-2.5 sm:p-3 shadow-sm">
                    <div className="h-12 sm:h-16 border border-[#CBD5E1] bg-[#F8FAFC] flex items-center justify-center mb-1.5">
                      <ImageIcon className="w-5 h-5 sm:w-6 sm:h-6 text-[#64748B]" />
                    </div>
                    <p className="text-[10px] sm:text-[11px] font-bold text-[#0F172A]">Image Upload</p>
                  </div>

                  {/* Bottom-Right Official bKash Node */}
                  <div className="col-span-7 border border-[#0F172A] bg-white px-3 py-4 sm:py-5 flex items-center justify-center gap-3 shadow-sm">
                    <img
                      src="/assets/payments/bkash.svg"
                      alt="bKash"
                      className="h-7 sm:h-10 w-auto object-contain"
                    />
                  </div>
                </div>
              </div>

              <p className="mt-3 sm:mt-4 text-[11px] sm:text-[13px] text-[#334155]">
                Form to live in 10 seconds or drag, drop, and custom code.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 2: ELECTRIC ROYAL BLUE — LIVE BDT TELEMETRY & DISPATCH */}
      <section id="telemetry" className="bg-[#1D56DB] text-white border-b border-[#0F172A] py-14 sm:py-20 lg:py-24 scroll-mt-16">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-8 space-y-10">
          <h2 className="font-poster uppercase font-bold text-[clamp(1.75rem,4.6vw,3.1rem)] leading-[1.02] tracking-[-0.01em] max-w-[14ch]">
            LIVE BDT TELEMETRY &amp; DISPATCH
          </h2>

          {/* Always 4-across KPI strip */}
          <div className="grid grid-cols-4 gap-2 sm:gap-8">
            <div>
              <p className="font-poster text-[clamp(1.3rem,4.8vw,3.2rem)] font-bold leading-none tabular-nums">
                ৳৮৪,৫০০
              </p>
              <p className="mt-1.5 font-mono text-[8.5px] sm:text-[10.5px] uppercase tracking-[0.04em] text-white/85">
                TODAY&apos;S BDT
              </p>
            </div>
            <div>
              <p className="font-poster text-[clamp(1.3rem,4.8vw,3.2rem)] font-bold leading-none tabular-nums">
                54
              </p>
              <p className="mt-1.5 font-mono text-[8.5px] sm:text-[10.5px] uppercase tracking-[0.04em] text-white/85">
                LIVE ORDERS
              </p>
            </div>
            <div>
              <p className="font-poster text-[clamp(1.3rem,4.8vw,3.2rem)] font-bold leading-none tabular-nums">
                48
              </p>
              <p className="mt-1.5 font-mono text-[8.5px] sm:text-[10.5px] uppercase tracking-[0.04em] text-white/85">
                DISPATCHED
              </p>
            </div>
            <div>
              <p className="font-poster text-[clamp(1.3rem,4.8vw,3.2rem)] font-bold leading-none tabular-nums">
                4.8%
              </p>
              <p className="mt-1.5 font-mono text-[8.5px] sm:text-[10.5px] uppercase tracking-[0.04em] text-white/85">
                CONVERSION RATE
              </p>
            </div>
          </div>

          {/* 3 Exact Dispatch Rows */}
          <div className="border-t border-white/30 divide-y divide-white/25">
            {DEMO_ORDERS.map((row) => (
              <div
                key={row.id}
                className="py-3 grid grid-cols-[auto_1fr_auto_auto_auto] items-center gap-2 sm:gap-5 text-[11px] sm:text-[13.5px]"
              >
                <span className="font-mono font-bold tabular-nums whitespace-nowrap">
                  Order {row.id}
                </span>
                <span className="text-white/95 truncate">
                  Customer: {row.customer}
                </span>
                <span className="font-mono font-bold tabular-nums whitespace-nowrap">
                  {row.amount}
                </span>
                <span className="hidden sm:inline font-mono text-white/90 whitespace-nowrap">
                  {row.method}
                </span>
                <button
                  type="button"
                  onClick={() => (onOpenAdminPanel ? onOpenAdminPanel() : onOpenConsultation())}
                  className="h-7 sm:h-8 px-2.5 sm:px-5 bg-white hover:bg-[#0F172A] text-[#0F172A] hover:text-white text-[10.5px] sm:text-[12px] font-bold rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
                >
                  অর্ডার পাঠান
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 3: PROVEN IN THE WILD. (EXACT 3 ZIG-ZAG TALL SHOWCASE ROWS) */}
      <section id="templates" className="bg-white border-b border-[#0F172A] py-14 sm:py-20 lg:py-24 scroll-mt-16">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-8 space-y-14 sm:space-y-20">
          <h2 className="font-poster uppercase font-bold text-[clamp(1.75rem,4.6vw,3.1rem)] leading-[1.02] tracking-[-0.01em] text-[#0F172A]">
            PROVEN IN THE WILD.
          </h2>

          {/* Row 1: Left Tall Frame, Right Text */}
          <div className="grid grid-cols-12 gap-4 sm:gap-10 items-center">
            <button
              type="button"
              onClick={() => openEditor(organicTpl.id)}
              className="group col-span-7 sm:col-span-6 border border-[#0F172A] bg-white overflow-hidden cursor-pointer shadow-[0_8px_24px_rgba(15,23,42,0.06)]"
            >
              <img
                src={organicTpl.previewImage}
                alt={organicTpl.englishName}
                referrerPolicy="no-referrer"
                className="w-full aspect-[3/4] object-cover object-top block group-hover:scale-[1.02] transition-transform duration-300"
              />
            </button>
            <div className="col-span-5 sm:col-span-6 space-y-2">
              <h3 className="font-poster uppercase text-[15px] sm:text-[22px] font-bold text-[#0F172A]">
                NATURAL &amp; ORGANIC
              </h3>
              <p className="text-[11.5px] sm:text-[14px] leading-relaxed text-[#334155]">
                Beetroot &amp; herbal product landing page layout with full order form, live reviews, and BDT pricing.
              </p>
              <p className="font-mono text-[10px] sm:text-[11px] font-bold text-[#64748B]">
                01. Food &amp; Agro
              </p>
            </div>
          </div>

          {/* Row 2: Left Text, Right Tall Frame */}
          <div className="grid grid-cols-12 gap-4 sm:gap-10 items-center">
            <div className="col-span-5 sm:col-span-6 space-y-2">
              <h3 className="font-poster uppercase text-[15px] sm:text-[22px] font-bold text-[#0F172A]">
                TECH &amp; GADGETS
              </h3>
              <p className="text-[11.5px] sm:text-[14px] leading-relaxed text-[#334155]">
                High-contrast dark landing page with crisp typography, video preview slots, and bKash checkout.
              </p>
              <p className="font-mono text-[10px] sm:text-[11px] font-bold text-[#64748B]">
                02. Electronics
              </p>
            </div>
            <button
              type="button"
              onClick={() => openEditor(gadgetTpl.id)}
              className="group col-span-7 sm:col-span-6 border border-[#0F172A] bg-[#0F172A] overflow-hidden cursor-pointer shadow-[0_8px_24px_rgba(15,23,42,0.12)]"
            >
              <img
                src={gadgetTpl.previewImage}
                alt={gadgetTpl.englishName}
                referrerPolicy="no-referrer"
                className="w-full aspect-[3/4] object-cover object-top block group-hover:scale-[1.02] transition-transform duration-300"
              />
            </button>
          </div>

          {/* Row 3: Left Tall Frame, Right Text */}
          <div className="grid grid-cols-12 gap-4 sm:gap-10 items-center">
            <button
              type="button"
              onClick={() => openEditor(fashionTpl.id)}
              className="group col-span-7 sm:col-span-6 border border-[#0F172A] bg-white overflow-hidden cursor-pointer shadow-[0_8px_24px_rgba(15,23,42,0.06)]"
            >
              <img
                src={fashionTpl.previewImage}
                alt={fashionTpl.englishName}
                referrerPolicy="no-referrer"
                className="w-full aspect-[3/4] object-cover object-top block group-hover:scale-[1.02] transition-transform duration-300"
              />
            </button>
            <div className="col-span-5 sm:col-span-6 space-y-2">
              <h3 className="font-poster uppercase text-[15px] sm:text-[22px] font-bold text-[#0F172A]">
                APPAREL &amp; FASHION
              </h3>
              <p className="text-[11.5px] sm:text-[14px] leading-relaxed text-[#334155]">
                Editorial fashion landing page built for direct browsing and cash-on-delivery orders.
              </p>
              <p className="font-mono text-[10px] sm:text-[11px] font-bold text-[#64748B]">
                03. Lifestyle
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 4: CODE KARIGOR AGENCY — MONOLITH SOLUTIONS */}
      <section id="agency" className="bg-white border-b border-[#0F172A] py-16 sm:py-22 lg:py-28 scroll-mt-16">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-8 space-y-12">
          <h2 className="font-poster uppercase font-bold text-[clamp(2rem,5vw,3.5rem)] leading-[1.02] tracking-[-0.01em] text-[#0F172A]">
            CODE KARIGOR AGENCY —
            <br />
            MONOLITH SOLUTIONS
          </h2>

          {/* 3-Column Isometric Wireframe Grid — Full-size stacked on mobile, 3-across on sm+ */}
          <div className="grid grid-cols-1 sm:grid-cols-3 border border-[#0F172A] divide-y sm:divide-y-0 sm:divide-x divide-[#0F172A]">
            <div className="p-6 sm:p-6 lg:p-8 flex flex-col justify-between gap-6">
              <div
                className="h-44 sm:h-48 lg:h-56 flex items-center justify-center"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(148,163,184,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.16) 1px, transparent 1px)',
                  backgroundSize: '16px 16px',
                }}
              >
                <svg viewBox="0 0 180 120" fill="none" className="w-full max-w-[210px] h-auto" aria-hidden="true">
                  <polygon points="48,22 86,40 86,94 48,76" stroke="#334155" strokeWidth="1.2" fill="#FFFFFF" />
                  <polygon points="48,22 68,12 106,30 86,40" stroke="#334155" strokeWidth="1.2" fill="#F8FAFC" />
                  <polygon points="86,40 106,30 106,84 86,94" stroke="#334155" strokeWidth="1.2" fill="#F1F5F9" />
                  <line x1="56" y1="40" x2="78" y2="50" stroke="#64748B" strokeWidth="1" />
                  <line x1="56" y1="52" x2="78" y2="62" stroke="#64748B" strokeWidth="1" />
                  <polygon points="102,64 138,82 138,104 102,86" stroke="#334155" strokeWidth="1.1" fill="#FFFFFF" />
                  <polygon points="102,64 118,56 154,74 138,82" stroke="#334155" strokeWidth="1.1" fill="#F8FAFC" />
                </svg>
              </div>
              <div className="space-y-1.5">
                <h3 className="font-poster uppercase text-[19px] sm:text-[18px] lg:text-[21px] font-bold text-[#0F172A] leading-tight">
                  CUSTOM LARAVEL
                </h3>
                <p className="text-[13.5px] lg:text-[14.5px] text-[#475569] leading-relaxed">
                  Scalable multi-vendor &amp; enterprise platforms
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-6 lg:p-8 flex flex-col justify-between gap-6">
              <div
                className="h-44 sm:h-48 lg:h-56 flex items-center justify-center"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(148,163,184,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.16) 1px, transparent 1px)',
                  backgroundSize: '16px 16px',
                }}
              >
                <svg viewBox="0 0 180 120" fill="none" className="w-full max-w-[210px] h-auto" aria-hidden="true">
                  <polygon points="32,32 128,60 128,104 32,76" stroke="#334155" strokeWidth="1.2" fill="#FFFFFF" />
                  <polygon points="32,32 52,20 148,48 128,60" stroke="#334155" strokeWidth="1.2" fill="#F8FAFC" />
                  <polygon points="128,60 148,48 148,92 128,104" stroke="#334155" strokeWidth="1.2" fill="#F1F5F9" />
                  <polygon points="44,46 82,57 82,81 44,70" stroke="#64748B" strokeWidth="1" fill="#F8FAFC" />
                  <line x1="90" y1="60" x2="118" y2="68" stroke="#334155" strokeWidth="1" />
                  <line x1="90" y1="69" x2="114" y2="76" stroke="#94A3B8" strokeWidth="1" />
                </svg>
              </div>
              <div className="space-y-1.5">
                <h3 className="font-poster uppercase text-[19px] sm:text-[18px] lg:text-[21px] font-bold text-[#0F172A] leading-tight">
                  CORPORATE BRAND
                </h3>
                <p className="text-[13.5px] lg:text-[14.5px] text-[#475569] leading-relaxed">
                  Bespoke websites for manufacturers &amp; portfolios
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-6 lg:p-8 flex flex-col justify-between gap-6">
              <div
                className="h-44 sm:h-48 lg:h-56 flex items-center justify-center"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(148,163,184,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.16) 1px, transparent 1px)',
                  backgroundSize: '16px 16px',
                }}
              >
                <svg viewBox="0 0 180 120" fill="none" className="w-full max-w-[210px] h-auto" aria-hidden="true">
                  <polygon points="26,42 94,20 94,76 26,98" stroke="#334155" strokeWidth="1.2" fill="#FFFFFF" />
                  <polygon points="94,28 154,48 154,104 94,84" stroke="#334155" strokeWidth="1.2" fill="#F1F5F9" />
                  <line x1="38" y1="54" x2="82" y2="40" stroke="#64748B" strokeWidth="1" />
                  <line x1="38" y1="64" x2="72" y2="53" stroke="#94A3B8" strokeWidth="1" />
                  <polygon points="104,48 142,61 142,87 104,74" stroke="#334155" strokeWidth="1" fill="#FFFFFF" />
                </svg>
              </div>
              <div className="space-y-1.5">
                <h3 className="font-poster uppercase text-[19px] sm:text-[18px] lg:text-[21px] font-bold text-[#0F172A] leading-tight">
                  GLOBAL UI/UX
                </h3>
                <p className="text-[13.5px] lg:text-[14.5px] text-[#475569] leading-relaxed">
                  International Framer &amp; Webflow-grade engineering
                </p>
              </div>
            </div>
          </div>

          {/* 3 Large Double-Bordered Framed Preview Thumbnails */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6 pt-2">
            {miniPrevs.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => openEditor(tpl.id)}
                className="group border border-[#0F172A] p-2 sm:p-2.5 lg:p-3 bg-white cursor-pointer hover:border-[#1D56DB] transition-colors text-left"
              >
                <div className="aspect-[16/10] w-full overflow-hidden border border-[#94A3B8] bg-[#F8FAFC]">
                  <img
                    src={tpl.previewImage}
                    alt={tpl.englishName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top block group-hover:scale-[1.03] transition-transform duration-200"
                  />
                </div>
                <p className="mt-2.5 font-poster uppercase text-[13px] lg:text-[14px] font-bold text-[#0F172A] group-hover:text-[#1D56DB] transition-colors truncate">
                  {tpl.englishName}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 5: CLOSING CALL TO ACTION — Cohesive Royal Blue Blueprint Band */}
      <section className="bg-[#1D56DB] text-white border-b border-[#0F172A] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-8">
          <div className="relative border border-white/35 px-6 sm:px-10 lg:px-14 py-10 sm:py-14">
            {/* Corner + Registration Crop Marks */}
            <svg viewBox="0 0 11 11" aria-hidden="true" className="pointer-events-none absolute -top-[5.5px] -left-[5.5px] w-[11px] h-[11px] stroke-white/80" strokeWidth="1.2">
              <line x1="5.5" y1="0" x2="5.5" y2="11" />
              <line x1="0" y1="5.5" x2="11" y2="5.5" />
            </svg>
            <svg viewBox="0 0 11 11" aria-hidden="true" className="pointer-events-none absolute -top-[5.5px] -right-[5.5px] w-[11px] h-[11px] stroke-white/80" strokeWidth="1.2">
              <line x1="5.5" y1="0" x2="5.5" y2="11" />
              <line x1="0" y1="5.5" x2="11" y2="5.5" />
            </svg>
            <svg viewBox="0 0 11 11" aria-hidden="true" className="pointer-events-none absolute -bottom-[5.5px] -left-[5.5px] w-[11px] h-[11px] stroke-white/80" strokeWidth="1.2">
              <line x1="5.5" y1="0" x2="5.5" y2="11" />
              <line x1="0" y1="5.5" x2="11" y2="5.5" />
            </svg>
            <svg viewBox="0 0 11 11" aria-hidden="true" className="pointer-events-none absolute -bottom-[5.5px] -right-[5.5px] w-[11px] h-[11px] stroke-white/80" strokeWidth="1.2">
              <line x1="5.5" y1="0" x2="5.5" y2="11" />
              <line x1="0" y1="5.5" x2="11" y2="5.5" />
            </svg>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-12">
              <div className="space-y-4 max-w-[54ch]">
                <p className="font-mono text-[11px] font-bold tracking-[0.08em] text-white/85">
                  05. {lang === 'BN' ? 'কোড কারিগর স্টুডিও' : 'Code Karigor Studio'}
                </p>
                <h2
                  className="font-bold text-[clamp(1.95rem,4.4vw,3.15rem)] leading-[1.1] tracking-[-0.015em] text-white"
                  style={{ textWrap: 'balance' }}
                >
                  {lang === 'BN'
                    ? 'আপনার প্রোডাক্টের পেজ আজই লাইভ করুন।'
                    : 'Launch your product landing page today.'}
                </h2>
                <p className="text-[14.5px] sm:text-[16px] leading-[1.6] text-white/90">
                  {lang === 'BN'
                    ? '১০টি সহজ তথ্য দিয়ে অটো ল্যান্ডিং পেজ তৈরি করুন, অথবা ভিজ্যুয়াল এডিটরে নিজেই পছন্দমতো ডিজাইন করুন।'
                    : 'Generate a conversion-ready landing page from 10 fields, or customize every detail in the visual editor.'}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="h-12 px-7 bg-white hover:bg-[#0F172A] text-[#0F172A] hover:text-white text-[14px] font-bold rounded-[2px] border border-white hover:border-[#0F172A] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {lang === 'BN' ? 'ফ্রি পেজ তৈরি করুন →' : 'Create Free Page →'}
                </button>
                <button
                  type="button"
                  onClick={() => (onOpenVisualEditor ? onOpenVisualEditor() : openEditor())}
                  className="h-12 px-7 bg-transparent hover:bg-white/15 text-white border border-white text-[14px] font-bold rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {lang === 'BN' ? 'ভিজ্যুয়াল এডিটর' : 'Visual Editor'}
                </button>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-white/25 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[12.5px] sm:text-[13px] font-medium text-white/90">
              <span>{lang === 'BN' ? '৮টি রেডি টেমপ্লেট' : '8 Ready Templates'}</span>
              <span aria-hidden="true" className="text-white/50">·</span>
              <span>{lang === 'BN' ? 'ফর্ম ও ভিজ্যুয়াল এডিটর' : 'Form & Visual Editor'}</span>
              <span aria-hidden="true" className="text-white/50">·</span>
              <span>{lang === 'BN' ? 'একক HTML এক্সপোর্ট' : 'Single HTML Export'}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
