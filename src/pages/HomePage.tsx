import React, { useState } from 'react';
import {
  ArrowDownCircle,
  ArrowRight,
  ArrowUpRight,
  Zap,
  Sparkles,
  Image as ImageIcon,
  LayoutTemplate,
  CreditCard,
  ClipboardList,
  SlidersHorizontal,
  Download,
  Smartphone,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Edit,
  Eye,
  Trash2,
} from 'lucide-react';
import { Hero } from '../components/Hero';
import { LandingPageData, SavedLandingPageRecord } from '../components/GeneratedEcommerceLandingPage';
import { ServiceItem, PortfolioItem } from '../data/agencyData';
import { LANDING_TEMPLATES, LandingTemplateId, getTemplateMeta } from '../data/landingTemplates';
import { downloadSingleHtmlFile } from '../utils/exportLandingPageHtml';

interface HomePageProps {
  onOpenConsultation: () => void;
  onQuickStartBuilder?: (prefill: Partial<LandingPageData>) => void;
  onSelectTemplate?: (templateId: LandingTemplateId) => void;
  onNavigateToPortfolio: () => void;
  onOpenServiceDetails?: (serviceId: string) => void;
  onSelectService: (service: ServiceItem) => void;
  onSelectProject: (project: PortfolioItem) => void;
  onLaunchWithTemplate?: (template: Partial<LandingPageData>, openMode?: 'generator' | 'live') => void;
  onOpenAdminPanel?: () => void;
  savedPages?: SavedLandingPageRecord[];
  onOpenSavedPage?: (record: SavedLandingPageRecord, mode: 'live' | 'edit') => void;
  onDeleteSavedPage?: (id: string) => void;
}

const BENEFIT_ITEMS = [
  {
    title: '১০ সেকেন্ডে তাৎক্ষণিক পেজ তৈরি',
    desc: 'কোনো ডেভেলপারের জন্য অপেক্ষা নয়—পণ্যের তথ্য দেওয়ার সাথে সাথেই লাইভ পেজ রেডি!',
    Icon: Zap,
  },
  {
    title: 'AI কপি রাইটার (৬০+ শব্দ)',
    desc: 'শুধু পণ্যের নাম বললেই AI আপনার পণ্যের জন্য আকর্ষণীয় ও সেল-ফোকাসড বাংলা কপি লিখে দেবে।',
    Icon: Sparkles,
  },
  {
    title: 'অটোমেটিক প্রোডাক্ট ফটো ফিচার',
    desc: 'নিজের ছবি আপলোড করুন অথবা এক ক্লিকেই পণ্যের হাই-কোয়ালিটি ছবি খুঁজে নিন।',
    Icon: ImageIcon,
  },
  {
    title: '৬টি প্রুভেন বাংলাদেশী টেমপ্লেট',
    desc: 'রয়্যাল মেরুন, এমারেল্ড গ্রিন, স্পটলাইট ডার্কসহ হাই-কনভার্টিং রেডিমেড ডিজাইন।',
    Icon: LayoutTemplate,
  },
  {
    title: 'bKash, Nagad ও COD অর্ডার ফর্ম',
    desc: 'ভিজিটর যেন ১ ক্লিকেই নাম, ফোন ও ঠিকানা দিয়ে অর্ডার করতে পারে তার সহজ ফর্ম।',
    Icon: CreditCard,
  },
  {
    title: 'বিল্ট-ইন অর্ডার ও কুরিয়ার প্যানেল',
    desc: 'পেজ থেকে আসা সব অর্ডার Admin Panel-এ দেখুন এবং সহজে ম্যানেজ করুন।',
    Icon: ClipboardList,
  },
  {
    title: 'ক্লায়েন্ট-কন্ট্রোলড অপশনাল সেকশন',
    desc: 'কাস্টমার রিভিউ, প্যাকেজ বা অর্ডার ফর্ম—আপনি চাইলে ১ ক্লিকেই অন বা অফ রাখতে পারবেন।',
    Icon: SlidersHorizontal,
  },
  {
    title: '১-ক্লিকে সম্পূর্ণ HTML এক্সপোর্ট',
    desc: 'তৈরি করা ল্যান্ডিং পেজের সম্পূর্ণ HTML কোড ডাউনলোড করে যেকোনো হোস্টিংয়ে ব্যবহার করুন।',
    Icon: Download,
  },
  {
    title: '১০০% মোবাইল ও স্পিড অপ্টিমাইজড',
    desc: 'মোবাইল, ট্যাবলেট ও ডেস্কটপে দ্রুত লোড হয় এবং Facebook অ্যাডের জন্য পারফেক্ট।',
    Icon: Smartphone,
  },
];

const FAQ_ITEMS = [
  {
    q: 'Code Karigor দিয়ে কীভাবে মাত্র ১০ সেকেন্ডে ল্যান্ডিং পেজ বানানো যায়?',
    a: 'পছন্দের ডিজাইন সিলেক্ট করে পণ্যের নাম, দাম ও ছবি দিলেই আমাদের স্মার্ট স্টুডিও বিল্ডার সাথে সাথে সম্পূর্ণ ল্যান্ডিং পেজ ও অর্ডার ফর্ম তৈরি করে দেয়।',
  },
  {
    q: 'ল্যান্ডিং পেজ বানাতে কি কোনো কোডিং বা ডিজাইন জানতে হবে?',
    a: 'একেবারেই না! আপনি কোনো কোডিং জ্ঞান ছাড়াই সাধারণ ফর্ম পূরণ করে বা AI Copywriter ব্যবহার করে প্রফেশনাল ল্যান্ডিং পেজ তৈরি করতে পারবেন।',
  },
  {
    q: 'AI কি পণ্যের বিবরণ ও ছবি নিজেই তৈরি করে দিতে পারে?',
    a: 'হ্যাঁ! শুধু পণ্যের নাম বা ছোট একটি ধারণা দিলে আমাদের AI ৬০+ শব্দের পূর্ণাঙ্গ বাংলা সেলস কপি লিখে দেবে এবং এক ক্লিকেই পণ্যের হাই-কোয়ালিটি ছবি এনে দেবে।',
  },
  {
    q: 'পেজ তৈরি করার পর কি আমি HTML কোড ডাউনলোড করতে পারবো?',
    a: 'হ্যাঁ! আপনার ল্যান্ডিং পেজ তৈরি হয়ে গেলে ১ ক্লিকেই সম্পূর্ণ রেডি-টু-হোস্ট HTML ফাইল ডাউনলোড করতে পারবেন।',
  },
  {
    q: 'অর্ডার ফর্ম থেকে আসা অর্ডারগুলো কোথায় জমা হবে?',
    a: 'আপনার ল্যান্ডিং পেজ থেকে কাস্টমার অর্ডার করলে তা সরাসরি বিল্ট-ইন Admin Panel-এ জমা হবে, যেখান থেকে আপনি অর্ডার কনফার্ম ও ট্র্যাক করতে পারবেন।',
  },
  {
    q: 'রিভিউ, প্যাকেজ বা অর্ডার ফর্ম কি নিজের ইচ্ছেমতো অন/অফ করা যাবে?',
    a: 'অবশ্যই! বিল্ডারের ৪ নম্বর ধাপে আপনি চাইলে "কাস্টমার রিভিউ", "প্যাকেজ সিলেক্টর" এবং "অর্ডার ফর্ম" যেকোনোটি অন বা অফ রাখতে পারবেন।',
  },
  {
    q: 'মোবাইলের জন্য কি আলাদা করে ডিজাইন করতে হবে?',
    a: 'না, আমাদের প্রতিটি টেমপ্লেটই মোবাইল-ফার্স্ট রেস্পন্সিভ। স্টুডিও প্রিভিউতেই আপনি মোবাইল ও ডেস্কটপ ভিউ দেখে নিতে পারবেন।',
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  onOpenConsultation,
  onQuickStartBuilder,
  onSelectTemplate,
  savedPages = [],
  onOpenSavedPage,
  onDeleteSavedPage,
}) => {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [quickTitle, setQuickTitle] = useState('');
  const [quickPrice, setQuickPrice] = useState('');
  const [quickCategory, setQuickCategory] = useState('');
  const [quickPayments, setQuickPayments] = useState<'all' | 'cod'>('all');

  const handleBottomQuickLaunch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickTitle.trim()) return;
    const parsedOffer = parseInt(quickPrice, 10) || 950;
    const prefill: Partial<LandingPageData> = {
      templateId: 'emerald-split',
      productTitle: quickTitle.trim(),
      offerPrice: parsedOffer,
      regularPrice: Math.round(parsedOffer * 1.25),
      productCategory: quickCategory.trim() || 'অনলাইন স্টোর',
      applyOffer: true,
      paymentMethods:
        quickPayments === 'all'
          ? { cod: true, bkash: true, nagad: true }
          : { cod: true, bkash: false, nagad: false },
    };

    if (onQuickStartBuilder) {
      onQuickStartBuilder(prefill);
    } else {
      onOpenConsultation();
    }
  };

  const scrollToPricing = () => {
    const el = document.getElementById('pricing');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTemplates = () => {
    const el = document.getElementById('templates');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-white text-black">
      {/* 1. DEEP NAVY HERO SECTION */}
      <Hero
        onOpenConsultation={onOpenConsultation}
        onQuickStartBuilder={onQuickStartBuilder}
      />

      {/* SAVED PAGES BAR (When user has created pages locally) */}
      {savedPages.length > 0 && (
        <section className="bg-[#F7FAFC] py-10 border-b border-[#E2E8F0]">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-bn-display text-xl sm:text-2xl font-bold text-[#003366]">
                আপনার সেভ করা পেজসমূহ ({savedPages.length})
              </h2>
              <span className="text-xs text-[#4A5568]">
                Saved locally · রিফ্রেশেও মুছবে না
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {savedPages.map((item) => {
                const tplMeta = getTemplateMeta(item.data.templateId || 'royal-maroon');
                const price = item.data.offerPrice || item.data.regularPrice || 0;
                return (
                  <div
                    key={item.id}
                    className="bg-white border border-[#E2E8F0] rounded-[10px] p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#718096]">
                        <span className="truncate font-medium">{tplMeta.englishName}</span>
                        <span className="shrink-0 tabular-nums">{item.savedAt}</span>
                      </div>
                      <h3 className="text-sm font-bold text-[#003366] line-clamp-1">
                        {item.data.productTitle}
                      </h3>
                      <div className="text-xs font-bold text-[#FD7F30] tabular-nums">
                        {price > 0 ? `৳${price}` : 'Ready Page'}
                        {item.data.brandName ? ` · ${item.data.brandName}` : ''}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 pt-2.5 border-t border-[#EDF2F7]">
                      <button
                        type="button"
                        onClick={() => onOpenSavedPage?.(item, 'live')}
                        className="flex-1 inline-flex items-center justify-center gap-1 text-xs font-semibold bg-[#003366] hover:bg-[#002244] text-white px-2.5 py-1.5 rounded-[5px] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Eye className="w-3.5 h-3.5 shrink-0" />
                        <span>Live View</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenSavedPage?.(item, 'edit')}
                        className="inline-flex items-center justify-center gap-1 text-xs font-semibold bg-white hover:bg-[#F7FAFC] text-[#003366] border border-[#CBD5E1] px-2.5 py-1.5 rounded-[5px] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Edit className="w-3.5 h-3.5 shrink-0" />
                        <span>এডিট</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => downloadSingleHtmlFile(item.data)}
                        title="Download HTML"
                        className="p-1.5 bg-white hover:bg-[#F7FAFC] text-[#003366] border border-[#CBD5E1] rounded-[5px] transition-colors cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteSavedPage?.(item.id)}
                        title="Delete"
                        className="p-1.5 bg-white hover:bg-rose-50 text-[#718096] hover:text-rose-600 border border-[#CBD5E1] rounded-[5px] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 2. PLATFORM OVERVIEW 50/50 SPLIT SECTION matching landingpagebd.com */}
      <section id="about-us" className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            {/* Left: Clean Square Showcase Image */}
            <div className="w-full max-w-[500px] mx-auto lg:mx-0">
              <div className="rounded-[10px] overflow-hidden shadow-md border border-[#EDF2F7] bg-[#F7FAFC]">
                <img
                  src="/src/assets/images/about_conversion_growth_1795959413764.jpg"
                  alt="Self-Service E-Commerce Landing Page Builder"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-square object-cover"
                />
              </div>
            </div>

            {/* Right: Headline, Copy & Builder CTAs */}
            <div className="space-y-5 text-center lg:text-left">
              <h2 className="font-bn-display text-2xl sm:text-4xl lg:text-[42px] font-bold text-[#003366] leading-[1.16]">
                ডেভেলপার ছাড়াই নিজে বানান প্রফেশনাল ল্যান্ডিং পেজ!
              </h2>

              <p className="text-[#161616] text-sm sm:text-base lg:text-[17px] leading-relaxed font-medium">
                আগে একটি ল্যান্ডিং পেজ তৈরি করতে ডিজাইনার বা ডেভেলপারের কাছে গিয়ে হাজার হাজার টাকা খরচ এবং দিনের পর
                দিন অপেক্ষা করতে হতো। <strong className="font-bold">Code Karigor</strong>-এ আপনি শুধু পণ্যের নাম,
                দাম ও ছবি দিলেই <strong className="font-bold">মাত্র ১০ সেকেন্ডে</strong> ফানেল-অপ্টিমাইজড কাস্টম
                ল্যান্ডিং পেজ তৈরি হয়ে যাবে। আমাদের <strong className="font-bold">AI Copywriter</strong> নিজেই ৬০+
                শব্দের বিবরণ ও পণ্যের ছবি সাজিয়ে দেবে!
              </p>

              <p className="text-[#161616] text-base sm:text-lg font-bold">
                কোনো অপেক্ষা নয়—নিজেই নিজের পণ্যের ল্যান্ডিং পেজ তৈরি করে এখনই সেল শুরু করুন!
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#FD7F30] hover:bg-[#003366] text-white text-base font-medium rounded-[5px] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="w-5 h-5 shrink-0" />
                  <span>ফ্রি পেজ তৈরি করুন</span>
                </button>

                <button
                  type="button"
                  onClick={scrollToTemplates}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#003366] hover:bg-[#FD7F30] text-white text-base font-medium rounded-[5px] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>টেমপ্লেট দেখুন</span>
                  <ArrowDownCircle className="w-5 h-5 shrink-0" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. BENEFITS 3x3 DASHED-BORDER ICON GRID matching landingpagebd.com */}
      <section
        id="benefits"
        className="bg-[#F7FAFC] py-14 sm:py-20 border-y border-[#E2E8F0]"
      >
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
          <div className="text-center space-y-2 mb-10 sm:mb-12">
            <h2 className="font-bn-display text-2xl sm:text-4xl font-bold text-[#003366] leading-tight">
              কেন Code Karigor দিয়ে নিজেই ল্যান্ডিং পেজ তৈরি করবেন?
            </h2>
            <p className="text-base sm:text-2xl font-medium text-black">
              কোনো কোডিং ছাড়াই পণ্যের সেল বাড়ানোর সব স্মার্ট টুলস এক প্ল্যাটফর্মে!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFIT_ITEMS.map(({ title, desc, Icon }) => (
              <div
                key={title}
                className="bg-white border border-dashed border-[#003366]/65 hover:border-[#FD7F30] p-7 text-center transition-colors flex flex-col items-center"
              >
                <div className="w-14 h-14 rounded-full bg-black text-white flex items-center justify-center mb-4 shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-bn-display text-xl font-bold text-black mb-2">
                  {title}
                </h3>
                <p className="text-[15px] text-[#2D3748] leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. READY-MADE BANGLADESHI TEMPLATES (6 Templates Studio Integration) */}
      <section id="templates" className="bg-white py-14 sm:py-18 border-b border-[#E2E8F0]">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
          <div className="text-center space-y-2 mb-10">
            <p className="font-display text-sm font-semibold text-[#FD7F30] uppercase tracking-wider">
              Ready-Made Templates
            </p>
            <h2 className="font-bn-display text-2xl sm:text-4xl font-bold text-[#003366]">
              রেডিমেড বাংলাদেশী টেমপ্লেটসমূহ
            </h2>
            <p className="text-sm sm:text-base text-[#4A5568] max-w-2xl mx-auto">
              পছন্দের যেকোনো ডিজাইনে ক্লিক করে শুধু পণ্যের তথ্য দিন—মাত্র ১০ সেকেন্ডে আপনার ল্যান্ডিং পেজ রেডি!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {LANDING_TEMPLATES.map((tpl, index) => (
              <article
                key={tpl.id}
                onClick={() => (onSelectTemplate ? onSelectTemplate(tpl.id) : onOpenConsultation())}
                className="group bg-[#F9F9FB] rounded-[10px] border-2 border-[#E2E8F0] hover:border-[#FD7F30] overflow-hidden transition-all duration-200 flex flex-col cursor-pointer hover:-translate-y-0.5"
              >
                <div className="relative h-52 bg-white overflow-hidden border-b border-[#E2E8F0]">
                  <img
                    src={tpl.previewImage}
                    alt={`${tpl.name} (${tpl.englishName})`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top group-hover:object-bottom transition-all duration-[2400ms] ease-in-out"
                  />
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs text-[#4A5568]">
                      <span className="tabular-nums font-display">0{index + 1} · {tpl.englishName}</span>
                      <span
                        className="w-3 h-3 rounded-sm shrink-0 border border-black/15"
                        style={{ backgroundColor: tpl.primaryColor }}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="text-base font-bold text-[#003366] group-hover:text-[#FD7F30] transition-colors">
                      {tpl.name}
                    </h3>
                  </div>

                  <div className="pt-3 border-t border-dashed border-[#CBD5E1] flex items-center justify-between text-xs font-bold text-[#003366]">
                    <span>এই ডিজাইনে তৈরি করুন</span>
                    <ArrowUpRight className="w-4 h-4 text-[#FD7F30] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SELF-SERVICE PLATFORM PRICING SECTION matching landingpagebd.com */}
      <section id="pricing" className="bg-white py-14 sm:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
          <div className="text-center space-y-2.5 max-w-4xl mx-auto mb-12">
            <p className="font-display text-base sm:text-lg font-medium text-black">
              Simple &amp; Transparent Builder Plans
            </p>
            <h2 className="font-bn-display text-2xl sm:text-[36px] font-bold text-[#003366] leading-tight">
              আপনার বাজেটের মধ্যে ব্যবসার সেরা সল্যুশন
            </h2>
            <p className="text-sm sm:text-base text-black font-medium leading-relaxed">
              ফ্রি ট্রায়াল দিয়ে এখনই নিজে ল্যান্ডিং পেজ বানিয়ে দেখুন। আনলিমিটেড পেজ বিল্ড, AI কপি রাইটার,
              অর্ডার ও কুরিয়ার প্যানেল এবং ১-ক্লিকে HTML কোড এক্সপোর্টের জন্য নিচের সেরা প্ল্যানটি বেছে নিন।
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {/* CARD 1: Starter Free */}
            <div className="bg-[#F9F9FB] border-2 border-[#003366] rounded-[14px] flex flex-col justify-between overflow-hidden">
              <div>
                <div className="pt-7 px-5 text-center">
                  <h3 className="font-display text-[26px] font-bold text-black">Starter</h3>
                  <p className="text-sm font-medium text-black mt-1">
                    নতুন উদ্যোক্তা ও ফ্রি ট্রায়ালের জন্য
                  </p>
                </div>

                <div className="py-5 px-5 text-center flex items-start justify-center gap-1">
                  <span className="font-bn-display text-[48px] font-semibold text-black leading-none">
                    ফ্রি
                  </span>
                </div>

                <ul className="px-6 text-center text-[15px] text-black font-medium">
                  {[
                    '1 Landing Page Build',
                    'All 6 BD Templates Access',
                    'AI Copywriter Preview',
                    'Cash on Delivery Order Form',
                    'Instant Live Preview',
                  ].map((feat) => (
                    <li key={feat} className="py-3.5 relative">
                      <span>{feat}</span>
                      <span className="block mx-auto mt-3.5 w-[45%] border-b border-dashed border-[#D6D6D6]" />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 pb-9 px-6 text-center">
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="w-full max-w-[240px] py-2.5 border-2 border-[#FD7F30] bg-transparent hover:bg-[#FD9F5C] hover:border-[#FD9F5C] text-[#333333] hover:text-white text-lg font-medium rounded-[4px] transition-colors cursor-pointer"
                >
                  ফ্রি শুরু করুন
                </button>
              </div>
            </div>

            {/* CARD 2: Pro Seller (#61CE70 green border + Recommended ribbon) */}
            <div className="relative bg-[#F9F9FB] border-2 border-[#61CE70] rounded-[14px] flex flex-col justify-between overflow-hidden">
              <div className="absolute top-5 -left-9 w-36 bg-[#61CE70] text-white text-xs font-bold text-center py-1 -rotate-45 shadow-xs pointer-events-none">
                Recommended
              </div>

              <div>
                <div className="pt-7 px-5 text-center">
                  <h3 className="font-display text-[26px] font-bold text-black">Pro Seller</h3>
                  <p className="text-sm font-medium text-black mt-1">
                    অনলাইন শপ ও অ্যাড ক্যাম্পেইনের জন্য
                  </p>
                </div>

                <div className="py-5 px-5 text-center flex items-baseline justify-center gap-1">
                  <span className="text-2xl font-semibold text-black self-start mt-1">৳</span>
                  <span className="font-bn-display text-[52px] font-semibold text-black leading-none tabular-nums">
                    990
                  </span>
                  <span className="text-sm text-[#333333] font-medium">/ মাস</span>
                </div>

                <ul className="px-6 text-center text-[15px] text-black font-medium">
                  {[
                    'Unlimited Landing Pages',
                    'Full AI Copywriter (60+ Words)',
                    'Auto Product Photo Finder',
                    '1-Click HTML Code Download',
                    'Order & Courier Admin Panel',
                    'bKash, Nagad & COD Checkout',
                    'Client-Controlled Sections',
                  ].map((feat) => (
                    <li key={feat} className="py-3.5 relative">
                      <span>{feat}</span>
                      <span className="block mx-auto mt-3.5 w-[45%] border-b border-dashed border-[#D6D6D6]" />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 pb-9 px-6 text-center">
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="w-full max-w-[240px] py-2.5 border-2 border-[#FD7F30] bg-transparent hover:bg-[#FD9F5C] hover:border-[#FD9F5C] text-[#333333] hover:text-white text-lg font-medium rounded-[4px] transition-colors cursor-pointer"
                >
                  Pro শুরু করুন
                </button>
              </div>
            </div>

            {/* CARD 3: Agency (#FD7F30 orange border + Winner! badge + Solid Orange Button) */}
            <div className="relative bg-[#F9F9FB] border-2 border-[#FD7F30] rounded-[14px] flex flex-col justify-between overflow-hidden">
              <div className="absolute top-3 right-3 w-[68px] h-[68px] rounded-full bg-[#FD7F30] text-white text-xs font-bold flex items-center justify-center shadow-sm pointer-events-none">
                Winner!
              </div>

              <div>
                <div className="pt-7 px-5 text-center">
                  <h3 className="font-display text-[26px] font-semibold text-black">Agency</h3>
                  <p className="text-sm font-medium text-black mt-1">
                    একাধিক শপ ও ক্লায়েন্ট হ্যান্ডলিংয়ের জন্য
                  </p>
                </div>

                <div className="py-5 px-5 text-center flex items-baseline justify-center gap-1 flex-wrap">
                  <span className="text-2xl font-semibold text-black self-start mt-1">৳</span>
                  <span className="font-bn-display text-[52px] font-semibold text-black leading-none tabular-nums">
                    2990
                  </span>
                  <span className="text-sm text-[#333333] font-medium">/ মাস</span>
                </div>

                <ul className="px-6 text-center text-[15px] text-black font-medium">
                  {[
                    'Everything in Pro Seller',
                    'Multi-Shop Client Workspaces',
                    'Custom Domain Live Requests',
                    'Saved Page History & Versioning',
                    'Bulk Order Management Panel',
                    'Facebook Pixel & Tracking Ready',
                    'Full HTML Package Export',
                    'Custom Section Visibility Control',
                    'Priority Builder Support',
                  ].map((feat) => (
                    <li key={feat} className="py-3 relative">
                      <span>{feat}</span>
                      <span className="block mx-auto mt-3 w-[45%] border-b border-dashed border-[#D6D6D6]" />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 pb-9 px-6 text-center">
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="w-full max-w-[240px] py-2.5 border-2 border-[#FD7F30] bg-[#FD7F30] hover:bg-black hover:border-black text-white text-lg font-medium rounded-[4px] transition-colors cursor-pointer"
                >
                  বিল্ডার খুলুন
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQs SECTION matching landingpagebd.com */}
      <section id="faqs" className="bg-[#F7FAFC] py-14 sm:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6">
          <div className="text-center space-y-1.5 mb-10">
            <p className="font-display text-lg font-semibold text-[#003366]">FAQs</p>
            <h2 className="font-bn-display text-2xl sm:text-[28px] font-semibold text-black">
              আপনার কিছু প্রশ্নের উত্তর
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={item.q} className="space-y-1.5">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className={`w-full bg-white border border-[#EAEAEA] rounded-[10px] overflow-hidden flex items-center justify-between text-left transition-colors cursor-pointer ${
                      isOpen ? 'text-[#FD7F30]' : 'text-black hover:text-[#003366]'
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span className="w-14 sm:w-[70px] self-stretch bg-[#242424] text-[#EDEDED] flex items-center justify-center py-4 shrink-0">
                        <HelpCircle className="w-5 h-5" />
                      </span>
                      <span className="py-4 pr-2 text-base sm:text-lg font-medium leading-snug">
                        {item.q}
                      </span>
                    </div>

                    <span className="pr-4 sm:pr-5 text-[#333333] shrink-0">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="bg-white/80 border border-[#E8E8E8] rounded-[10px] p-5 sm:p-6 text-[15px] sm:text-base font-medium text-black leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. INSTANT PAGE BUILDER LAUNCH CARD (Matches landingpagebd.com bottom section style) */}
      <section id="contact" className="bg-[#FCFCFC] py-14 sm:py-20">
        <div className="max-w-[550px] mx-auto px-4 sm:px-6 text-center space-y-5">
          <div className="space-y-1.5">
            <p className="font-display text-xl font-bold uppercase text-black">Quick Launch</p>
            <h2 className="font-bn-display text-2xl sm:text-[32px] font-semibold text-[#003366]">
              এখনই আপনার পণ্যের ল্যান্ডিং পেজ বানান
            </h2>
          </div>

          <div>
            <button
              type="button"
              onClick={onOpenConsultation}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-[#003366] hover:bg-[#FD7F30] text-white text-lg font-medium rounded-[5px] transition-colors cursor-pointer"
            >
              <Sparkles className="w-5 h-5 shrink-0" />
              <span>পূর্ণাঙ্গ পেজ বিল্ডার খুলুন</span>
            </button>
          </div>

          <div className="bg-white rounded-[8px] border border-[#E2E8F0] p-6 sm:p-7 shadow-sm text-left">
            <form onSubmit={handleBottomQuickLaunch} className="space-y-4">
              <div>
                <input
                  type="text"
                  required
                  value={quickTitle}
                  onChange={(e) => setQuickTitle(e.target.value)}
                  placeholder="পণ্যের নাম লিখুন *"
                  aria-label="পণ্যের নাম"
                  className="w-full h-[43px] px-3.5 rounded-[5px] border border-[#003366] text-[15px] text-black placeholder:text-[#718096] focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                />
              </div>

              <div>
                <input
                  type="number"
                  required
                  min={1}
                  value={quickPrice}
                  onChange={(e) => setQuickPrice(e.target.value)}
                  placeholder="অফার প্রাইস (টাকায়) *"
                  aria-label="অফার প্রাইস"
                  className="w-full h-[43px] px-3.5 rounded-[5px] border border-[#003366] text-[15px] text-black placeholder:text-[#718096] focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                />
              </div>

              <div>
                <input
                  type="text"
                  value={quickCategory}
                  onChange={(e) => setQuickCategory(e.target.value)}
                  placeholder="পণ্যের ধরন / ক্যাটাগরি (যেমন: অর্গানিক ফুড, ফ্যাশন)"
                  aria-label="পণ্যের ক্যাটাগরি"
                  className="w-full h-[43px] px-3.5 rounded-[5px] border border-[#003366] text-[15px] text-black placeholder:text-[#718096] focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                />
              </div>

              <div className="space-y-2 pt-0.5">
                <p className="text-[15px] font-medium text-black">
                  বিকাশ / নগদ পেমেন্ট অপশন রাখতে চান?
                </p>
                <div className="flex flex-wrap items-center gap-5 text-[14px] text-black">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="bottomPayMode"
                      checked={quickPayments === 'all'}
                      onChange={() => setQuickPayments('all')}
                      className="w-4 h-4 accent-[#003366] cursor-pointer"
                    />
                    <span>হ্যাঁ, COD + bKash &amp; Nagad</span>
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="bottomPayMode"
                      checked={quickPayments === 'cod'}
                      onChange={() => setQuickPayments('cod')}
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
                <span>ডিজাইন ও পেজ তৈরি করুন</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
