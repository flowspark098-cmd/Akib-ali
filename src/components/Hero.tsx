import React, { useState } from 'react';
import { ArrowDown, ArrowRight, Play, Sparkles } from 'lucide-react';
import { LANDING_TEMPLATES, LandingTemplateId } from '../data/landingTemplates';
import { LandingPageData } from './GeneratedEcommerceLandingPage';

interface HeroProps {
  onOpenConsultation: () => void;
  onQuickStartBuilder?: (prefill: Partial<LandingPageData>) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConsultation, onQuickStartBuilder }) => {
  const [productTitle, setProductTitle] = useState('');
  const [offerPrice, setOfferPrice] = useState('');
  const [templateId, setTemplateId] = useState<LandingTemplateId>('emerald-split');
  const [acceptMobilePay, setAcceptMobilePay] = useState<'cod' | 'all'>('all');

  const scrollToTemplates = () => {
    const el = document.getElementById('templates');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleQuickStartSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productTitle.trim()) return;
    const parsedOffer = parseInt(offerPrice, 10) || 950;
    const prefill: Partial<LandingPageData> = {
      templateId,
      productTitle: productTitle.trim(),
      offerPrice: parsedOffer,
      regularPrice: Math.round(parsedOffer * 1.25),
      applyOffer: true,
      paymentMethods:
        acceptMobilePay === 'all'
          ? { cod: true, bkash: true, nagad: true }
          : { cod: true, bkash: false, nagad: false },
    };

    if (onQuickStartBuilder) {
      onQuickStartBuilder(prefill);
    } else {
      onOpenConsultation();
    }
  };

  return (
    <section
      id="top"
      className="relative bg-[#003366] text-white pt-10 pb-24 sm:pt-14 sm:pb-28 lg:pt-16 lg:pb-32 overflow-hidden"
    >
      {/* Subtle Gradient Overlay matching landingpagebd.com */}
      <div
        className="absolute inset-0 pointer-events-none opacity-15"
        style={{ backgroundImage: 'linear-gradient(93deg, #FFB53F 0%, #2957F2 100%)' }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1140px] mx-auto px-4 sm:px-6">
        {/* Centered Headline & Subheadline */}
        <div className="text-center space-y-4 max-w-5xl mx-auto">
          <h1
            className="font-bn-display font-semibold text-white leading-[1.16] tracking-tight"
            style={{ fontSize: 'clamp(1.95rem, 4.4vw, 3.85rem)', textWrap: 'balance' }}
          >
            মাত্র ১০ সেকেন্ডে আপনার পণ্যের High Converting Landing Page তৈরি করুন!
          </h1>

          <p className="text-[#ECECEC] text-sm sm:text-lg lg:text-[19px] leading-relaxed max-w-4xl mx-auto font-normal">
            কোনো কোডিং বা ডিজাইনার ছাড়াই শুধু পণ্যের নাম, দাম ও তথ্য দিয়েই নিজে বানিয়ে নিন প্রফেশনাল ই-কমার্স
            ল্যান্ডিং পেজ। সাথে পাচ্ছেন AI কপি রাইটার, অটো প্রোডাক্ট ফটো, COD অর্ডার ফর্ম ও ১-ক্লিকে HTML
            ডাউনলোড সুবিধা।
          </p>
        </div>

        {/* 2-Column Split: 60% Showcase & Dual CTA / 40% Instant Quick-Start Generator Card */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-7 items-center">
          {/* Left Column (60%): Showcase Frame + Heading + Joined Dual CTA */}
          <div className="lg:col-span-7 flex flex-col items-center text-center space-y-5">
            <div
              onClick={onOpenConsultation}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') onOpenConsultation();
              }}
              className="group relative w-full aspect-video rounded-[5px] overflow-hidden border border-white/20 bg-[#002244] shadow-2xl cursor-pointer"
            >
              <img
                src="/src/assets/images/agency_studio_hero_1795943470937.jpg"
                alt="Code Karigor Instant Landing Page Builder Preview"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001F3F]/80 via-[#001F3F]/25 to-transparent flex flex-col items-center justify-center p-4">
                <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#FD7F30] group-hover:bg-[#FFB53F] text-white group-hover:text-black flex items-center justify-center shadow-xl transition-colors">
                  <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-current ml-0.5" />
                </span>
                <span className="mt-3 text-sm sm:text-base font-semibold text-white bg-[#003366]/90 px-4 py-1.5 rounded-[5px] border border-white/20">
                  লাইভ ল্যান্ডিং পেজ বিল্ডার চালু করুন
                </span>
              </div>
            </div>

            <h2 className="font-bn-display text-xl sm:text-[28px] font-semibold text-white leading-snug pt-1">
              কোনো অপেক্ষা ছাড়াই এখনই নিজের পেজ তৈরি করুন
            </h2>

            {/* Joined Dual Split CTA matching landingpagebd.com */}
            <div className="inline-flex flex-col sm:flex-row w-full sm:w-auto rounded-[5px] overflow-hidden shadow-lg">
              <button
                type="button"
                onClick={onOpenConsultation}
                className="px-6 py-3 bg-[#FD7F30] hover:bg-[#FFB53F] text-white hover:text-black font-medium text-base sm:text-[17px] transition-colors inline-flex items-center justify-center gap-2.5 border-b sm:border-b-0 sm:border-r border-[#E8E8E8] cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>এখনই পেজ তৈরি করুন</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={scrollToTemplates}
                className="px-6 py-3 bg-white hover:bg-[#FFF7F2] text-black hover:text-[#FD7F30] font-medium text-base sm:text-[17px] transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap"
              >
                <span>রেডিমেড ডিজাইন দেখুন</span>
                <ArrowDown className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>

          {/* Right Column (40%): White Instant Quick-Start Builder Card */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-[5px] p-6 sm:p-7 shadow-2xl text-left">
              <h2 className="font-bn-display text-lg sm:text-[21px] font-bold text-[#003366] uppercase text-center leading-snug mb-5">
                পণ্যের তথ্য দিন — ১০ সেকেন্ডে পেজ বানান!
              </h2>

              <form onSubmit={handleQuickStartSubmit} className="space-y-4">
                <div>
                  <input
                    type="text"
                    required
                    value={productTitle}
                    onChange={(e) => setProductTitle(e.target.value)}
                    placeholder="আপনার পণ্যের নাম লিখুন *"
                    aria-label="আপনার পণ্যের নাম"
                    className="w-full h-[43px] px-3.5 rounded-[5px] border border-[#003366] text-[15px] text-black placeholder:text-[#718096] focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                  />
                </div>

                <div>
                  <input
                    type="number"
                    required
                    min={1}
                    value={offerPrice}
                    onChange={(e) => setOfferPrice(e.target.value)}
                    placeholder="পণ্যের অফার মূল্য (টাকায়) *"
                    aria-label="পণ্যের অফার মূল্য"
                    className="w-full h-[43px] px-3.5 rounded-[5px] border border-[#003366] text-[15px] text-black placeholder:text-[#718096] focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                  />
                </div>

                <div>
                  <select
                    value={templateId}
                    onChange={(e) => setTemplateId(e.target.value as LandingTemplateId)}
                    aria-label="ডিজাইন টেমপ্লেট বাছাই করুন"
                    className="w-full h-[43px] px-3 rounded-[5px] border border-[#003366] text-[15px] text-black bg-white focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                  >
                    {LANDING_TEMPLATES.map((tpl) => (
                      <option key={tpl.id} value={tpl.id}>
                        {tpl.name} ({tpl.englishName})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2 pt-0.5">
                  <p className="text-[15px] font-medium text-black">
                    অর্ডার ফর্মে কোন পেমেন্ট অপশন থাকবে?
                  </p>
                  <div className="flex flex-wrap items-center gap-5 text-[14px] text-black">
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="heroPayMode"
                        checked={acceptMobilePay === 'all'}
                        onChange={() => setAcceptMobilePay('all')}
                        className="w-4 h-4 accent-[#003366] cursor-pointer"
                      />
                      <span>COD + bKash &amp; Nagad</span>
                    </label>
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="heroPayMode"
                        checked={acceptMobilePay === 'cod'}
                        onChange={() => setAcceptMobilePay('cod')}
                        className="w-4 h-4 accent-[#003366] cursor-pointer"
                      />
                      <span>শুধু ক্যাশ অন ডেলিভারি</span>
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full h-[44px] bg-[#003366] hover:bg-[#002244] text-white font-semibold text-base rounded-[5px] transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <span>পেজ তৈরি শুরু করুন</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Negative Triangle Shape Divider matching landingpagebd.com */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none">
        <svg
          className="relative block w-full h-[54px] sm:h-[86px]"
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M500,97L0,0v100h1000V0L500,97z" fill="#FFFFFF" />
        </svg>
      </div>
    </section>
  );
};
