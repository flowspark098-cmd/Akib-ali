import { useState } from 'react';
import type { DynamicTemplateProps } from './templateTypes';
import {
  CheckCircle2,
  Feather,
  Maximize2,
  MessageCircle,
  Phone,
  Ruler,
  ShieldCheck,
  Sparkles,
  Wind,
  X,
} from 'lucide-react';
import OrderFormThree from './OrderFormThree';

interface LandingPageTenProps extends Partial<DynamicTemplateProps> {
  onBack?: () => void;
}

const JAMDANI_HERO = '/assets/templates8/images/jamdani_saree_hero_1798790476504.jpg';
const JAMDANI_FOLDED = '/assets/templates8/images/jamdani_saree_folded_1798790475894.jpg';
const JAMDANI_TRIO = '/assets/templates8/images/jamdani_saree_trio_1798790476701.jpg';

const COLOR_COLLECTION = [
  { id: 'maroon', label: 'রক্তজবা মেরুন ও গোল্ড', img: JAMDANI_HERO },
  { id: 'emerald', label: 'ময়ূরপঙ্খী পান্না সবুজ', img: JAMDANI_FOLDED },
  { id: 'trio', label: 'রয়্যাল আইভরি ও রানী', img: JAMDANI_TRIO },
] as const;

const GALLERY_STRIP = [
  { src: JAMDANI_HERO, label: 'আঁচল ও কুঁচি কাজ', obj: 'object-top' },
  { src: JAMDANI_FOLDED, label: 'ভাজ করা ভাঁজ ফিনিশ', obj: 'object-center' },
  { src: JAMDANI_TRIO, label: '৩টি উৎসবের রঙ', obj: 'object-center' },
  { src: JAMDANI_HERO, label: 'জরি-কাতান পাড়', obj: 'object-bottom' },
  { src: JAMDANI_FOLDED, label: 'তাঁতের বুনন ক্লোজআপ', obj: 'object-right' },
];

const SPECIALTIES = [
  'নারায়ণগঞ্জের রূপসী ও ডেমরা তাঁতের খাঁটি ৮৪ কাউন্ট বুনন',
  'সাড়ে বারো হাত শাড়ির সাথে ম্যাচিং ব্লাউজ পিস সম্পূর্ণ ফ্রি',
  'সারাদিন গায়ে পরলেও ফোলে না, ঝরঝরে ও হালকা অনুভূতি',
  'গায়ে হলুদ, বউভাত, ঈদ ও পূজার উপহারে অসাধারণ অভিজাত লুক',
  '১০০% পাকা রঙ — ড্রাই-ওয়াশ বা হালকা সাবানে রঙ উঠে না',
  'ডেলিভারি ম্যানের সামনে শাড়ি খুলে বুনন যাচাই করে পেমেন্ট',
];

export default function LandingPageTen({ onBack, data, onPlaceOrder }: LandingPageTenProps) {
  const _ckPhone = (data?.whatsappNumber || "").trim() || "01804983626";
  const _ckTelHref = `tel:${_ckPhone.replace(/[^\d+]/g, "") || "01804983626"}`;
  const _ckCustomTitle = (data?.productTitle || "").trim() && (data?.productTitle || "").trim() !== "আপনার পণ্য" ? (data?.productTitle || "").trim() : "";
  const _ckHasCustomPrice = Boolean(data && ((data.applyOffer !== false && Number(data.offerPrice) > 0) || (data.applyOffer === false && Number(data.regularPrice) > 0)));
  const _ckPrice = _ckHasCustomPrice ? Math.max(1, data?.applyOffer !== false ? Number(data?.offerPrice) : Number(data?.regularPrice)) : 0;
  const _ckImg0 = data?.productImages?.[0]?.trim() || "";
  const _ckImg1 = data?.productImages?.[1]?.trim() || "";
  const _ckImg2 = data?.productImages?.[2]?.trim() || "";
  const _ckCustomPkgs = Array.isArray(data?.customPackages) ? data!.customPackages.filter((p) => p && typeof p.name === "string" && p.name.trim()).map((p, i) => ({ id: `custom-pkg-${i + 1}`, label: p.name.trim(), price: Math.max(1, Number(p.price) || _ckPrice || 1), regularPrice: p.oldPrice && Number(p.oldPrice) > 0 ? Number(p.oldPrice) : undefined, badge: p.tag?.trim() || undefined })) : [];

  const [selectedColor, setSelectedColor] =
    useState<(typeof COLOR_COLLECTION)[number]>(COLOR_COLLECTION[0]);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  const scrollToOrder = () => {
    document.getElementById('order-form-10')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#4c0519] text-white flex flex-col">
      {/* Minimal Header Line */}
      <header className={`max-w-[960px] w-full mx-auto px-4 pt-4 pb-3 flex items-center ${onBack ? 'justify-between' : 'justify-center'} border-b border-white/15`}>
        {onBack && (
          <button
          type="button"
          onClick={onBack}
          className="text-xs text-white/80 hover:text-[#fde047] cursor-pointer py-1 whitespace-nowrap"
          aria-label="Back to landing page list"
        >
          ← ফিরে যান
        </button>
        )}
        <p className="text-[11px] sm:text-xs font-bold text-[#fde047]">
          রূপসী তাঁতের আসল ঢাকাই জামদানি · ব্লাউজ পিস ফ্রি
        </p>
      </header>

      <main className="flex-1 w-full">
        {/* 1. Centered Portrait Hero (Main Image First) */}
        <section className="max-w-[780px] mx-auto px-4 pt-7 pb-10 text-center">
          <button
            type="button"
            onClick={() => setLightboxImg(selectedColor.img)}
            className="group relative max-w-[330px] w-full mx-auto block rounded-[3px] overflow-hidden border-2 border-[#fde047] shadow-[0_14px_38px_rgba(0,0,0,0.45)] cursor-pointer bg-[#330310]"
          >
            <img
              src={_ckImg0 || selectedColor.img}
              alt={`আসল ঢাকাই জামদানি শাড়ি - ${selectedColor.label}`}
              referrerPolicy="no-referrer"
              className="w-full aspect-[3/4] object-cover object-top group-hover:scale-105 transition-transform duration-300 block"
            />
            <span className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-[4px] bg-black/60 text-[#fde047] flex items-center justify-center">
              <Maximize2 className="w-3.5 h-3.5" />
            </span>
          </button>

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {COLOR_COLLECTION.map((col) => {
              const active = selectedColor.id === col.id;
              return (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => setSelectedColor(col)}
                  className={`px-3.5 py-1.5 rounded-none border text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#fde047] text-[#4c0519] border-white'
                      : 'bg-[#330310] text-white border-white/25 hover:border-[#fde047]'
                  }`}
                >
                  {col.label}
                </button>
              );
            })}
          </div>

          <h1 className="mt-6 text-[26px] sm:text-[38px] font-bold leading-[1.3] text-white text-balance">{_ckCustomTitle || (<>
            বাঙালিয়ানার চিরন্তন ঐতিহ্য —{' '}
            <span className="text-[#fde047]">খাঁটি ৮৪ কাউন্ট ঢাকাই জামদানি শাড়ি</span>
          </>)}</h1>
          <p className="mt-3 text-[14.5px] sm:text-[16.5px] leading-[1.8] text-rose-100 max-w-[600px] mx-auto">
            তাঁতশিল্পীদের নিপুণ হাতে বোনা ঐতিহ্যবাহী মতি-ফুল ও কলকা ডিজাইন। হাতে
            পেয়ে আঁচল ও বুনন দেখে তারপর ডেলিভারি ম্যানকে টাকা দেবেন।
          </p>

          <div className="mt-5 flex flex-nowrap items-center justify-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={scrollToOrder}
              className="font-headline bg-[#fde047] hover:bg-[#facc15] text-[#4c0519] font-bold text-xs sm:text-base px-4 sm:px-8 py-3 rounded-none shadow-md transition-colors cursor-pointer whitespace-nowrap min-h-[46px]"
            >
              অর্ডার করুন — ১,৯৫০৳
            </button>
            <a
              href={_ckTelHref}
              className="border border-[#fde047]/60 bg-[#330310] hover:bg-[#620922] text-[#fde047] font-bold text-xs sm:text-sm px-3.5 sm:px-5 py-3 rounded-none inline-flex items-center gap-1.5 whitespace-nowrap min-h-[46px] transition-colors"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span className="tabular-nums">01700-000000</span>
            </a>
          </div>
        </section>

        {/* 2. 5-Column Portrait Lookbook Gallery Strip (LP3-Inspired) */}
        <section className="max-w-[960px] mx-auto px-4 py-9 border-t border-white/15">
          <h2 className="text-center text-lg sm:text-[24px] font-bold text-[#fde047] mb-5">
            শাড়ির আঁচল, পাড় ও বুননের ৫টি ভিন্ন দৃশ্য
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 items-stretch">
            {GALLERY_STRIP.map((g, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setLightboxImg(g.src)}
                className="group relative rounded-[4px] overflow-hidden border border-white/25 aspect-[3/4] cursor-pointer bg-[#330310]"
              >
                <img
                  src={g.src}
                  alt={g.label}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${g.obj} group-hover:scale-105 transition-transform duration-300`}
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-2 py-2 text-[10px] font-bold text-[#fde047]">
                  {g.label}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* 3. Loom Weave Centerpiece Infographic + Feature Checklist */}
        <section className="max-w-[940px] mx-auto px-4 py-11 border-t border-white/15">
          <div className="grid grid-cols-1 md:grid-cols-[0.95fr_1.05fr] gap-8 items-center">
            {/* Warm Ivory Centerpiece Diagram Card */}
            <div className="bg-[#fdf6ec] border border-[#fde047] rounded-[6px] p-4 text-[#3b1c22] shadow-lg">
              <p className="text-center text-xs font-bold text-[#881337] pb-2">
                ঢাকাই জামদানি বুনন বৈশিষ্ট্য
              </p>
              <div className="grid grid-cols-[1fr_1.45fr_1fr] gap-2 items-center">
                <div className="space-y-4 text-center text-[10px] font-bold text-[#4c0519]">
                  <div className="flex flex-col items-center gap-1">
                    <Feather className="w-4 h-4 text-[#881337]" />
                    <span>৮৪ কাউন্ট কটন</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Ruler className="w-4 h-4 text-[#881337]" />
                    <span>১২ হাত + ব্লাউজ</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Sparkles className="w-4 h-4 text-[#881337]" />
                    <span>গোল্ড জরি পাড়</span>
                  </div>
                </div>

                <div className="rounded-[3px] overflow-hidden border border-[#881337]/30">
                  <img
                    src={_ckImg1 || _ckImg0 || JAMDANI_FOLDED}
                    alt="ভাঁজ করা জামদানি শাড়ি"
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[3/4] object-cover block"
                  />
                </div>

                <div className="space-y-4 text-center text-[10px] font-bold text-[#4c0519]">
                  <div className="flex flex-col items-center gap-1">
                    <Wind className="w-4 h-4 text-[#881337]" />
                    <span>হালকা ও ঝরঝরে</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-[#881337]" />
                    <span>হাতে-বোনা মাকু</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-[#881337]" />
                    <span>পাকা রঙ গ্যারান্টি</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl sm:text-[26px] font-bold text-[#fde047] mb-4">
                কেন আমাদের রূপসী তাঁতের জামদানি বেছে নেবেন?
              </h2>
              <ul className="space-y-2.5 text-sm sm:text-[15.5px] text-rose-50">
                {SPECIALTIES.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#fde047] shrink-0 mt-1" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 4. Real Handloom vs Machine Fake Check */}
        <section className="max-w-[940px] mx-auto px-4 py-10 border-t border-white/15">
          <h2 className="text-center text-xl sm:text-[26px] font-bold text-[#fde047] mb-6">
            আসল ঢাকাই তাঁতের জামদানি কীভাবে চিনবেন?
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              {
                title: 'উল্টো পাশের সুতার কাজ',
                text: 'হাতে-বোনা জামদানির উল্টো দিকে সুতার বাড়তি জট থাকে না—উভয় পাশই পরিষ্কার দেখায়।',
              },
              {
                title: 'হালকা ও ঝরঝরে ফিনিশ',
                text: 'নকল সিনথেটিক শাড়ি পরলে ভারী ও গরম লাগে; আসল ৮৪ কাউন্ট জামদানি শরীরের সাথে সুন্দরভাবে মিশে যায়।',
              },
              {
                title: 'ডেলিভারির সময় যাচাই',
                text: 'ডেলিভারি ম্যানের সামনে শাড়ির আঁচল ও পাড় নিজ হাতে ধরে দেখে তারপর টাকা পরিশোধ করবেন।',
              },
            ].map((card) => (
              <div key={card.title} className="border border-white/20 bg-[#330310] rounded-[4px] p-4">
                <h3 className="text-sm sm:text-base font-bold text-[#fde047] mb-1.5">{card.title}</h3>
                <p className="text-xs sm:text-sm text-rose-100 leading-relaxed">{card.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Direct WhatsApp & Hotline Consultation Box */}
        <section className="max-w-[820px] mx-auto px-4 py-9 border-t border-white/15 text-center space-y-4">
          <h2 className="text-lg sm:text-[22px] font-bold text-[#fde047]">
            ভিডিও কলে আসল শাড়ি দেখে বা ফোনে অর্ডার করতে যোগাযোগ করুন
          </h2>
          <div className="flex flex-nowrap justify-center gap-2 sm:gap-3">
            <a
              href={`https://wa.me/88${_ckPhone.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#16a34a] hover:bg-[#15803d] text-white font-bold text-xs sm:text-sm px-4 sm:px-6 py-3 rounded-none transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>হোয়াটসঅ্যাপ</span>
            </a>
            <a
              href={_ckTelHref}
              className="inline-flex items-center gap-1.5 bg-[#fde047] hover:bg-[#facc15] text-[#4c0519] font-bold text-xs sm:text-sm px-4 sm:px-6 py-3 rounded-none transition-colors tabular-nums whitespace-nowrap"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>01700-000000</span>
            </a>
          </div>
        </section>

        {/* 5. Order Form 3 (Maroon Theme + Gift Box / Saree Combo Option) */}
        <OrderFormThree
          productName={_ckCustomTitle ? `${_ckCustomTitle}` : `আসল ঢাকাই জামদানি শাড়ি (${selectedColor.label})`}
          productPrice={_ckPrice || 1950}
          productImage={_ckImg0 || selectedColor.img}
          variant="maroon"
          sectionId="order-form-10"
          showHeader={true}
          headerTitle={data?.checkoutHeading?.trim() || "পছন্দের রঙ ও বক্স অপশন বেছে ফর্মটি পূরণ করুন"}
          packages={_ckCustomPkgs.length > 0 ? _ckCustomPkgs : [
            {
              id: 'single-saree',
              label: `১ পিস ঢাকাই জামদানি + ম্যাচিং ব্লাউজ (${selectedColor.label})`,
              price: 1950,
              regularPrice: 3200,
            },
            {
              id: 'bridal-box',
              label: 'উৎসব গিফট বক্স: ২টি শাড়ি + ফ্রি ডেলিভারি',
              price: 3690,
              regularPrice: 6400,
              badge: '২২০৳ সাশ্রয় ও ফ্রি ডেলিভারি!',
            },
          ]}
            insideDhakaCharge={data?.insideDhakaCharge}
            outsideDhakaCharge={data?.outsideDhakaCharge}
            paymentPhone={data?.whatsappNumber}
            onPlaceOrder={onPlaceOrder}
          />
      </main>

      <footer className="w-full bg-[#4c0519] border-t border-white/15 text-rose-100 text-center py-5 px-4 text-xs">
        Copyright © 2026 <strong className="text-[#fde047]">জামদানি হাট</strong> · রূপসী, নারায়ণগঞ্জ
      </footer>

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
            aria-label="Close preview"
            className="absolute top-4 right-4 w-9 h-9 rounded-none bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightboxImg}
            alt="ঢাকাই জামদানি শাড়ি"
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-[90vw] rounded object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
