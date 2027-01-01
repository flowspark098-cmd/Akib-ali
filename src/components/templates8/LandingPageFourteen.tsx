import { useState } from 'react';
import type { DynamicTemplateProps } from './templateTypes';
import { Check, Leaf, Phone, Play, Sparkles, X } from 'lucide-react';
import OrderFormOne from './OrderFormOne';
import LandingStickyBar from './LandingStickyBar';

const OIL_HERO = '/assets/templates8/images/hair_oil_bottle_hero_1798801108613.jpg';
const OIL_INGR = '/assets/templates8/images/hair_oil_ingredients_1798801108662.jpg';

const TIMELINE_STEPS = [
  {
    week: '১ম সপ্তাহ',
    title: 'চুল পড়া কমতে শুরু করে',
    detail: 'প্রথম কয়েকবার ব্যবহারেই চিরুনি বা বালিশে চুল ঝরে পড়ার পরিমাণ চোখে পড়ার মতো কমে আসে।',
  },
  {
    week: '২য় সপ্তাহ',
    title: 'খুশকি ও মাথার চুলকানি দূর হয়',
    detail: 'নিম, মেথি ও কালোজিরার ভেষজ নির্যাস স্ক্যাল্প পরিষ্কার করে ও চুলের গোড়া ঠান্ডা রাখে।',
  },
  {
    week: '১ মাস পর',
    title: 'নতুন বেবি হেয়ার ও ঘনত্ব বাড়ে',
    detail: 'আমলকি, জবা ও শিকাকাইয়ের প্রাকৃতিক পুষ্টিতে পাতলা চুল ঘন, কালো ও রেশমি হতে শুরু করে।',
  },
];

const HERBAL_BULLETS = [
  'আমলকি ও হরিতকী — অকালপক্বতা কমিয়ে চুল কালো রাখে',
  'জবা ফুল ও ভৃঙ্গরাজ — নতুন চুল গজাতে সহায়তা করে',
  'খাঁটি নারকেল ও তিলের তেল — চুলের ভেতরে আর্দ্রতা ধরে রাখে',
  'মেথি ও কালোজিরা — গোড়া মজবুত করে চুল ভাঙা রোধ করে',
  'কেমিক্যাল, প্যারাবেন বা কৃত্রিম রঙ সম্পূর্ণ মুক্ত',
];

const VIDEO_TESTIMONIALS = [
  {
    id: 't1',
    name: 'তানজিনা আক্তার (ঢাকা)',
    duration: '০:৪৮',
    quote:
      'বাচ্চা হওয়ার পর থেকে প্রচুর চুল পড়তো। ২ বোতল একসাথে নিয়ে ১ মাস ব্যবহার করে কপালের ফাঁকা জায়গায় ছোট ছোট নতুন চুল দেখেছি। গন্ধটাও একদম ভেষজ, কোনো ঝাঁঝালো কেমিক্যাল নেই।',
  },
  {
    id: 't2',
    name: 'রফিকুল ইসলাম (সিলেট)',
    duration: '০:৫৫',
    quote:
      'মাথার সামনের দিক ফাঁকা হয়ে যাচ্ছিল। নিয়মিত রাতে মালিশ করার পর খুশকি পুরো গেছে আর চুলের গোড়া অনেক শক্ত হয়েছে।',
  },
  {
    id: 't3',
    name: 'ফারহানা ইয়াসমিন (রাজশাহী)',
    duration: '০:৪২',
    quote:
      'চুলে তেল দিলে আগে ভারী লাগতো, কিন্তু এই তেলটা খুব হালকা। ধোয়ার পর চুল একদম ঝরঝরে আর নরম থাকে।',
  },
];

export default function LandingPageFourteen({ onBack, data, onPlaceOrder }: Partial<DynamicTemplateProps> & { onBack?: () => void }) {
  const _ckPhone = (data?.whatsappNumber || "").trim() || "01804983626";
  const _ckTelHref = `tel:${_ckPhone.replace(/[^\d+]/g, "") || "01804983626"}`;
  const _ckCustomTitle = (data?.productTitle || "").trim() && (data?.productTitle || "").trim() !== "আপনার পণ্য" ? (data?.productTitle || "").trim() : "";
  const _ckHasCustomPrice = Boolean(data && ((data.applyOffer !== false && Number(data.offerPrice) > 0) || (data.applyOffer === false && Number(data.regularPrice) > 0)));
  const _ckPrice = _ckHasCustomPrice ? Math.max(1, data?.applyOffer !== false ? Number(data?.offerPrice) : Number(data?.regularPrice)) : 0;
  const _ckImg0 = data?.productImages?.[0]?.trim() || "";
  const _ckImg1 = data?.productImages?.[1]?.trim() || "";
  const _ckImg2 = data?.productImages?.[2]?.trim() || "";
  const _ckCustomPkgs = Array.isArray(data?.customPackages) ? data!.customPackages.filter((p) => p && typeof p.name === "string" && p.name.trim()).map((p, i) => ({ id: `custom-pkg-${i + 1}`, label: p.name.trim(), price: Math.max(1, Number(p.price) || _ckPrice || 1), regularPrice: p.oldPrice && Number(p.oldPrice) > 0 ? Number(p.oldPrice) : undefined, badge: p.tag?.trim() || undefined })) : [];

  const [activeVideo, setActiveVideo] = useState<(typeof VIDEO_TESTIMONIALS)[number] | null>(null);

  const scrollToOrder = () => {
    document.getElementById('order-form-14')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#eef5ef] text-[#1a2e1a] font-hind pb-20 md:pb-0">
      {/* ১. বোটানিক্যাল ফটো-ওভারলে হিরো ব্যানার */}
      <section className="relative overflow-hidden">
        <img
          src={_ckImg0 || OIL_HERO}
          alt="৪২ উপাদানের খাঁটি ভেষজ হেয়ার অয়েল"
          className="absolute inset-0 w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f2914]/92 via-[#14331a]/82 to-[#14331a]/60" />

        <div className="relative max-w-5xl mx-auto px-4 pt-6 pb-16 sm:pb-24 text-white">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="text-xs font-semibold text-[#dcfce7]/80 hover:text-white cursor-pointer mb-6 block"
            >
              ← ফিরে যান
            </button>
          )}
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#bef264] mb-3">
            <Leaf className="w-4 h-4" />
            <span>১০০% প্রাকৃতিক ও কেমিক্যালমুক্ত ভেষজ ফর্মুলা</span>
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold leading-tight text-balance max-w-2xl mb-4">{_ckCustomTitle || (<>
            ৪২টি খাঁটি ভেষজ উপাদানে তৈরি—চুল পড়া বন্ধ করে নতুন চুল গজাতে সাহায্য করে
          </>)}</h1>
          <p className="text-base sm:text-lg text-[#dcfce7]/90 max-w-xl leading-relaxed mb-8">
            মাটির হাঁড়িতে ধীর আঁচে জ্বাল দিয়ে তৈরি ঘন ভেষজ নির্যাস। প্রথম সপ্তাহ থেকেই চুলের গোড়া মজবুত করে ও খুশকি দূর করে।
          </p>

          <div className="flex flex-nowrap items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={scrollToOrder}
              className="font-headline bg-[#bef264] hover:bg-[#a3e635] text-[#0f2914] font-bold px-4 sm:px-7 py-3.5 rounded-none text-xs sm:text-base cursor-pointer transition whitespace-nowrap"
            >
              অর্ডার করুন — ৫৯০৳
            </button>
            <a
              href={_ckTelHref}
              className="border border-white/40 hover:bg-white/10 text-white font-semibold px-3.5 sm:px-5 py-3.5 rounded-none text-xs sm:text-sm inline-flex items-center gap-1.5 transition whitespace-nowrap"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span className="tabular-nums">01700-000000</span>
            </a>
          </div>
        </div>
      </section>

      {/* ২. ভার্টিক্যাল টাইমলাইন: সপ্তাহ অনুযায়ী পরিবর্তন */}
      <section className="max-w-3xl mx-auto px-4 py-14">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#14331a] text-center mb-10 text-balance">
          ব্যবহারের প্রথম মাসেই যেভাবে পরিবর্তন টের পাবেন
        </h2>

        <div className="relative pl-8 sm:pl-10 border-l-2 border-[#4d7c0f]/40 space-y-8">
          {TIMELINE_STEPS.map((item) => (
            <div key={item.week} className="relative">
              <span className="absolute -left-[41px] sm:-left-[49px] top-1 w-4 h-4 rounded-full bg-[#3f6212] ring-4 ring-[#eef5ef]" />
              <p className="text-xs font-bold uppercase tracking-wider text-[#3f6212] mb-1">
                {item.week}
              </p>
              <h3 className="text-xl font-bold text-[#14331a] mb-1.5">{item.title}</h3>
              <p className="text-sm sm:text-base text-[#365314] leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ৩. উপাদানের ছবি বামে + প্রাকৃতিক উপকারিতা তালিকা ডানে */}
      <section className="max-w-5xl mx-auto px-4 py-10 border-t border-[#bbf7d0]/70">
        <div className="grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5">
            <img
              src={_ckImg1 || _ckImg0 || OIL_INGR}
              alt="আমলকি, জবা, মেথি ও কালোজিরাসহ ৪২টি ভেষজ উপাদান"
              className="w-full rounded-2xl object-cover shadow-sm"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="md:col-span-7">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#14331a] mb-5 text-balance">
              কৃত্রিম সুগন্ধি বা মিনারেল অয়েল নয়—সম্পূর্ণ খাঁটি আয়ুর্বেদিক মিশ্রণ
            </h2>
            <ul className="space-y-3.5">
              {HERBAL_BULLETS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-base text-[#1a2e1a]">
                  <span className="w-6 h-6 rounded-full bg-[#15803d] text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-5 border-t border-[#bbf7d0] flex flex-wrap items-center gap-3 text-sm font-semibold text-[#15803d]">
              <Sparkles className="w-4 h-4" />
              <span>২ বোতল কম্বো নিলে পাচ্ছেন ১১০০৳ (৮০ টাকা সাশ্রয় + ফ্রি টিপস গাইড)</span>
            </div>
          </div>
        </div>
      </section>

      {/* ৪. ৩-কলাম কাস্টমার এক্সপেরিয়েন্স ভিডিও কার্ড ও পপআপ রিভিউ */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#14331a] text-center mb-8 text-balance">
          ব্যবহারকারীদের সরাসরি অভিজ্ঞতা শুনুন
        </h2>
        <div className="grid md:grid-cols-3 gap-5">
          {VIDEO_TESTIMONIALS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveVideo(item)}
              className="group text-left bg-white/80 hover:bg-white rounded-[4px] overflow-hidden border border-[#bbf7d0] transition cursor-pointer"
            >
              <div className="relative h-44 bg-[#14331a]">
                <img
                  src={_ckImg0 || OIL_HERO}
                  alt={item.name}
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <span className="w-12 h-10 rounded-[4px] bg-white text-[#14331a] flex items-center justify-center shadow-md">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </span>
                </div>
                <span className="absolute bottom-2 right-2 text-xs font-semibold bg-black/70 text-white px-2 py-0.5 rounded-[4px] tabular-nums">
                  {item.duration}
                </span>
              </div>
              <div className="p-4">
                <p className="font-bold text-[#14331a] text-base">{item.name}</p>
                <p className="text-xs text-[#3f6212] mt-1 line-clamp-2">{item.quote}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ৫. তেল ব্যবহারের সঠিক নিয়ম ও ভেষজ বিশুদ্ধতা নিশ্চয়তা */}
      <section className="max-w-5xl mx-auto px-4 py-10 border-t border-[#bbf7d0]/70">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white/85 border border-[#bbf7d0] rounded-[4px] p-6">
            <h3 className="text-lg font-bold text-[#14331a] mb-4">
              সর্বোচ্চ ফলের জন্য যেভাবে তেল ব্যবহার করবেন
            </h3>
            <div className="space-y-3 text-sm text-[#1a2e1a]">
              <p><strong>১. স্ক্যাল্পে আলতো মালিশ:</strong> রাতে ঘুমানোর আগে চুলের গোড়ায় আঙুলের ডগা দিয়ে ৫–৭ মিনিট ধীরে ধীরে মালিশ করুন।</p>
              <p><strong>২. সারারাত শোষণ:</strong> তেলটি চুলের গোড়ায় সারারাত কাজ করতে দিন—এটি চিটচিটে নয় তাই বালিশে দাগ লাগবে না।</p>
              <p><strong>৩. পরদিন ধোয়া:</strong> সপ্তাহে অন্তত ৩–৪ দিন ব্যবহার করুন এবং সকালে হালকা শ্যাম্পু দিয়ে ধুয়ে ফেলুন।</p>
            </div>
          </div>

          <div className="bg-white/85 border border-[#bbf7d0] rounded-[4px] p-6">
            <h3 className="text-lg font-bold text-[#14331a] mb-4">
              ক্রেতাদের সাধারণ প্রশ্নের উত্তর
            </h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="font-bold text-[#15803d]">ছেলে ও মেয়ে উভয়েই কি ব্যবহার করতে পারবে?</p>
                <p className="text-[#365314]">জি, নারী, পুরুষ এবং ১০ বছরের বেশি বয়সী সবার জন্য সম্পূর্ণ নিরাপদ ও কার্যকর।</p>
              </div>
              <div>
                <p className="font-bold text-[#15803d]">১ বোতল কত দিন চলে?</p>
                <p className="text-[#365314]">২০০ মিলি বোতল চুলের ঘনত্ব ভেদে নিয়মিত প্রায় দেড় থেকে দুই মাস চলে যায়।</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* মোডাল রিভিউ পপআপ */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-[4px] max-w-md w-full p-6 text-[#1a2e1a] relative shadow-xl">
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              aria-label="বন্ধ করুন"
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <p className="text-xs font-bold uppercase text-[#15803d] mb-1">যাচাইকৃত ক্রেতার মন্তব্য</p>
            <h3 className="text-lg font-bold mb-3">{activeVideo.name}</h3>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-5">
              &ldquo;{activeVideo.quote}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveVideo(null);
                scrollToOrder();
              }}
              className="w-full bg-[#15803d] hover:bg-[#166534] text-white font-bold py-3 rounded-none cursor-pointer"
            >
              আমিও অর্ডার করতে চাই
            </button>
          </div>
        </div>
      )}

      {/* ৫. অর্ডার ফর্ম (OrderFormOne - emerald, 1 vs 2 বোতল প্যাকেজ) */}
      <OrderFormOne
        sectionId="order-form-14"
        variant="emerald"
        productName={_ckCustomTitle || "৪২ উপাদানের খাঁটি ভেষজ হেয়ার অয়েল"}
        productPrice={_ckPrice || 590}
        productImage={_ckImg0 || OIL_HERO}
        headerTitle={data?.checkoutHeading?.trim() || "হেয়ার অয়েল অর্ডার করতে নিচের ফর্মটি পূরণ করুন"}
        packages={_ckCustomPkgs.length > 0 ? _ckCustomPkgs : [
          { id: '1-bottle', label: '১ বোতল (২০০ মিলি)', price: 590, regularPrice: 850 },
          {
            id: '2-bottles',
            label: '২ বোতল ফ্যামিলি কম্বো (৪০০ মিলি)',
            price: 1100,
            regularPrice: 1700,
            badge: 'সেরা সাশ্রয়',
          },
        ]}
            onPlaceOrder={onPlaceOrder}
          />

      <LandingStickyBar
        priceText={_ckPrice ? `৳${_ckPrice}` : "৫৯০৳ / ১ বোতল"}
        subText={_ckCustomTitle || "৪২ উপাদানের খাঁটি ভেষজ হেয়ার অয়েল"}
        bgClass="bg-[#14331a]"
        btnClass="bg-[#bef264] text-[#0f2914]"
        onOrderClick={scrollToOrder}
          phone={data?.whatsappNumber}
        />
    </div>
  );
}
