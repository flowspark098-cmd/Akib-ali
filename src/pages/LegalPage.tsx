import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Mail, Phone } from 'lucide-react';

interface LegalPageProps {
  type: 'privacy' | 'terms';
  onNavigateHome: () => void;
  onSwitchType?: (next: 'privacy' | 'terms') => void;
  onNavigateContact?: () => void;
  supportPhone?: string;
}

interface LegalClause {
  num: string;
  title: string;
  body: string[];
}

export const LegalPage: React.FC<LegalPageProps> = ({
  type,
  onNavigateHome,
  onSwitchType,
  onNavigateContact,
  supportPhone = '01804983626',
}) => {
  const [lang, setLang] = useState<'BN' | 'EN'>('BN');
  const isPrivacy = type === 'privacy';

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<'BN' | 'EN'>).detail;
      if (detail === 'BN' || detail === 'EN') setLang(detail);
    };
    window.addEventListener('ck-lang-change', handler);
    return () => window.removeEventListener('ck-lang-change', handler);
  }, []);

  const privacyClauses: LegalClause[] =
    lang === 'BN'
      ? [
          {
            num: '01',
            title: 'কোন তথ্য আমরা সংগ্রহ করি',
            body: [
              'কোড কারিগর স্টুডিও শুধুমাত্র সেবার প্রয়োজনে আপনি স্বেচ্ছায় যেসব তথ্য প্রদান করেন—যেমন আপনার নাম, মোবাইল বা WhatsApp নম্বর, ইমেইল ঠিকানা, শপের নাম এবং ল্যান্ডিং পেজ তৈরির বিবরণ—সেগুলোই সংগ্রহ করে।',
              'আপনি আমাদের প্ল্যাটফর্মে কোনো ল্যান্ডিং পেজ তৈরি বা লাইভ রিকোয়েস্ট পাঠালে শুধু ওই রিকোয়েস্ট প্রক্রিয়াকরণের জন্য প্রয়োজনীয় তথ্য সংরক্ষিত থাকে।',
            ],
          },
          {
            num: '02',
            title: 'তথ্যের ব্যবহার ও গোপনীয়তা',
            body: [
              'আপনার দেওয়া তথ্য শুধুমাত্র পেজ তৈরি, অর্ডার ব্যবস্থাপনা, সাপোর্ট প্রদান এবং প্রয়োজনীয় আপডেট জানানোর কাজে ব্যবহৃত হয়।',
              'কোড কারিগর কখনোই কোনো ক্লায়েন্টের ব্যক্তিগত তথ্য, কাস্টমার তালিকা বা পণ্যের বিবরণ তৃতীয় পক্ষের কাছে বিক্রি, ভাড়া বা বিনিময় করে না।',
            ],
          },
          {
            num: '03',
            title: 'পেমেন্ট ও আর্থিক নিরাপত্তা',
            body: [
              'বিকাশ, নগদ বা ব্যাংক ট্রান্সফারের ক্ষেত্রে আমরা শুধুমাত্র পেমেন্ট যাচাইয়ের জন্য প্রেরক নম্বর ও ট্রানজেকশন আইডি (TrxID) গ্রহণ করি।',
              'কোনো গ্রাহকের মোবাইল ব্যাংকিং পিন, পাসওয়ার্ড, ওটিপি বা কার্ড নম্বর কখনোই আমাদের সার্ভারে চাওয়া বা সংরক্ষণ করা হয় না।',
            ],
          },
          {
            num: '04',
            title: 'ব্রাউজার স্টোরেজ ও কুকিজ',
            body: [
              'আপনার কাজের সুবিধা ও দ্রুত লোডিংয়ের জন্য খসড়া ল্যান্ডিং পেজ, পছন্দের ভাষা (BN/EN) এবং কিছু সাধারণ সেটিংস আপনার ব্রাউজারের লোকাল স্টোরেজে সংরক্ষিত থাকতে পারে।',
              'আপনি চাইলে যেকোনো সময় ব্রাউজার সেটিংস থেকে এসব তথ্য মুছে ফেলতে পারেন।',
            ],
          },
          {
            num: '05',
            title: 'তথ্য সংশোধন ও মুছে ফেলার অধিকার',
            body: [
              'আপনার অ্যাকাউন্ট বা সংরক্ষিত কোনো তথ্য সংশোধন, আপডেট কিংবা স্থায়ীভাবে মুছে ফেলতে চাইলে আমাদের অফিসিয়াল ইমেইল বা WhatsApp নম্বরে যোগাযোগ করুন। যাচাই শেষে দ্রুত ব্যবস্থা নেওয়া হবে।',
            ],
          },
          {
            num: '06',
            title: 'নীতিমালা হালনাগাদ ও যোগাযোগ',
            body: [
              'সেবার মান উন্নয়ন ও প্রযোজ্য নিয়ম অনুসারে এই প্রাইভেসি পলিসি সময়ে সময়ে হালনাগাদ করা হতে পারে। গুরুত্বপূর্ণ কোনো পরিবর্তন হলে এই পেজে তারিখসহ প্রকাশ করা হবে।',
              `গোপনীয়তা সংক্রান্ত যেকোনো প্রশ্নে যোগাযোগ করুন: codekarigor2.0@gmail.com অথবা ${supportPhone}।`,
            ],
          },
        ]
      : [
          {
            num: '01',
            title: 'Information We Collect',
            body: [
              'Code Karigor only collects information you voluntarily provide while using our studio—such as your name, email address, phone or WhatsApp number, shop or brand name, and product page content.',
              'When submitting a live publishing request or custom inquiry, we retain only the details required to deliver and verify your request.',
            ],
          },
          {
            num: '02',
            title: 'Use of Data & Confidentiality',
            body: [
              'Collected information is used exclusively to generate your pages, manage orders inside your workspace, respond to support inquiries, and coordinate service delivery.',
              'We never sell, rent, or trade client personal information, customer order lists, or proprietary business briefs to third parties.',
            ],
          },
          {
            num: '03',
            title: 'Payment Verification & Security',
            body: [
              'For bKash, Nagad, or bank transfers, we only request the sender reference and transaction ID (TrxID) required to verify payment.',
              'We never request, process, or store mobile banking PINs, OTPs, passwords, or payment card numbers.',
            ],
          },
          {
            num: '04',
            title: 'Local Storage & Cookies',
            body: [
              'To keep your workflow fast, draft landing pages, display preferences (BN/EN), and basic session settings may be stored locally in your browser.',
              'You may clear browser storage at any time through your browser settings.',
            ],
          },
          {
            num: '05',
            title: 'Access, Correction & Deletion',
            body: [
              'You may request access to, correction of, or permanent deletion of your stored contact or account records by reaching out via email or phone.',
            ],
          },
          {
            num: '06',
            title: 'Policy Updates & Contact',
            body: [
              'This policy may be revised periodically as our platform evolves. Material updates will be reflected on this page with an updated effective date.',
              `For privacy inquiries, contact codekarigor2.0@gmail.com or call ${supportPhone}.`,
            ],
          },
        ];

  const termsClauses: LegalClause[] =
    lang === 'BN'
      ? [
          {
            num: '01',
            title: 'সেবার আওতা ও গ্রহণযোগ্যতা',
            body: [
              'কোড কারিগর ওয়েবসাইট ও ল্যান্ডিং পেজ স্টুডিও ব্যবহারের মাধ্যমে আপনি এই শর্তাবলিতে সম্মত হচ্ছেন। আমাদের প্ল্যাটফর্মে সিঙ্গেল-প্রোডাক্ট ল্যান্ডিং পেজ তৈরি, ভিজ্যুয়াল এডিটিং, HTML এক্সপোর্ট এবং কাস্টম ওয়েব ডেভেলপমেন্ট সেবা প্রদান করা হয়।',
            ],
          },
          {
            num: '02',
            title: 'ব্যবহারকারীর দায়িত্ব ও বৈধ কনটেন্ট',
            body: [
              'ল্যান্ডিং পেজে যুক্ত পণ্যের ছবি, বিবরণ, মূল্য, ডেলিভারি তথ্য এবং গ্রাহকের সাথে লেনদেনের সম্পূর্ণ দায়িত্ব ব্যবহারকারীর নিজের।',
              'বাংলাদেশের আইনবিরোধী, প্রতারণামূলক, নকল বা ক্ষতিকর কোনো পণ্য ও কনটেন্ট প্রচারের জন্য আমাদের প্ল্যাটফর্ম ব্যবহার করা সম্পূর্ণ নিষিদ্ধ।',
            ],
          },
          {
            num: '03',
            title: 'মূল্য, প্যাকেজ ও পেমেন্ট নীতি',
            body: [
              'আমাদের স্টুডিওতে ড্রাফট ল্যান্ডিং পেজ তৈরি, এডিট ও সেভ করা সম্পূর্ণ ফ্রি—এতে কোনো পেমেন্ট বাধ্যবাধকতা নেই।',
              'প্রতিটি ল্যান্ডিং পেজ লাইভ করার জন্য আলাদাভাবে চার্জ প্রযোজ্য: মাসিক ৳৪৯ (৩০ দিন) অথবা এককালীন ৳১৯৯ (চিরস্থায়ী)। কাস্টমার যত বেশি পেজ লাইভ করবেন, প্রতিটির জন্য আলাদাভাবে পেমেন্ট করতে হবে। বিকাশ, নগদ বা ব্যাংক ট্রান্সফারের মাধ্যমে প্রেরিত ট্রানজেকশন আইডি যাচাইয়ের পর সেবা সক্রিয় করা হয়।',
            ],
          },
          {
            num: '04',
            title: 'মেধাস্বত্ব ও ফাইল মালিকানা',
            body: [
              'চূড়ান্ত পেমেন্ট সম্পন্ন হওয়ার পর আপনি যে পেজ বা কাস্টম কোড তৈরি করেছেন, তার এক্সপোর্টকৃত HTML ও নিজস্ব কনটেন্টের পূর্ণ ব্যবহারিক অধিকার আপনার থাকবে।',
              'প্ল্যাটফর্মের মূল সফটওয়্যার আর্কিটেকচার ও স্টুডিও ব্র্যান্ড উপাদানের স্বত্ব কোড কারিগরের কাছে সংরক্ষিত থাকবে।',
            ],
          },
          {
            num: '05',
            title: 'সাপোর্ট, সংশোধন ও রিফান্ড নীতি',
            body: [
              'পেজ লাইভ করার আগে প্রিভিউ দেখে প্রয়োজনীয় সংশোধন করে নেওয়ার সুযোগ থাকবে। কারিগরি ত্রুটির কারণে কোনো কাজ সম্পন্ন করা সম্ভব না হলে যাচাই সাপেক্ষে প্রযোজ্য রিফান্ড বা সমমানের বিকল্প সমাধান প্রদান করা হবে।',
              'কাস্টম ডেলিভারি হওয়ার পর প্রোজেক্টভেদে নির্ধারিত সময় পর্যন্ত পোস্ট-লঞ্চ সাপোর্ট দেওয়া হয়।',
            ],
          },
          {
            num: '06',
            title: 'প্রযোজ্য আইন ও এখতিয়ার',
            body: [
              'এই শর্তাবলি বাংলাদেশের প্রচলিত আইন অনুসারে পরিচালিত ও ব্যাখ্যা করা হবে। যেকোনো মতবিরোধ পারস্পরিক আলোচনার মাধ্যমে দ্রুত সমাধানের চেষ্টা করা হবে।',
            ],
          },
        ]
      : [
          {
            num: '01',
            title: 'Scope of Service',
            body: [
              'By accessing or using Code Karigor, you agree to these Terms of Service. We provide a dual-engine landing page studio, visual editor, HTML export tools, and custom web development services.',
            ],
          },
          {
            num: '02',
            title: 'User Responsibility & Lawful Content',
            body: [
              'Users are solely responsible for the accuracy of product imagery, pricing, delivery claims, and customer fulfillment on any page they publish.',
              'Using the platform to promote fraudulent, counterfeit, misleading, or unlawful goods under the laws of Bangladesh is strictly prohibited.',
            ],
          },
          {
            num: '03',
            title: 'Pricing, Packages & Payment',
            body: [
              'Creating, editing, and saving draft landing pages inside the studio is completely free with no obligation.',
              'Publishing fees apply per individual landing page: ৳49/month (30 days) or ৳199 one-time (permanent). Customers pay separately for each live page. Activation begins once payment reference details (bKash, Nagad, or bank transfer TrxID) are verified.',
            ],
          },
          {
            num: '04',
            title: 'Intellectual Property & Ownership',
            body: [
              'Upon completion of applicable payment, you retain full rights to use your exported HTML landing page, brand copy, and uploaded media assets.',
              'Core studio software infrastructure and Code Karigor brand assets remain the intellectual property of Code Karigor.',
            ],
          },
          {
            num: '05',
            title: 'Revisions, Support & Refund Policy',
            body: [
              'Clients may review live previews and request agreed adjustments prior to final publication. If a paid service cannot be delivered due to a technical failure on our end, a proportional refund or equivalent credit will be issued.',
            ],
          },
          {
            num: '06',
            title: 'Governing Law',
            body: [
              'These terms are governed by and construed in accordance with the applicable laws of Bangladesh. Both parties agree to pursue good-faith resolution prior to formal escalation.',
            ],
          },
        ];

  const clauses = isPrivacy ? privacyClauses : termsClauses;
  const cleanPhone = supportPhone.replace(/[^0-9]/g, '');

  const scrollToClause = (num: string) => {
    const el = document.getElementById(`clause-${type}-${num}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-white min-h-screen text-[#0F172A]">
      {/* Signature Top Royal-Blue Blueprint Bar */}
      <div className="h-[4px] w-full bg-[#1D56DB]" />

      {/* Corporate Document Masthead */}
      <section className="bg-white border-b-[1.5px] border-[#0F172A]">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 py-10 sm:py-14 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-2 text-[13px] font-bold text-[#0F172A] hover:text-[#1D56DB] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{lang === 'BN' ? 'হোমপেজে ফিরুন' : 'Back to Home'}</span>
            </button>

            {/* Segmented Document Switcher */}
            {onSwitchType && (
              <div className="inline-flex border-[1.5px] border-[#0F172A] rounded-[2px] overflow-hidden">
                <button
                  type="button"
                  onClick={() => onSwitchType('privacy')}
                  className={`px-4 py-2 text-[12.5px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    isPrivacy
                      ? 'bg-[#1D56DB] text-white'
                      : 'bg-white text-[#0F172A] hover:bg-[#F8FAFC]'
                  }`}
                >
                  {lang === 'BN' ? 'প্রাইভেসি পলিসি' : 'Privacy Policy'}
                </button>
                <button
                  type="button"
                  onClick={() => onSwitchType('terms')}
                  className={`px-4 py-2 text-[12.5px] font-bold border-l-[1.5px] border-[#0F172A] transition-colors cursor-pointer whitespace-nowrap ${
                    !isPrivacy
                      ? 'bg-[#1D56DB] text-white'
                      : 'bg-white text-[#0F172A] hover:bg-[#F8FAFC]'
                  }`}
                >
                  {lang === 'BN' ? 'শর্তাবলি' : 'Terms of Service'}
                </button>
              </div>
            )}
          </div>

          <div className="space-y-3 max-w-[68ch]">
            <p className="font-mono text-[11px] font-bold tracking-[0.08em] text-[#1D56DB]">
              CODE KARIGOR · {isPrivacy ? 'PRIVACY DOCUMENT' : 'TERMS OF SERVICE'}
            </p>
            <h1
              className="font-bold text-[clamp(2rem,4.4vw,3.15rem)] leading-[1.1] tracking-[-0.02em] text-[#0F172A]"
              style={{ textWrap: 'balance' }}
            >
              {isPrivacy
                ? lang === 'BN'
                  ? 'প্রাইভেসি ও তথ্য সুরক্ষা নীতিমালা'
                  : 'Privacy & Data Protection Policy'
                : lang === 'BN'
                ? 'সেবা ব্যবহারের শর্তাবলি'
                : 'Terms of Service'}
            </h1>
            <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] font-medium text-[#475569]">
              <span>{lang === 'BN' ? 'ঢাকা, বাংলাদেশ' : 'Dhaka, Bangladesh'}</span>
              <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
              <span>{lang === 'BN' ? 'কার্যকর: ২০২৬' : 'Effective: 2026'}</span>
              <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
              <span>
                {lang === 'BN'
                  ? `মোট ${clauses.length}টি ধারা`
                  : `${clauses.length} Clauses`}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Two-Column Executive Legal Reader */}
      <section className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Index Rail */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="border-[1.5px] border-[#0F172A] bg-[#F8FAFC]">
              <div className="px-4 py-3 border-b-[1.5px] border-[#0F172A] bg-white">
                <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#0F172A]">
                  {lang === 'BN' ? 'সূচিপত্র' : 'Contents'}
                </h2>
              </div>
              <nav className="divide-y divide-[#CBD5E1]">
                {clauses.map((clause) => (
                  <button
                    key={clause.num}
                    type="button"
                    onClick={() => scrollToClause(clause.num)}
                    className="w-full px-4 py-3 flex items-baseline gap-3 text-left hover:bg-white transition-colors cursor-pointer group"
                  >
                    <span className="font-mono text-[11px] font-bold text-[#1D56DB] shrink-0">
                      {clause.num}
                    </span>
                    <span className="text-[13.5px] font-bold text-[#0F172A] group-hover:text-[#1D56DB] transition-colors leading-snug">
                      {clause.title}
                    </span>
                  </button>
                ))}
              </nav>
            </div>

            <div className="border-[1.5px] border-[#0F172A] bg-white p-5 space-y-3.5">
              <h3 className="text-[13px] font-extrabold text-[#0F172A]">
                {lang === 'BN' ? 'আইনি বা নীতিগত প্রশ্ন?' : 'Questions about this document?'}
              </h3>
              <div className="space-y-2 text-[13px] font-medium text-[#475569]">
                <a
                  href="mailto:codekarigor2.0@gmail.com"
                  className="flex items-center gap-2 hover:text-[#1D56DB] transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0 text-[#1D56DB]" />
                  <span className="truncate">codekarigor2.0@gmail.com</span>
                </a>
                <a
                  href={`tel:${cleanPhone}`}
                  className="flex items-center gap-2 hover:text-[#1D56DB] transition-colors font-mono"
                >
                  <Phone className="w-4 h-4 shrink-0 text-[#1D56DB]" />
                  <span>{supportPhone}</span>
                </a>
              </div>
              {onNavigateContact && (
                <button
                  type="button"
                  onClick={onNavigateContact}
                  className="w-full h-10 px-4 bg-[#1D56DB] hover:bg-[#0F172A] text-white text-[13px] font-bold rounded-[2px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>{lang === 'BN' ? 'যোগাযোগ পেজে যান' : 'Go to Contact Desk'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </aside>

          {/* Right Clause Ledger */}
          <div className="lg:col-span-8">
            <div className="border-t-[1.5px] border-[#0F172A] divide-y divide-[#CBD5E1]">
              {clauses.map((clause) => (
                <article
                  key={clause.num}
                  id={`clause-${type}-${clause.num}`}
                  className="py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-[64px_1fr] gap-3 sm:gap-6 scroll-mt-24"
                >
                  <span className="font-mono text-[22px] sm:text-[26px] font-bold text-[#1D56DB] leading-none tabular-nums">
                    {clause.num}
                  </span>
                  <div className="space-y-3 max-w-[68ch]">
                    <h2 className="text-[19px] sm:text-[21px] font-extrabold text-[#0F172A] leading-snug">
                      {clause.title}
                    </h2>
                    <div className="space-y-2.5 text-[14.5px] sm:text-[15.5px] leading-[1.75] text-[#334155]">
                      {clause.body.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Bottom Navigation Between Legal Docs */}
            <div className="mt-8 pt-6 border-t-[1.5px] border-[#0F172A] flex flex-wrap items-center justify-between gap-4">
              {onSwitchType && (
                <button
                  type="button"
                  onClick={() => {
                    onSwitchType(isPrivacy ? 'terms' : 'privacy');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 text-[14px] font-bold text-[#0F172A] hover:text-[#1D56DB] transition-colors cursor-pointer"
                >
                  <span>
                    {isPrivacy
                      ? lang === 'BN'
                        ? 'পরবর্তী: সেবা ব্যবহারের শর্তাবলি'
                        : 'Next: Terms of Service'
                      : lang === 'BN'
                      ? 'পরবর্তী: প্রাইভেসি পলিসি'
                      : 'Next: Privacy Policy'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}

              <button
                type="button"
                onClick={onNavigateHome}
                className="text-[13.5px] font-bold text-[#475569] hover:text-[#0F172A] transition-colors cursor-pointer"
              >
                {lang === 'BN' ? 'হোমপেজে ফিরে যান' : 'Return Home'}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
