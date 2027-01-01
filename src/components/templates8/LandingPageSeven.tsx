import { AlertCircle, CheckCircle2, Phone } from 'lucide-react';
import OrderFormThree from './OrderFormThree';
import { DynamicTemplateProps, resolveTemplateContent } from './templateTypes';
import { OptionalPackagesSection, OptionalReviewsSection } from './OptionalSections';

const DEFAULT_BEETROOT_HERO = '/assets/templates8/images/beetroot_jar_podium_1798435084139.jpg';
const DEFAULT_BEETROOT_JARS = '/assets/templates8/images/beetroot_benefits_jars_1798435084964.jpg';

const DEFAULT_BENEFITS = [
  'ফ্যাটি লিভার ভালো করে।',
  'উচ্চ রক্তচাপ এবং রক্তে শর্করার মাত্রা নিয়ন্ত্রণ',
  'স্মৃতি শক্তি বাড়াতে সাহায্য করে',
  'হৃদরোগের সমস্যা কমায়',
  'ডায়াবেটিস নিয়ন্ত্রণে রাখে',
  'কিডনি ও লিভার ভালো রাখে',
  'রোগ প্রতিরোধ ক্ষমতা বৃদ্ধি করে',
];

const DEFAULT_OUR_POINTS = [
  '১০০% প্রাকৃতিক ও অরিজিনাল পণ্য।',
  'প্রাকৃতিক রঙ, মান ও খাঁটি ঘ্রাণ।',
  'কোনো ক্ষতিকর কেমিক্যাল বা প্রিজারভেটিভ নেই।',
  'সঠিকভাবে প্যাকেজিংয়ের ফলে দীর্ঘস্থায়ী।',
];

const MARKET_POINTS = [
  'কৃত্রিম রঙ বা প্রিজারভেটিভ মেশানো হয়',
  'কৃত্রিম রঙের কারণে অস্বাভাবিক উজ্জ্বল',
  'অনেক সময় কৃত্রিম ফ্লেভার থাকে',
  'অনেক সময় আর্দ্রতা ধরে রাখে, দ্রুত নষ্ট হয়',
];

export default function LandingPageSeven({ data, onPlaceOrder }: DynamicTemplateProps) {
  const c = resolveTemplateContent(data, [DEFAULT_BEETROOT_HERO, DEFAULT_BEETROOT_JARS], {
    productTitle: 'ওষুধ ছাড়া উচ্চ রক্তচাপ নিয়ন্ত্রণের গ্যারান্টি',
    brandName: 'CDB FOOD',
    benefitsHeading: 'পণ্যের উপকারিতা সমূহ',
    benefits: DEFAULT_BENEFITS,
    whyChoose: DEFAULT_OUR_POINTS,
    ctaText: 'অর্ডার করুন',
    regularPrice: 650,
    offerPrice: 500,
    unitLabel: 'পিস',
  });

  const scrollToOrderForm = () => {
    const el = document.getElementById('order-form-7');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#1f2426] flex flex-col">
      {/* Top White Bar */}
      <header className="w-full bg-white border-b border-gray-100 py-3 px-4 sm:px-8">
        <div className="max-w-[1060px] mx-auto flex items-center justify-between gap-4">
          <div className="flex flex-col leading-none">
            <span className="text-xs font-extrabold tracking-wide text-[#5b1126]">
              {c.brandName}
            </span>
          </div>

          <a
            href={c.telHref}
            className="bg-[#5b1126] hover:bg-[#460d1e] text-white text-xs font-bold px-5 py-2 rounded-full transition-colors whitespace-nowrap"
          >
            Contact us
          </a>
        </div>
      </header>

      {/* Deep Maroon Hero Split Banner */}
      <section className="relative w-full bg-[#5b1126] text-white py-10 sm:py-16 px-4 sm:px-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_75%_50%,rgba(168,38,74,0.38),transparent_60%)]"
        />
        <div className="relative z-10 max-w-[1000px] mx-auto grid grid-cols-1 md:grid-cols-[1.08fr_0.92fr] gap-8 items-center">
          <div className="text-center md:text-left">
            <h1 className="text-[30px] sm:text-[42px] md:text-[46px] font-bold leading-[1.22] text-[#ffd000] text-balance">
              {c.productTitle}
            </h1>
            <p className="mt-4 max-w-[460px] mx-auto md:mx-0 text-[13.5px] sm:text-[15.5px] leading-[1.7] text-white/95">
              {c.benefitsIntroText}
            </p>
            <button
              type="button"
              onClick={scrollToOrderForm}
              className="font-headline mt-6 bg-[#e11d2e] hover:bg-[#c81827] border-2 border-white/90 text-white font-bold text-sm sm:text-base px-8 py-2.5 rounded-none shadow-md transition-all cursor-pointer min-h-[42px] whitespace-nowrap"
            >
              {c.ctaText}
            </button>
          </div>

          <div className="flex justify-center">
            <div className="w-full max-w-[360px] rounded-2xl overflow-hidden shadow-[0_14px_38px_rgba(0,0,0,0.35)] bg-[#5b1126]">
              <img
                src={c.primaryImage}
                alt={c.productTitle}
                referrerPolicy="no-referrer"
                className="w-full aspect-square object-cover block"
              />
            </div>
          </div>
        </div>
      </section>

      <main className="flex-1 w-full bg-white">
        {/* Section 2: White Benefits Split Section */}
        <section className="max-w-[920px] mx-auto px-4 py-12 sm:py-16">
          <div className="text-center mb-9">
            <h2 className="text-2xl sm:text-[32px] font-bold text-[#5b1126]">
              {c.benefitsHeading}
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-[#3b3335]">
              {c.packageSummaryText}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="rounded-2xl overflow-hidden border-2 border-[#2a4a2d]/20 shadow-md bg-[#f8f9f5] relative">
              <div className="bg-gradient-to-b from-white/95 to-transparent px-4 py-2 text-center">
                <p className="text-xs sm:text-sm font-bold text-[#1f5c2e]">
                  {c.badgeTag}
                </p>
              </div>
              <img
                src={c.secondaryImage}
                alt={c.productTitle}
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover block"
              />
            </div>

            <div>
              <ul className="space-y-2.5 text-[14.5px] sm:text-[16px] text-[#3a252b] font-medium">
                {c.benefitsList.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#5b1126] shrink-0 mt-1"
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={scrollToOrderForm}
                className="font-headline mt-6 w-full sm:w-auto sm:min-w-[200px] bg-[#e11d2e] hover:bg-[#c81827] border border-[#1a1a1a] text-white font-bold text-sm px-8 py-2.5 rounded-none shadow-xs transition-all cursor-pointer min-h-[42px]"
              >
                {c.ctaText}
              </button>
            </div>
          </div>
        </section>

        {/* Section 3: Deep Maroon Comparison (আমরা VS অন্যরা) */}
        <section className="w-full bg-[#5b1126] text-white py-12 sm:py-16 px-4">
          <div className="max-w-[920px] mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-[30px] font-bold text-[#ffd000]">
                আমরা VS অন্যরা
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-white/90">
                চলুন জেনে নেওয়া যাক বাজারের সাধারণ পণ্য আর আমাদের {c.productTitle}-এর পার্থক্য
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-12 items-stretch">
              <div className="border-2 border-[#ffd000] rounded-[4px] p-5 sm:p-6 bg-[#4b0e20]">
                <h3 className="text-center text-lg sm:text-xl font-bold text-[#ffd000] pb-2 mb-4 border-b border-white/15">
                  আমাদের পণ্য ({c.brandName})
                </h3>
                <ul className="space-y-2.5 text-[13.5px] sm:text-[14.5px] text-white/95">
                  {c.whyChooseList.slice(0, 4).map((line, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-[#ffd000] shrink-0 mt-0.5"
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-2 border-[#ffd000] rounded-[4px] p-5 sm:p-6 bg-[#4b0e20]">
                <h3 className="text-center text-lg sm:text-xl font-bold text-[#ffd000] pb-2 mb-4 border-b border-white/15">
                  বাজারের অন্যান্য পণ্য
                </h3>
                <ul className="space-y-2.5 text-[13.5px] sm:text-[14.5px] text-white/95">
                  {MARKET_POINTS.map((line, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <AlertCircle
                        className="w-4 h-4 text-[#ffd000] shrink-0 mt-0.5"
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <OptionalReviewsSection c={c} accentColor="#5b1126" />
        <OptionalPackagesSection
          c={c}
          accentColor="#5b1126"
          ctaColor="#e11d2e"
          bgTint="#fbf4f6"
          onOrderClick={scrollToOrderForm}
        />

        {/* Section 4: Floating Callout Banner */}
        <section className="max-w-[920px] mx-auto px-4 py-12">
          <div className="bg-[#5b1126] border-2 border-[#ffd000] rounded-[6px] py-8 px-5 text-center text-white shadow-md">
            <h2 className="text-xl sm:text-[26px] font-bold mb-4">
              ফোনে অর্ডার করুন অথবা প্রয়োজনে কল করুন
            </h2>
            <a
              href={c.telHref}
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-[#5b1126] font-bold text-sm px-8 py-2.5 rounded-full transition-colors min-h-[40px]"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">ফোন করুন: {c.whatsappNumber}</span>
            </a>
          </div>
        </section>

        {c.showCheckout && (
          <OrderFormThree
            productName={c.productTitle}
            productPrice={c.unitPrice}
            productImage={c.primaryImage}
            variant="maroon"
            sectionId="order-form-7"
            showHeader={true}
            headerTitle={c.checkoutHeading}
            insideDhakaCharge={c.insideDhakaCharge}
            outsideDhakaCharge={c.outsideDhakaCharge}
            paymentPhone={c.whatsappNumber}
            onPlaceOrder={onPlaceOrder}
          />
        )}
      </main>

      <footer className="w-full bg-black text-gray-300 py-4 px-6 text-[11.5px]">
        <div className="max-w-[1060px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>Copyright by © 2026 {c.brandName}</p>
          <p className="text-gray-400">সর্বস্বত্ব সংরক্ষিত</p>
        </div>
      </footer>
    </div>
  );
}
