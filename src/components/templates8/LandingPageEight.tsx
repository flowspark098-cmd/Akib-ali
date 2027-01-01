import { useEffect, useState } from 'react';
import { CheckCircle2, Play, X } from 'lucide-react';
import OrderFormOne from './OrderFormOne';
import { DynamicTemplateProps, resolveTemplateContent } from './templateTypes';
import { OptionalPackagesSection } from './OptionalSections';

const DEFAULT_NOGAS_JAR = '/assets/templates8/images/nogas_powder_jar_1798435084618.jpg';

const DEFAULT_HERO_CHECKLIST = [
  'গ্যাস্ট্রিক সমস্যা দূর হবে।',
  'কোষ্ঠকাঠিন্য সমস্যা দূর হবে।',
  'খাবার রুচি বাড়াবে।',
  'বুক জ্বালাপোড়া বন্ধ হবে।',
  'বদহজম হবে না।',
  'পেট ফাঁপা সমস্যা হবে না।',
];

const DEFAULT_WHY_BUY_LEFT = [
  'এটি সেবনের ৫ মিনিটের মধ্যে আপনার পেটের সমস্ত গ্যাস বের হয়ে যাবে।',
  'নিয়মমতো সেবন করার ফলে গ্যাস্ট্রিকের দীর্ঘস্থায়ী সমাধান পাবেন ইনশাআল্লাহ।',
  '২ থেকে ৩ মাস সেবন করলে আর অন্য কোনো ঔষধ ব্যবহার করতে হবে না।',
  'পেটের গ্যাস, বুক জ্বালাপোড়া, টক ঢেকুর, বমি ভাব, ক্ষুধামন্দা ও কোষ্ঠকাঠিন্য দূর হবে।',
  'এটি সেবনে কোনো রকম পার্শ্বপ্রতিক্রিয়া নেই।',
];

const REVIEW_TONES = [
  'from-[#4f2634] to-[#2e1620]',
  'from-[#28382e] to-[#17211b]',
  'from-[#2d2c3c] to-[#191824]',
  'from-[#25362c] to-[#132018]',
  'from-[#3a2a3b] to-[#201621]',
  'from-[#2e2b27] to-[#191714]',
];

export default function LandingPageEight({ data, onPlaceOrder }: DynamicTemplateProps) {
  const c = resolveTemplateContent(data, [DEFAULT_NOGAS_JAR], {
    productTitle: 'গ্যাস্ট্রিক থেকে স্থায়ীভাবে মুক্তি নিন',
    brandName: 'OFFICIAL BD STORE',
    benefitsHeading: 'কেন আপনি এই পণ্যটি ব্যবহার করবেন ?',
    benefits: DEFAULT_HERO_CHECKLIST,
    whyChooseHeading: 'আমাদের থেকে কেন কিনবেন ?',
    whyChoose: DEFAULT_WHY_BUY_LEFT,
    ctaText: 'অর্ডার করুন',
    regularPrice: 950,
    offerPrice: 750,
    unitLabel: 'বয়াম',
  });

  const initialTotalSeconds = Math.max(
    0,
    c.countdownDays * 86400 + c.countdownHours * 3600 + 57 * 60 + 52
  );
  const [secondsLeft, setSecondsLeft] = useState(initialTotalSeconds);
  const [activeReview, setActiveReview] = useState<{
    name: string;
    location: string;
    quote: string;
  } | null>(null);

  useEffect(() => {
    setSecondsLeft(initialTotalSeconds);
  }, [initialTotalSeconds]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const days = String(Math.floor(secondsLeft / 86400)).padStart(2, '0');
  const hours = String(Math.floor((secondsLeft % 86400) / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  const scrollToOrderForm = () => {
    const el = document.getElementById('order-form-8');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#1f2426] flex flex-col">
      {/* Top Urgency White Strip with Live Countdown */}
      <div className="w-full bg-white border-b border-gray-100 py-2.5 px-4">
        <div className="max-w-[960px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={scrollToOrderForm}
            className="font-headline bg-[#e11d2e] hover:bg-[#c81827] text-white text-[11px] sm:text-xs font-bold px-3.5 py-1.5 rounded-none cursor-pointer whitespace-nowrap"
          >
            {c.ctaText} +
          </button>

          <div
            className="flex items-center gap-1.5 text-[#111827] tabular-nums"
            aria-label="Offer countdown"
          >
            {[
              { val: days, lbl: 'DAYS' },
              { val: hours, lbl: 'HRS' },
              { val: minutes, lbl: 'MINS' },
              { val: seconds, lbl: 'SECS' },
            ].map((unit, idx) => (
              <div key={unit.lbl} className="flex items-center gap-1.5">
                <div className="text-center leading-none">
                  <span className="block text-sm sm:text-base font-bold">
                    {unit.val}
                  </span>
                  <span className="block text-[8px] font-semibold text-gray-500 mt-0.5">
                    {unit.lbl}
                  </span>
                </div>
                {idx < 3 && (
                  <span className="text-sm font-bold text-gray-400 -mt-2">:</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Vibrant Emerald Green Hero */}
      <section className="w-full bg-[#009944] text-white py-9 sm:py-12 px-4 text-center">
        <div className="max-w-[820px] mx-auto">
          <h1 className="text-[28px] sm:text-[38px] md:text-[42px] font-bold leading-snug">
            {c.productTitle}
          </h1>
          <p className="mt-2 max-w-[660px] mx-auto text-[12px] sm:text-[13.5px] leading-relaxed text-white/95">
            {c.benefitsIntroText}
          </p>

          {/* Pale Mint Infographic Card */}
          <div className="mt-6 max-w-[640px] mx-auto rounded-[6px] bg-gradient-to-br from-[#ecf9f1] via-[#e2f5ea] to-[#cdebd8] p-5 sm:p-6 text-[#1a2b20] shadow-[0_10px_28px_rgba(0,0,0,0.18)]">
            <h2 className="text-[19px] sm:text-[24px] font-bold text-[#0b3d1e] mb-4">
              {c.benefitsHeading}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-[1.15fr_0.85fr] gap-5 items-center text-left">
              <ul className="border-2 border-[#009944]/65 bg-white/60 rounded-[8px] p-4 space-y-2 text-[13px] sm:text-[14px] font-bold text-[#0b5c2d]">
                {c.benefitsList.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-[#009944] shrink-0"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex justify-center">
                <div className="w-[180px] sm:w-[200px] rounded-[8px] overflow-hidden shadow-md bg-[#eff8f2]">
                  <img
                    src={c.primaryImage}
                    alt={c.productTitle}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[3/4] object-cover block"
                  />
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToOrderForm}
            className="font-headline mt-7 bg-[#007a36] hover:bg-[#00662c] border-2 border-white text-white font-bold text-base px-10 py-2.5 rounded-none shadow-md transition-all cursor-pointer min-h-[44px]"
          >
            {c.ctaText}
          </button>
        </div>
      </section>

      <main className="flex-1 w-full bg-white">
        {/* Section 2: Floating White Card with Overlapping Green Pill Header */}
        <section className="max-w-[920px] mx-auto px-4 py-12 sm:py-16">
          <div className="relative border border-gray-200 rounded-[12px] shadow-[0_6px_26px_rgba(0,0,0,0.08)] bg-white px-5 sm:px-8 pt-10 pb-8">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#009944] text-white font-bold text-xs sm:text-sm px-6 py-2 rounded-full shadow-sm whitespace-nowrap">
              {c.whyChooseHeading}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[1.06fr_0.94fr] gap-7 items-center">
              <ul className="divide-y divide-[#009944]/20 text-[13.5px] sm:text-[14.5px] text-[#0b5c2d] font-medium">
                {c.whyChooseList.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 py-2.5 leading-relaxed">
                    <CheckCircle2
                      className="w-4 h-4 text-[#009944] shrink-0 mt-1"
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Highlight Ingredient Poster Card */}
              <div className="rounded-[8px] bg-gradient-to-br from-[#eff9c8] via-[#f5fadf] to-[#dff3df] border border-[#009944]/20 p-4 sm:p-5 shadow-xs">
                <p className="text-right text-sm sm:text-base font-bold text-[#0b5c2d] leading-snug mb-3">
                  {c.packageSummaryText}
                </p>

                <div className="grid grid-cols-[1.1fr_0.9fr] gap-3 items-center">
                  <ul className="bg-white/85 border border-[#0b5c2d]/40 rounded-[6px] p-3 space-y-1.5 text-[11px] sm:text-xs font-bold text-[#0b3d1e]">
                    {c.whyChooseList.slice(0, 5).map((b, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-[#009944] shrink-0"
                          strokeWidth={2.4}
                        />
                        <span className="line-clamp-1">{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="rounded-[6px] overflow-hidden shadow-sm bg-[#eff8f2]">
                    <img
                      src={c.secondaryImage}
                      alt={c.productTitle}
                      referrerPolicy="no-referrer"
                      className="w-full aspect-[3/4] object-cover block"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 text-center">
              <button
                type="button"
                onClick={scrollToOrderForm}
                className="font-headline bg-[#009944] hover:bg-[#007a36] text-white font-bold text-sm sm:text-base px-12 py-2.5 rounded-none shadow-xs transition-all cursor-pointer min-h-[42px]"
              >
                {c.ctaText}
              </button>
            </div>
          </div>
        </section>

        <OptionalPackagesSection
          c={c}
          accentColor="#009944"
          ctaColor="#007a36"
          bgTint="#f2fbf5"
          onOrderClick={scrollToOrderForm}
        />

        {/* Section 3: Emerald Customer Video Review Grid */}
        <section className="w-full bg-gradient-to-b from-[#069948] to-[#00b050] text-white py-12 sm:py-16 px-4">
          <div className="max-w-[960px] mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-xl sm:text-[28px] font-bold">
                {c.reviewsHeading}
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-white/95">
                হাজার হাজার সন্তুষ্ট কাস্টমারের বাস্তব অভিজ্ঞতা ও মতামত।
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {c.reviewsList.map((review, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() =>
                    setActiveReview({
                      name: review.name,
                      location: review.city,
                      quote: review.quote,
                    })
                  }
                  className={`group relative rounded-[6px] overflow-hidden border border-white/25 shadow-md aspect-[16/10] bg-gradient-to-br ${
                    REVIEW_TONES[idx % REVIEW_TONES.length]
                  } text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-white`}
                >
                  <div className="absolute inset-0 p-3 flex flex-col justify-between">
                    <div className="flex items-center gap-2 text-white">
                      <span className="w-6 h-6 rounded-full bg-white text-[#009944] text-[10px] font-bold flex items-center justify-center shrink-0">
                        {review.name.slice(0, 1)}
                      </span>
                      <span className="text-[11px] font-bold truncate">
                        {review.name} · {review.city}
                      </span>
                    </div>

                    <div className="flex items-end justify-between gap-2">
                      <div className="w-11 h-14 rounded-[4px] overflow-hidden border border-white/40 bg-[#eff8f2] shrink-0">
                        <img
                          src={c.primaryImage}
                          alt=""
                          aria-hidden="true"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-[10.5px] leading-snug text-white/90 line-clamp-2 flex-1">
                        “{review.quote}”
                      </p>
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <span className="w-12 h-8 bg-[#ff0000] group-hover:scale-110 transition-transform rounded-md flex items-center justify-center shadow-lg">
                      <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {c.showCheckout && (
          <OrderFormOne
            productName={c.productTitle}
            productPrice={c.unitPrice}
            productImage={c.primaryImage}
            variant="emerald"
            sectionId="order-form-8"
            headerTitle={c.checkoutHeading}
            onPlaceOrder={onPlaceOrder}
          />
        )}
      </main>

      <footer className="w-full bg-[#0b3d1e] text-white/85 text-center py-4 px-4 text-[11.5px]">
        Copyright © 2026 <strong className="text-white">{c.brandName}</strong>. All Rights Reserved.
      </footer>

      {/* Review Preview Modal */}
      {activeReview && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveReview(null)}
        >
          <div
            className="bg-white rounded-xl max-w-md w-full p-6 text-center shadow-xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveReview(null)}
              aria-label="Close review"
              className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="w-16 h-20 mx-auto rounded-lg overflow-hidden border border-gray-200 mb-3 bg-[#eff8f2]">
              <img
                src={c.primaryImage}
                alt={c.productTitle}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-lg font-bold text-[#007a36]">
              {activeReview.name}
            </h3>
            <p className="text-xs text-gray-500 mb-3">{activeReview.location}</p>
            <p className="text-sm leading-relaxed text-[#22282a]">
              “{activeReview.quote}”
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
