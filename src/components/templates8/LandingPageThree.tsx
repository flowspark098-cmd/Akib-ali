import { useState } from 'react';
import {
  CheckCircle2,
  Feather,
  Maximize2,
  MessageCircle,
  Ruler,
  ShieldCheck,
  Sparkles,
  Wind,
  X,
} from 'lucide-react';
import OrderFormTwo from './OrderFormTwo';
import { OptionalReviewsSection, OptionalPackagesSection } from './OptionalSections';
import { DynamicTemplateProps, resolveTemplateContent } from './templateTypes';

const KHIMAR_FOLDED = '/assets/templates8/images/khimar_floral_folded_1798432365673.jpg';
const KHIMAR_MODEL = '/assets/templates8/images/khimar_floral_model_1798432365604.jpg';
const KHIMAR_SLATE = '/assets/templates8/images/khimar_slate_feature_1798432367042.jpg';

export default function LandingPageThree({ data, onPlaceOrder }: DynamicTemplateProps) {
  const c = resolveTemplateContent(data, [KHIMAR_FOLDED, KHIMAR_MODEL, KHIMAR_SLATE], {
    productTitle: 'নামাজের খিমার (দুই আইটেম)',
    brandName: 'হিজাব হাউস',
    benefitsHeading: 'কেন এই প্রোডাক্টটি ব্যবহার করবেন?',
    benefitsIntro:
      'চূড়ান্ত নান্দনিক চাহিদার ভাইরাল ডিজাইন—আমাদের আপুরা খুবই পছন্দ করেছেন। আপনিও সংগ্রহ করে নিন এখনই!',
    benefits: [
      'খুব সহজে ব্যবহারযোগ্য ও সময় বাঁচে',
      '১০০% আরামদায়ক ও নরম কোয়ালিটি',
      'প্রতিটি অংশে নিখুঁত ফিনিশিং',
      'সব বয়সী মানুষের জন্য মানানসই',
      'মার্জিত ও প্রিমিয়াম লুক নিশ্চিত করে',
      'হাতে পেয়ে দেখে টাকা পরিশোধের সুবিধা',
    ],
    ctaText: 'অর্ডার করুন',
    regularPrice: 1350,
    offerPrice: 1090,
    unitLabel: 'পিস',
  });

  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  const gallery = [
    { src: c.primaryImage, objectClass: 'object-center' },
    { src: c.secondaryImage, objectClass: 'object-top' },
    { src: c.images[2] || c.primaryImage, objectClass: 'object-bottom' },
    { src: c.images[3] || c.secondaryImage, objectClass: 'object-left' },
    { src: c.images[4] || c.primaryImage, objectClass: 'object-center' },
  ];

  const scrollToOrderForm = () => {
    const el = document.getElementById('order-form-3');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const OrangePillButton = () => (
    <button
      type="button"
      onClick={scrollToOrderForm}
      className="font-headline bg-[#ff5a10] hover:bg-[#e64d09] active:scale-[0.98] text-white font-bold text-sm sm:text-[15px] px-8 py-2.5 rounded-none shadow-xs transition-all cursor-pointer whitespace-nowrap min-h-[42px]"
    >
      {c.ctaText}
    </button>
  );

  return (
    <div className="min-h-screen bg-white text-[#1f2426] flex flex-col">
      <section className="relative w-full bg-[#f4ece8] pt-6 sm:pt-9 pb-10 px-4 text-center">
        <div className="max-w-[780px] mx-auto">
          <div className="max-w-[300px] sm:max-w-[340px] mx-auto border border-[#1f1f1f]/70 bg-white overflow-hidden shadow-sm">
            <img
              src={c.primaryImage}
              alt={c.productTitle}
              referrerPolicy="no-referrer"
              className="w-full aspect-[4/3] object-cover block"
            />
          </div>

          <div className="mt-5">
            <OrangePillButton />
          </div>

          <p className="mt-4 max-w-[660px] mx-auto text-[14.5px] sm:text-[17px] leading-[1.65] text-[#2b2624] font-medium">
            {c.benefitsIntroText}
          </p>
        </div>
      </section>

      <section className="w-full bg-white py-10 sm:py-12 px-4 text-center">
        <div className="max-w-[920px] mx-auto">
          <h1 className="text-[22px] sm:text-[28px] font-bold text-[#ff5a10] leading-snug">
            {c.productTitle}
          </h1>
          <p className="mt-2 max-w-[680px] mx-auto text-[12.5px] sm:text-[14px] text-[#4a4a4a]">
            {c.packageSummaryText}
          </p>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-3.5 items-stretch">
            {gallery.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setLightboxImg(item.src)}
                aria-label={`${c.productTitle} ${idx + 1}`}
                className="group relative overflow-hidden rounded-[3px] border border-gray-200 bg-[#faf7f4] aspect-[3/4] cursor-pointer"
              >
                <img
                  src={item.src}
                  alt={c.productTitle}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${item.objectClass} transition-transform duration-300 group-hover:scale-105`}
                />
                <span className="absolute bottom-2 right-2 w-6 h-6 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3 h-3" />
                </span>
              </button>
            ))}
          </div>

          <div className="mt-7">
            <OrangePillButton />
          </div>
        </div>
      </section>

      <section className="w-full bg-[#f2743c] text-white py-10 sm:py-14 px-4">
        <div className="max-w-[920px] mx-auto grid grid-cols-1 md:grid-cols-[0.95fr_1.05fr] gap-8 sm:gap-10 items-center">
          <div className="bg-[#f6efe5] border border-[#1f1f1f]/75 rounded-[4px] p-3.5 sm:p-4 text-[#2b2624] shadow-md">
            <div className="text-center text-[11px] font-bold tracking-wide text-[#5a5047] pb-1">
              {c.productTitle}
            </div>
            <div className="grid grid-cols-[1fr_1.45fr_1fr] gap-2 items-center">
              <div className="space-y-4 text-center text-[9.5px] sm:text-[10.5px] font-semibold leading-tight text-[#3a332d]">
                <div className="flex flex-col items-center gap-1">
                  <Feather className="w-4 h-4 text-[#5a5047]" strokeWidth={1.7} />
                  <span>প্রিমিয়াম মান</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Ruler className="w-4 h-4 text-[#5a5047]" strokeWidth={1.7} />
                  <span>পারফেক্ট ফিট</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Sparkles className="w-4 h-4 text-[#5a5047]" strokeWidth={1.7} />
                  <span>নিখুঁত ফিনিশিং</span>
                </div>
              </div>

              <div className="rounded-[2px] overflow-hidden bg-[#f6efe5]">
                <img
                  src={c.tertiaryImage}
                  alt={c.productTitle}
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[3/4] object-cover object-top block"
                />
              </div>

              <div className="space-y-4 text-center text-[9.5px] sm:text-[10.5px] font-semibold leading-tight text-[#3a332d]">
                <div className="flex flex-col items-center gap-1">
                  <Wind className="w-4 h-4 text-[#5a5047]" strokeWidth={1.7} />
                  <span>আরামদায়ক</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-[#5a5047]" strokeWidth={1.7} />
                  <span>টেকসই</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <CheckCircle2 className="w-4 h-4 text-[#5a5047]" strokeWidth={1.7} />
                  <span>অরিজিনাল</span>
                </div>
              </div>
            </div>
          </div>

          <div className="text-left">
            <h2 className="text-[20px] sm:text-[24px] font-bold leading-snug mb-4">
              {c.benefitsHeading}
            </h2>

            <ul className="space-y-2.5 text-[13.5px] sm:text-[15px] leading-snug text-white/95">
              {c.benefitsList.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" strokeWidth={2.2} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={scrollToOrderForm}
              className="font-headline mt-6 border border-white/90 text-white hover:bg-white hover:text-[#ff5a10] font-bold text-xs sm:text-sm px-6 py-2 rounded-none transition-colors cursor-pointer min-h-[38px]"
            >
              {c.ctaText}
            </button>
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-9 sm:py-11 px-4">
        <div className="max-w-[860px] mx-auto border border-gray-200 rounded-[8px] px-5 py-7 text-center shadow-[0_1px_6px_rgba(0,0,0,0.03)]">
          <h2 className="text-[19px] sm:text-[22px] font-bold text-[#ff5a10] mb-4">
            প্রয়োজনে হোয়াটসঅ্যাপ করুন:
          </h2>
          <a
            href={c.waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#ff5a10] hover:bg-[#e64d09] text-white font-bold text-sm px-7 py-2.5 rounded-full shadow-xs transition-colors min-h-[42px]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>মেসেজ করুন</span>
          </a>
        </div>
      </section>

      <OptionalReviewsSection c={c} accentColor="#ff5a10" />
      <OptionalPackagesSection c={c} accentColor="#ff5a10" ctaColor="#ff5a10" bgTint="#fff5f0" onOrderClick={scrollToOrderForm} />

      {c.showCheckout && (
        <OrderFormTwo
          productName={c.productTitle}
          productPrice={c.unitPrice}
          productImage={c.primaryImage}
          insideDhakaCharge={c.insideDhakaCharge}
          outsideDhakaCharge={c.outsideDhakaCharge}
          onPlaceOrder={onPlaceOrder}
        />
      )}

      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxImg(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxImg(null)}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightboxImg}
            alt={c.productTitle}
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-[90vw] rounded-md object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
