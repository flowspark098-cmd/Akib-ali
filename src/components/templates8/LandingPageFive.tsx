import { useState } from 'react';
import { Check, CheckCircle2, Play, ShieldCheck, ShoppingBag } from 'lucide-react';
import OrderFormOne from './OrderFormOne';
import { DynamicTemplateProps, resolveTemplateContent } from './templateTypes';
import { OptionalPackagesSection, OptionalReviewsSection } from './OptionalSections';

const DEFAULT_SPRAY_IMAGE =
  '/assets/templates8/images/vitality_spray_product_1798435082688.jpg';

const DEFAULT_BENEFITS = [
  '১০০% অরিজিনাল ও মানসম্মত আমদানিকৃত ফর্মুলা।',
  'কোনো ধরনের ক্ষতিকর পার্শ্বপ্রতিক্রিয়া নেই, সম্পূর্ণ নিরাপদ।',
  'ব্যবহার করা অত্যন্ত সহজ ও দ্রুত কার্যকর।',
  'দীর্ঘস্থায়ী প্রশান্তি ও আত্মবিশ্বাস বাড়াতে সহায়ক।',
  'বয়সজনিত ক্লান্তি ও দুর্বলতা দূর করে সতেজতা ফিরিয়ে আনে।',
  'গোপনীয় ও সুরক্ষিত প্যাকেজিংয়ে সারা বাংলাদেশে ক্যাশ অন ডেলিভারি।',
];

const CHAT_TIMES = ['১০:২২ PM', '০৯:১৫ PM', '০৮:৪৮ PM'];

function CoralButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="font-headline bg-[#f15a4a] hover:bg-[#dc4838] active:scale-[0.98] text-white font-bold text-sm sm:text-[15px] px-7 py-2.5 rounded-none shadow-sm inline-flex items-center justify-center gap-2 transition-all cursor-pointer min-h-[42px] whitespace-nowrap"
    >
      <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}

export default function LandingPageFive({ data, onPlaceOrder }: DynamicTemplateProps) {
  const [videoOpen, setVideoOpen] = useState(false);

  const c = resolveTemplateContent(data, [DEFAULT_SPRAY_IMAGE], {
    productTitle: '১০০% অরিজিনাল ভিগা স্প্রে',
    brandName: 'OFFICIAL BD STORE',
    benefitsHeading: 'উপকারিতা সমূহ:',
    benefits: DEFAULT_BENEFITS,
    regularPrice: 1500,
    offerPrice: 980,
    unitLabel: 'পিস',
  });

  const scrollToOrderForm = () => {
    const el = document.getElementById('order-form-5');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const chatReviews = c.reviewsList.slice(0, 3).map((rev, idx) => ({
    sender: rev.name,
    time: CHAT_TIMES[idx % CHAT_TIMES.length],
    messages: [
      { from: 'customer', text: `${c.productTitle} হাতে পেয়েছি, প্যাকেজিং খুব সুন্দর ছিল।` },
      { from: 'shop', text: 'ধন্যবাদ স্যার, ব্যবহার করে জানাবেন কেমন লাগলো।' },
      { from: 'customer', text: rev.quote },
    ],
  }));

  return (
    <div className="min-h-screen bg-white text-[#1f2426] flex flex-col">
      {/* Dark Moody Hero Header */}
      <section className="relative w-full bg-gradient-to-b from-[#2f2c2a] via-[#3a3633] to-[#23201e] text-white py-14 sm:py-20 px-4 text-center overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(241,90,74,0.12),transparent_65%)]"
        />

        <div className="relative z-10 max-w-[780px] mx-auto">
          <h1 className="text-[26px] sm:text-[38px] md:text-[42px] font-bold leading-[1.3] tracking-tight text-balance">
            {c.productTitle}
          </h1>
          <div className="mt-6">
            <CoralButton label={c.ctaText} onClick={scrollToOrderForm} />
          </div>
        </div>
      </section>

      {/* Yellow Notice Bar + Product & 3 Messenger Review Cards */}
      <section className="w-full bg-white py-8 sm:py-10 px-4 text-center">
        <div className="max-w-[920px] mx-auto">
          <div className="bg-[#ffc800] text-[#1a1a1a] font-bold text-xs sm:text-[15px] leading-relaxed px-5 py-3 rounded-[2px] shadow-xs">
            {c.benefitsIntroText}
          </div>

          <p className="mt-4 text-xs sm:text-sm font-bold text-[#e04838]">
            {c.badgeTag} — হাজারো সন্তুষ্ট কাস্টমারের পছন্দের পণ্য ও বিশ্বস্ত ডেলিভারি
          </p>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-stretch">
            {/* Product Image */}
            <div className="bg-white border border-gray-200 rounded-[4px] p-2 shadow-xs flex items-center justify-center overflow-hidden">
              <img
                src={c.primaryImage}
                alt={c.productTitle}
                referrerPolicy="no-referrer"
                className="w-full h-full max-h-[280px] object-contain block"
              />
            </div>

            {/* 3 Messenger Review Cards */}
            {chatReviews.map((review, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#dbe4f0] rounded-[4px] overflow-hidden shadow-xs flex flex-col text-left"
              >
                <div className="bg-[#f3f6fb] border-b border-[#e5eaf2] px-3 py-2 flex items-center justify-between">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-6 h-6 rounded-full bg-[#1877f2] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                      {review.sender.slice(0, 1)}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-[#1c1e21] truncate">
                        {review.sender}
                      </p>
                      <p className="text-[9px] text-[#65676b]">{review.time}</p>
                    </div>
                  </div>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1877f2] shrink-0" />
                </div>

                <div className="p-2.5 space-y-2 flex-1 bg-white">
                  {review.messages.map((msg, mIdx) => (
                    <div
                      key={mIdx}
                      className={`flex ${
                        msg.from === 'shop' ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <p
                        className={`text-[10.5px] leading-snug px-2.5 py-1.5 rounded-xl max-w-[88%] ${
                          msg.from === 'shop'
                            ? 'bg-[#0084ff] text-white'
                            : 'bg-[#f0f2f5] text-[#1c1e21]'
                        }`}
                      >
                        {msg.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <CoralButton label={c.ctaText} onClick={scrollToOrderForm} />
          </div>
        </div>
      </section>

      {/* Dark Benefits Band */}
      <section className="w-full bg-gradient-to-b from-[#2b2928] to-[#1e1d1c] text-white py-12 sm:py-16 px-4">
        <div className="max-w-[780px] mx-auto">
          <h2 className="text-center text-2xl sm:text-[30px] font-bold mb-6">
            {c.benefitsHeading}
          </h2>

          <ul className="space-y-3 max-w-[660px] mx-auto text-[14px] sm:text-[15.5px] text-white/95">
            {c.benefitsList.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <Check
                  className="w-4 h-4 text-[#f15a4a] shrink-0 mt-1"
                  strokeWidth={2.8}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 text-center">
            <CoralButton label={c.ctaText} onClick={scrollToOrderForm} />
          </div>
        </div>
      </section>

      {/* Video Guide Card + Navy Delivery Notice */}
      <section className="w-full bg-white py-10 sm:py-12 px-4">
        <div className="max-w-[680px] mx-auto space-y-5 text-center">
          <div className="relative rounded-[4px] overflow-hidden border border-gray-200 shadow-md bg-gradient-to-r from-[#f8d7da] via-[#fdf2f4] to-[#f4f4f6] aspect-[16/9] flex items-center justify-between px-6 sm:px-10">
            <div className="text-left max-w-[55%]">
              <div className="bg-[#f5ebd1] border border-[#e0cf9f] px-4 py-3 sm:px-5 sm:py-4 rounded-[2px] shadow-xs rotate-[-1deg]">
                <p className="text-base sm:text-xl font-bold text-[#1f2426] leading-tight">
                  {c.productTitle}
                </p>
              </div>
              <p className="mt-2 text-[11px] sm:text-xs font-medium text-[#525866]">
                ব্যবহার বিধি ও বিস্তারিত নির্দেশনা
              </p>
            </div>

            <div className="w-[34%] h-[82%] flex items-center justify-center">
              <img
                src={c.secondaryImage}
                alt={c.productTitle}
                referrerPolicy="no-referrer"
                className="h-full object-contain rounded-md shadow-sm"
              />
            </div>

            <button
              type="button"
              onClick={() => setVideoOpen((prev) => !prev)}
              aria-label="Toggle product guide note"
              className="absolute inset-0 flex items-center justify-center cursor-pointer group"
            >
              <span className="w-14 h-10 bg-[#ff0000] group-hover:scale-105 transition-transform rounded-lg flex items-center justify-center shadow-lg">
                <Play className="w-5 h-5 text-white fill-white ml-0.5" aria-hidden="true" />
              </span>
            </button>
          </div>

          {videoOpen && (
            <ul className="text-xs sm:text-sm bg-[#fdf2f0] border border-[#f15a4a]/30 text-[#7c2d24] rounded-[4px] px-4 py-3 text-left space-y-1.5">
              {c.whyChooseList.slice(0, 3).map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#f15a4a] shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Navy Delivery Assurance Bar */}
          <div className="bg-[#0e2d4d] text-white px-5 py-4 rounded-[2px] text-[13px] sm:text-[14.5px] font-medium leading-relaxed flex flex-col sm:flex-row items-center justify-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#ffc800] shrink-0" aria-hidden="true" />
            <span>
              অগ্রিম টাকা ছাড়াই নিশ্চিন্তে অর্ডার করতে পারেন। ডেলিভারি ম্যানের সামনে পণ্য
              দেখে নিশ্চিত হয়ে মূল্য পরিশোধ করার সম্পূর্ণ নিরাপদ সুবিধা।
            </span>
          </div>

          <div className="pt-1">
            <CoralButton label={c.ctaText} onClick={scrollToOrderForm} />
          </div>
        </div>
      </section>

      <OptionalReviewsSection c={c} accentColor="#f15a4a" />
      <OptionalPackagesSection
        c={c}
        accentColor="#2f2c2a"
        ctaColor="#f15a4a"
        bgTint="#fef8f6"
        onOrderClick={scrollToOrderForm}
      />

      {/* Black Pricing Offer Band */}
      <section className="w-full bg-black text-white py-9 sm:py-11 px-4 text-center">
        <div className="max-w-[720px] mx-auto space-y-2 tabular-nums">
          {c.applyOffer && c.regularPrice > c.offerPrice && (
            <p className="text-xl sm:text-[26px] font-bold">
              রেগুলার প্রাইজ{' '}
              <span className="relative inline-block px-1 text-white/90">
                {c.regularPrice}/=
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-1/2 h-[3px] bg-[#ef4444] -rotate-6 block"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-1/2 h-[3px] bg-[#ef4444] rotate-6 block"
                />
              </span>{' '}
              টাকা
            </p>
          )}
          <p className="text-2xl sm:text-[32px] font-bold text-[#ffc800]">
            {c.applyOffer ? 'অফার প্রাইজ' : 'মূল্য'} {c.unitPrice}/= টাকা
          </p>
          <p className="text-sm sm:text-base font-medium text-white/90">
            ( {c.packageSummaryText} )
          </p>
          <p className="pt-1 text-[11.5px] sm:text-xs text-white/75">
            ঢাকার ভিতরে ডেলিভারি ৳{c.insideDhakaCharge} · ঢাকার বাইরে ৳{c.outsideDhakaCharge}।
            সারা বাংলাদেশে হোম ডেলিভারি।
          </p>
        </div>
      </section>

      {c.showCheckout && (
        <OrderFormOne
          productName={c.productTitle}
          productPrice={c.unitPrice}
          productImage={c.primaryImage}
          variant="coral"
          sectionId="order-form-5"
          headerTitle={c.checkoutHeading}
          onPlaceOrder={onPlaceOrder}
        />
      )}

      <footer className="w-full bg-[#2f2f2f] text-gray-300 text-center py-4 px-4 text-[11.5px]">
        Copyright © 2026 <strong className="text-white">{c.brandName}</strong>. All Rights Reserved.
      </footer>
    </div>
  );
}
