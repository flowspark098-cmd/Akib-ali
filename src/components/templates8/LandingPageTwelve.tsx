import { useState } from 'react';
import type { DynamicTemplateProps } from './templateTypes';
import { AlertCircle, CheckCircle2, Maximize2, Phone, Scissors, ShieldCheck, X } from 'lucide-react';
import OrderFormOne from './OrderFormOne';

interface LandingPageTwelveProps extends Partial<DynamicTemplateProps> {
  onBack?: () => void;
}

const TRIMMER_HERO = '/assets/templates8/images/trimmer_gold_hero_1798792682937.jpg';
const TRIMMER_BLADE = '/assets/templates8/images/trimmer_closeup_blade_1798792682655.jpg';

const CRAFT_POINTS = [
  {
    num: '01.',
    title: 'জিরো-গ্যাপ R-আকৃতির টি-ব্লেড',
    desc: 'ত্বকে কাটা-ছেঁড়া বা জ্বালাপোড়া ছাড়াই ব্লেডের মতো নিখুঁত শেভ, দাড়ি ছাঁটা ও হেয়ার লাইনিং।',
  },
  {
    num: '02.',
    title: '১২০০ mAh লিথিয়াম ও Type-C চার্জিং',
    desc: '১ বার ফুল চার্জে টানা ১২০ মিনিট চলে; ফোনের চার্জার বা পাওয়ার ব্যাংক দিয়েও চার্জ দেয়া যায়।',
  },
  {
    num: '03.',
    title: 'সলিড ড্রাগন খোদাইকৃত মেটাল বডি',
    desc: 'প্লাস্টিক নয় — ভারী ব্রাশড ব্রাস ধাতব বডি, যা হাত থেকে পিছলে যায় না এবং বছরের পর বছর চলে।',
  },
  {
    num: '04.',
    title: '৪টি ক্লিপ চিরুনি ও অয়েল বক্সেই ফ্রি',
    desc: '১.৫ মিমি, ২ মিমি, ৩ মিমি ও ৪ মিমি — নিজের পছন্দমতো সাইজ রেখে দাড়ি-চুল ছাঁটতে পারবেন।',
  },
];

const OURS = [
  'জিরো-গ্যাপ টাইটানিয়াম টি-ব্লেড — চুল টানে না',
  'Type-C ফাস্ট চার্জিং ও দীর্ঘস্থায়ী ১২০০ mAh ব্যাটারি',
  'সলিড মেটাল বডি, ৪টি চিরুনি, ব্রাশ ও লুব্রিক্যান্ট অয়েল',
  'সেলুনের খরচ বাঁচিয়ে নিজের পরিষ্কার ট্রিমার',
];

const CHEAP = [
  'ধারহীন সস্তা স্টিল ব্লেড — দাড়ি ছাঁটতে টান লাগে',
  '২০–২৫ মিনিটেই চার্জ শেষ হয়ে যায়',
  'হালকা ফাঁপা প্লাস্টিক বডি সহজেই ভেঙে যায়',
  'হাতে পাওয়ার পর কোনো ওয়ারেন্টি বা এক্সেসরিজ থাকে না',
];

export default function LandingPageTwelve({ onBack, data, onPlaceOrder }: LandingPageTwelveProps) {
  const _ckPhone = (data?.whatsappNumber || "").trim() || "01804983626";
  const _ckTelHref = `tel:${_ckPhone.replace(/[^\d+]/g, "") || "01804983626"}`;
  const _ckCustomTitle = (data?.productTitle || "").trim() && (data?.productTitle || "").trim() !== "আপনার পণ্য" ? (data?.productTitle || "").trim() : "";
  const _ckHasCustomPrice = Boolean(data && ((data.applyOffer !== false && Number(data.offerPrice) > 0) || (data.applyOffer === false && Number(data.regularPrice) > 0)));
  const _ckPrice = _ckHasCustomPrice ? Math.max(1, data?.applyOffer !== false ? Number(data?.offerPrice) : Number(data?.regularPrice)) : 0;
  const _ckImg0 = data?.productImages?.[0]?.trim() || "";
  const _ckImg1 = data?.productImages?.[1]?.trim() || "";
  const _ckImg2 = data?.productImages?.[2]?.trim() || "";
  const _ckCustomPkgs = Array.isArray(data?.customPackages) ? data!.customPackages.filter((p) => p && typeof p.name === "string" && p.name.trim()).map((p, i) => ({ id: `custom-pkg-${i + 1}`, label: p.name.trim(), price: Math.max(1, Number(p.price) || _ckPrice || 1), regularPrice: p.oldPrice && Number(p.oldPrice) > 0 ? Number(p.oldPrice) : undefined, badge: p.tag?.trim() || undefined })) : [];

  const [activePhoto, setActivePhoto] = useState<'hero' | 'blade'>('hero');
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  const currentImg = activePhoto === 'hero' ? TRIMMER_HERO : TRIMMER_BLADE;

  const scrollToOrder = () => {
    document.getElementById('order-form-12')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#18181b] text-[#fafafa] flex flex-col">
      {/* Dark Minimal Header */}
      <header className={`max-w-[960px] w-full mx-auto px-4 pt-4 pb-3 flex items-center ${onBack ? 'justify-between' : 'justify-center'} border-b border-zinc-700`}>
        {onBack && (
          <button
          type="button"
          onClick={onBack}
          className="text-xs text-zinc-400 hover:text-[#f59e0b] cursor-pointer py-1 whitespace-nowrap"
          aria-label="Back to landing page list"
        >
          ← ফিরে যান
        </button>
        )}
        <p className="text-[11px] sm:text-xs font-bold text-[#f59e0b]">
          ১ বছর ব্যাটারি ওয়ারেন্টি · বক্সে ৪টি চিরুনি ও কেবল ফ্রি
        </p>
      </header>

      <main className="flex-1 w-full">
        {/* 1. Centered Barber Brass Hero (Main Pic First) */}
        <section className="max-w-[760px] mx-auto px-4 pt-7 pb-10 text-center">
          <button
            type="button"
            onClick={() => setLightboxImg(currentImg)}
            className="group relative max-w-[420px] w-full mx-auto block rounded-[6px] overflow-hidden border-2 border-[#f59e0b] shadow-2xl bg-black cursor-pointer"
          >
            <img
              src={currentImg}
              alt="ভিন্টেজ T9 প্রফেশনাল মেটাল ট্রিমার"
              referrerPolicy="no-referrer"
              className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-300 block"
            />
            <span className="absolute bottom-3 right-3 w-8 h-8 rounded-[4px] bg-zinc-900/90 text-[#f59e0b] flex items-center justify-center">
              <Maximize2 className="w-4 h-4" />
            </span>
          </button>

          <div className="mt-4 flex justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setActivePhoto('hero')}
              className={`px-4 py-2 rounded-none border text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
                activePhoto === 'hero'
                  ? 'bg-[#f59e0b] text-black border-[#f59e0b]'
                  : 'bg-zinc-900 text-zinc-300 border-zinc-700 hover:border-[#f59e0b]'
              }`}
            >
              ফুল ট্রিমার সেট
            </button>
            <button
              type="button"
              onClick={() => setActivePhoto('blade')}
              className={`px-4 py-2 rounded-none border text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
                activePhoto === 'blade'
                  ? 'bg-[#f59e0b] text-black border-[#f59e0b]'
                  : 'bg-zinc-900 text-zinc-300 border-zinc-700 hover:border-[#f59e0b]'
              }`}
            >
              টি-ব্লেড ক্লোজআপ
            </button>
          </div>

          <h1 className="mt-6 text-[28px] sm:text-[42px] font-bold leading-[1.24] text-white text-balance">{_ckCustomTitle || (<>
            বাসায় বসেই সেলুনের মতো{' '}
            <span className="text-[#f59e0b]">জিরো-গ্যাপ শেভ ও দাড়ি সেটিং!</span>
          </>)}</h1>
          <p className="mt-3 text-[15px] sm:text-[17px] leading-[1.75] text-zinc-300 max-w-[580px] mx-auto">
            ভিন্টেজ ড্রাগন খোদাইকৃত ব্রাশড মেটাল বডি। চুল টানে না, ত্বক কাটে না —
            ব্যস্ত সকালে ২ মিনিটেই পান একদম পরিপাটি লুক।
          </p>

          <div className="mt-5 flex flex-nowrap items-center justify-center gap-2 sm:gap-3 tabular-nums">
            <button
              type="button"
              onClick={scrollToOrder}
              className="font-headline bg-[#f59e0b] hover:bg-[#d97706] text-black font-bold text-xs sm:text-base px-4 sm:px-7 py-3 rounded-none transition-colors cursor-pointer whitespace-nowrap min-h-[46px]"
            >
              অর্ডার করুন — ৮৯০৳
            </button>
            <a
              href={_ckTelHref}
              className="border border-[#f59e0b]/60 bg-zinc-900 hover:bg-zinc-800 text-[#f59e0b] font-bold text-xs sm:text-sm px-3.5 sm:px-5 py-3 rounded-none inline-flex items-center gap-1.5 whitespace-nowrap min-h-[46px] transition-colors"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>01700-000000</span>
            </a>
          </div>
          <p className="mt-2.5 text-xs text-zinc-400 tabular-nums">
            আগের দাম: <span className="line-through">১,৬৫০৳</span> · ৪টি ক্লিপ চিরুনি ও কেবল ফ্রি
          </p>
        </section>

        {/* 2. Numbered Craftsmanship List (01..04) */}
        <section className="max-w-[820px] mx-auto px-4 py-10 border-t border-zinc-800">
          <div className="divide-y divide-zinc-800">
            {CRAFT_POINTS.map((p) => (
              <div key={p.num} className="py-4 flex items-start gap-4">
                <span className="text-xl font-bold text-[#f59e0b] tabular-nums shrink-0">{p.num}</span>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-white">{p.title}</h2>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-1 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Side-by-Side "আমরা VS অন্যরা" Contrast Boxes (LP7-Inspired) */}
        <section className="max-w-[900px] mx-auto px-4 py-10 border-t border-zinc-800">
          <h2 className="text-center text-xl sm:text-[28px] font-bold text-[#f59e0b] mb-6">
            ভালো ট্রিমার চিনে নিন অর্ডার করার আগেই
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
            <div className="border-2 border-[#f59e0b] rounded-[4px] p-5 bg-zinc-900">
              <h3 className="text-center text-lg font-bold text-[#f59e0b] pb-2 mb-4 border-b border-zinc-700">
                আমাদের অরিজিনাল ভিন্টেজ T9
              </h3>
              <ul className="space-y-2.5 text-sm text-zinc-200">
                {OURS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#f59e0b] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-2 border-zinc-700 rounded-[4px] p-5 bg-zinc-900">
              <h3 className="text-center text-lg font-bold text-zinc-400 pb-2 mb-4 border-b border-zinc-800">
                বাজারের কমদামি প্লাস্টিক ট্রিমার
              </h3>
              <ul className="space-y-2.5 text-sm text-zinc-400">
                {CHEAP.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 4. Clipper Guide Comb Sizes (1.5mm to 4mm) */}
        <section className="max-w-[900px] mx-auto px-4 py-10 border-t border-zinc-800">
          <div className="flex items-center justify-center gap-2 text-[#f59e0b] mb-6">
            <Scissors className="w-5 h-5" />
            <h2 className="text-xl sm:text-[26px] font-bold">
              ৪টি ক্লিপ চিরুনি দিয়ে মনমতো স্টাইল সেট করুন
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            {[
              { mm: '১.৫ মিমি', desc: 'হালকা স্টাবল ও ফেড কাটিং' },
              { mm: '২.০ মিমি', desc: 'দাড়ি সমান রাখার দৈনন্দিন লুক' },
              { mm: '৩.০ মিমি', desc: 'শর্ট বিয়ার্ড ও হেয়ার সাইড ট্রিম' },
              { mm: '৪.০ মিমি', desc: 'ঘন দাড়ি পরিপাটি ও শেপ করা' },
            ].map((c) => (
              <div key={c.mm} className="bg-zinc-900 border border-zinc-700 rounded-[4px] p-4">
                <p className="text-lg font-bold text-[#f59e0b] tabular-nums">{c.mm}</p>
                <p className="text-xs text-zinc-300 mt-1">{c.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Maintenance & Real Customer Notes */}
        <section className="max-w-[900px] mx-auto px-4 py-10 border-t border-zinc-800">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-zinc-900 border border-zinc-800 rounded-[4px] p-5">
              <p className="inline-flex items-center gap-2 text-sm font-bold text-[#f59e0b] mb-3">
                <ShieldCheck className="w-4 h-4" />
                <span>ট্রিমার ভালো রাখার সহজ ৩ নিয়ম</span>
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-zinc-300">
                <li>১. প্রতিবার ব্যবহারের পর সাথে থাকা ব্রাশ দিয়ে ব্লেডের চুল ঝেড়ে নিন</li>
                <li>২. সপ্তাহে ১ দিন টি-ব্লেডে ২ ফোঁটা লুব্রিক্যান্ট তেল দিন</li>
                <li>৩. সম্পূর্ণ চার্জ হতে ২ ঘণ্টা দিন—পানির নিচে পুরো বডি ভেজাবেন না</li>
              </ul>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 rounded-[4px] p-5 space-y-3 text-xs sm:text-sm text-zinc-300">
              <p className="font-bold text-white">ব্যবহারকারীদের মতামত:</p>
              <p className="italic">
                “আগে প্রতি সপ্তাহে সেলুনে ১২০ টাকা খরচ হতো, এখন বাসায় ২ মিনিটেই দাড়ি-গোঁফ সাইজ করি। ব্লেড একদম ধরে না।” — <strong className="not-italic text-[#f59e0b]">জাহিদুল ইসলাম, বগুড়া</strong>
              </p>
              <p className="italic">
                “মেটাল বডিটা হাতে ধরেই বোঝা যায় দামি জিনিস, ২ মাস ব্যবহারেও একবার চার্জ করেছি মাত্র ২ বার।” — <strong className="not-italic text-[#f59e0b]">সাইফুল আলম, কুমিল্লা</strong>
              </p>
            </div>
          </div>
        </section>

        {/* 6. Order Form 1 (Brass Gold Theme + Integrated Combo Option) */}
        <OrderFormOne
          productName={_ckCustomTitle || "প্রফেশনাল ভিন্টেজ T9 মেটাল ট্রিমার ফুল সেট"}
          productPrice={_ckPrice || 890}
          productImage={_ckImg0 || TRIMMER_HERO}
          variant="brassGold"
          sectionId="order-form-12"
          headerTitle={data?.checkoutHeading?.trim() || "অর্ডার করতে নিচের ফর্মটি পূরণ করুন"}
          packages={_ckCustomPkgs.length > 0 ? _ckCustomPkgs : [
            {
              id: 'single-t9',
              label: '১ সেট ভিন্টেজ T9 ট্রিমার (+ ৪টি চিরুনি ও Type-C কেবল)',
              price: 890,
              regularPrice: 1650,
            },
            {
              id: 'combo-2',
              label: '২ সেট কম্বো (নিজের + গিফটের জন্য)',
              price: 1650,
              regularPrice: 3300,
              badge: 'ফ্রি হোম ডেলিভারি ও সাশ্রয়!',
            },
          ]}
            onPlaceOrder={onPlaceOrder}
          />
      </main>

      <footer className="w-full bg-[#18181b] border-t border-zinc-800 text-zinc-400 text-center py-5 px-4 text-xs">
        Copyright © 2026 <strong className="text-[#f59e0b]">বার্বার কিং বিডি</strong> · ঢাকা
      </footer>

      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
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
            alt="ভিন্টেজ T9 মেটাল ট্রিমার"
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-[90vw] rounded object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
