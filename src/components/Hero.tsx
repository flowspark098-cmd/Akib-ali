import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { LandingPageData } from './GeneratedEcommerceLandingPage';
import { LANDING_TEMPLATES, LandingTemplateId } from '../data/landingTemplates';
import heroStudioImg from '../assets/images/hero_studio_showcase_1798525112566.jpg';

interface HeroProps {
  onOpenConsultation: () => void;
  onQuickStartBuilder?: (prefill: Partial<LandingPageData>) => void;
  onSelectTemplate?: (templateId: LandingTemplateId) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenConsultation,
  onSelectTemplate,
}) => {
  const featured = LANDING_TEMPLATES.slice(0, 4);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeTemplate = featured[selectedIdx];

  const scrollToTemplates = () => {
    const el = document.getElementById('templates');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" className="bg-white pt-10 pb-14 sm:pt-14 sm:pb-20">
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Statement */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-[13px] font-semibold tracking-[0.01em] text-[#2563EB]">
              Code Karigor · Landing Page Studio
            </p>

            <h1
              className="font-heavy text-[clamp(2.25rem,3.9vw,3.35rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0F172A]"
              style={{ textWrap: 'balance' }}
            >
              Product pages built to turn clicks into orders.
            </h1>

            <p className="text-[15.5px] leading-[1.65] text-[#475569] max-w-[44ch]">
              Pick a ready template, edit directly like WordPress or fill a quick form, and take bKash, Nagad &amp; COD orders—কোনো কোডিং ছাড়াই।
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-1">
              <button
                type="button"
                onClick={onOpenConsultation}
                className="h-12 px-7 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[15px] font-semibold inline-flex items-center gap-2 transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <span>ফ্রি পেজ বানান</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={scrollToTemplates}
                className="text-[14.5px] font-semibold text-[#0F172A] hover:text-[#2563EB] border-b border-[#CBD5E1] hover:border-[#2563EB] pb-0.5 transition-colors cursor-pointer whitespace-nowrap"
              >
                View 8 templates
              </button>
            </div>

            <div className="pt-5 border-t border-[#E2E8F0] flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#64748B]">
              <span>8 Ready Designs</span>
              <span aria-hidden="true">·</span>
              <span>Visual &amp; Form Mode</span>
              <span aria-hidden="true">·</span>
              <span>HTML Export</span>
            </div>
          </div>

          {/* Right Photographic Stage with Clean Floating Template Preview */}
          <div className="lg:col-span-7 relative">
            <div className="relative rounded-2xl overflow-hidden bg-[#0F172A] aspect-[16/10]">
              <img
                src={heroStudioImg}
                alt="E-commerce studio desk with laptop and product packaging"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover block"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/65 via-[#0F172A]/10 to-transparent"
              />

              {/* Single Crisp Live Template Preview Card */}
              <button
                type="button"
                onClick={() =>
                  onSelectTemplate ? onSelectTemplate(activeTemplate.id) : onOpenConsultation()
                }
                className="group absolute bottom-4 left-4 right-4 sm:right-auto sm:w-[290px] bg-white rounded-xl overflow-hidden text-left shadow-[0_18px_40px_rgba(15,23,42,0.34)] transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#F1F5F9]">
                  <img
                    src={activeTemplate.previewImage}
                    alt={activeTemplate.englishName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top block group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="block text-[11px] text-[#64748B]">
                      Live preview · Template {selectedIdx + 1}
                    </span>
                    <span className="block text-[13px] font-bold text-[#0F172A] truncate">
                      {activeTemplate.englishName}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#2563EB] shrink-0" />
                </div>
              </button>
            </div>

            {/* Quiet Underline Template Switcher */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-3.5 text-[12.5px]">
              {featured.map((tpl, idx) => (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`pb-1 border-b transition-colors cursor-pointer whitespace-nowrap ${
                    selectedIdx === idx
                      ? 'border-[#2563EB] text-[#0F172A] font-semibold'
                      : 'border-transparent text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  0{idx + 1}. {tpl.englishName.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
