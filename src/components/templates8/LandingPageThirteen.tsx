import { useState } from 'react';
import type { DynamicTemplateProps } from './templateTypes';
import {
  Camera,
  CheckCircle2,
  Moon,
  Mic,
  Phone,
  ShieldCheck,
  Smartphone,
  Wifi,
  Home,
  Store,
  Warehouse,
  Baby,
  DoorOpen,
  Building2,
} from 'lucide-react';
import OrderFormOne from './OrderFormOne';
import LandingStickyBar from './LandingStickyBar';

const CAM_HERO = '/assets/templates8/images/wifi_camera_hero_1798792683151.jpg';
const CAM_SETUP = '/assets/templates8/images/wifi_camera_setup_1798792683273.jpg';

const VIEW_MODES = [
  {
    id: 'room',
    label: 'রুম মনিটর ৩৬০°',
    icon: Camera,
    img: CAM_HERO,
    overlayText: 'রুমের চারপাশে ৩৫৫° হরাইজন্টাল ও ৯০° ভার্টিক্যাল ঘোরানো যায় মোবাইল থেকেই।',
    tag: '১০৮০পি এইচডি লাইভ',
  },
  {
    id: 'night',
    label: 'নাইট ভিশন',
    icon: Moon,
    img: CAM_SETUP,
    overlayText: 'ঘর একদম অন্ধকার থাকলেও ইনফ্রারেড নাইট ভিশনে ৩০ ফুট দূর পর্যন্ত স্পষ্ট দেখা যায়।',
    tag: 'অন্ধকারেও ক্লিয়ার',
  },
  {
    id: 'audio',
    label: 'টু-ওয়ে অডিও',
    icon: Mic,
    img: CAM_HERO,
    overlayText: 'ক্যামেরার বিল্ট-ইন মাইক্রোফোন ও স্পিকারের মাধ্যমে বাসায় থাকা মানুষদের সাথে কথা বলুন।',
    tag: 'সরাসরি কথা বলা যায়',
  },
] as const;

const SETUP_STEPS = [
  {
    step: '১',
    title: 'বাল্ব হোল্ডারে লাগান',
    desc: 'অতিরিক্ত তার বা ড্রিল করার ঝামেলা নেই। ঘরের সাধারণ E27 বাল্ব হোল্ডারে সহজেই প্যাঁচ দিয়ে বসিয়ে দিন।',
  },
  {
    step: '২',
    title: 'মোবাইল অ্যাপে কানেক্ট করুন',
    desc: 'প্যাকেজে থাকা QR কোড স্ক্যান করে ফ্রি অ্যাপ নামান এবং বাড়ির ২.৪ গিগাহার্জ ওয়াইফাইয়ে যুক্ত করুন।',
  },
  {
    step: '৩',
    title: 'পৃথিবীর যেকোনো প্রান্ত থেকে দেখুন',
    desc: 'অফিস, বাজার কিংবা বিদেশ থেকেও মোবাইলে লাইভ ভিডিও দেখুন ও মোশন অ্যালার্ট পান।',
  },
];

const PLACE_GRID = [
  { icon: Home, title: 'বসার ও শোবার ঘর', sub: 'বাচ্চা ও বয়স্ক বাবা-মায়ের খেয়াল রাখতে' },
  { icon: Store, title: 'দোকান ও শোরুম', sub: 'ক্যাশ কাউন্টার ও কর্মচারীদের তদারকিতে' },
  { icon: Warehouse, title: 'গোডাউন ও গ্যারেজ', sub: 'রাতের নিরাপত্তায় স্বয়ংক্রিয় মোশন অ্যালার্ট' },
  { icon: Baby, title: 'বাচ্চার রুম', sub: 'টু-ওয়ে অডিওতে কান্না বা ডাক শুনতে' },
  { icon: DoorOpen, title: 'মেইন গেট ও বারান্দা', sub: 'দরজায় কে এসেছে ভেতর থেকেই দেখতে' },
  { icon: Building2, title: 'অফিস ও চেম্বার', sub: 'যেকোনো জায়গা থেকে লাইভ মনিটরিং' },
];

export default function LandingPageThirteen({ onBack, data, onPlaceOrder }: Partial<DynamicTemplateProps> & { onBack?: () => void }) {
  const _ckPhone = (data?.whatsappNumber || "").trim() || "01804983626";
  const _ckTelHref = `tel:${_ckPhone.replace(/[^\d+]/g, "") || "01804983626"}`;
  const _ckCustomTitle = (data?.productTitle || "").trim() && (data?.productTitle || "").trim() !== "আপনার পণ্য" ? (data?.productTitle || "").trim() : "";
  const _ckHasCustomPrice = Boolean(data && ((data.applyOffer !== false && Number(data.offerPrice) > 0) || (data.applyOffer === false && Number(data.regularPrice) > 0)));
  const _ckPrice = _ckHasCustomPrice ? Math.max(1, data?.applyOffer !== false ? Number(data?.offerPrice) : Number(data?.regularPrice)) : 0;
  const _ckImg0 = data?.productImages?.[0]?.trim() || "";
  const _ckImg1 = data?.productImages?.[1]?.trim() || "";
  const _ckImg2 = data?.productImages?.[2]?.trim() || "";
  const _ckCustomPkgs = Array.isArray(data?.customPackages) ? data!.customPackages.filter((p) => p && typeof p.name === "string" && p.name.trim()).map((p, i) => ({ id: `custom-pkg-${i + 1}`, label: p.name.trim(), price: Math.max(1, Number(p.price) || _ckPrice || 1), regularPrice: p.oldPrice && Number(p.oldPrice) > 0 ? Number(p.oldPrice) : undefined, badge: p.tag?.trim() || undefined })) : [];

  const [activeModeId, setActiveModeId] = useState<'room' | 'night' | 'audio'>('room');

  const activeMode = VIEW_MODES.find((m) => m.id === activeModeId) ?? VIEW_MODES[0];

  const scrollToOrder = () => {
    document.getElementById('order-form-13')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#f0f7ff] text-[#0c4a6e] font-hind pb-20 md:pb-0">
      {onBack && (
        <div className="max-w-5xl mx-auto px-4 pt-4">
          <button
            type="button"
            onClick={onBack}
            className="text-xs font-semibold text-[#0369a1] hover:text-[#082f49] cursor-pointer py-1"
          >
            ← ফিরে যান
          </button>
        </div>
      )}
      {/* ১. মেইন প্রোডাক্ট ছবি সবার উপরে — স্লিম স্কাই-আইস ক্যানভাস */}
      <section className="max-w-5xl mx-auto px-4 pt-8 pb-10">
        <div className="grid lg:grid-cols-12 gap-7 items-center">
          {/* ছবি বামে / সবার আগে */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-2xl p-3 border border-[#bae6fd] shadow-sm">
              <img
                src={_ckImg0 || CAM_HERO}
                alt="৩৬০° ওয়াইফাই স্মার্ট সিকিউরিটি ক্যামেরা"
                className="w-full h-auto max-h-[420px] object-cover rounded-xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* টাইটেল ও কল-টু-অ্যাকশন */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-wider text-[#0284c7] uppercase mb-2">
              ড্রিল ও তারের ঝামেলাহীন আধুনিক নিরাপত্তা
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#082f49] leading-tight text-balance mb-4">{_ckCustomTitle || (<>
              বাল্বের মতো ঘুরিয়ে লাগান—পৃথিবীর যেকোনো প্রান্ত থেকে ঘর দেখুন লাইভ!
            </>)}</h1>
            <p className="text-base text-[#0369a1] leading-relaxed mb-6">
              ৩৬০° ওয়াইফাই স্মার্ট সিকিউরিটি ক্যামেরায় পাচ্ছেন ফুল এইচডি ভিডিও, কালার নাইট ভিশন ও সরাসরি কথা বলার সুবিধা। কোনো টেকনিশিয়ান ছাড়াই নিজেই সেটআপ করতে পারবেন ২ মিনিটে।
            </p>

            <div className="flex flex-wrap items-baseline gap-4 mb-6">
              <span className="font-headline text-3xl sm:text-4xl font-bold text-[#0c4a6e] tabular-nums">
                ১,৭৫০৳
              </span>
              <span className="text-lg text-[#64748b] line-through tabular-nums">
                ২,৪৫০৳
              </span>
              <span className="text-xs font-bold text-white bg-[#0284c7] px-2.5 py-1 rounded">
                ফ্রি হোল্ডার অ্যাডাপ্টারসহ
              </span>
            </div>

            <div className="flex flex-nowrap items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={scrollToOrder}
                className="font-headline bg-[#0284c7] hover:bg-[#0369a1] text-white font-bold px-4 sm:px-7 py-3.5 rounded-none text-xs sm:text-base cursor-pointer transition shadow-sm whitespace-nowrap"
              >
                অর্ডার করুন — ১,৭৫০৳
              </button>
              <a
                href={_ckTelHref}
                className="border border-[#7dd3fc] bg-white hover:bg-[#e0f2fe] text-[#0c4a6e] font-bold px-3.5 sm:px-5 py-3.5 rounded-none text-xs sm:text-sm inline-flex items-center gap-1.5 transition whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#0284c7] shrink-0" />
                <span className="tabular-nums">01700-000000</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ২. ইন্টারঅ্যাক্টিভ ৩-অ্যাঙ্গেল লাইভ ভিউ সুইচার */}
      <section className="max-w-5xl mx-auto px-4 py-10 border-t border-[#bae6fd]/70">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#082f49] text-balance">
              লাইভ মনিটরিং মোড যাচাই করে দেখুন
            </h2>
            <p className="text-sm text-[#0369a1] mt-1">
              নিচের বাটনে ক্লিক করে ক্যামেরার কাজের ধরন দেখুন
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {VIEW_MODES.map((mode) => {
              const Icon = mode.icon;
              const isActive = mode.id === activeModeId;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setActiveModeId(mode.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-none text-sm font-semibold cursor-pointer transition ${
                    isActive
                      ? 'bg-[#082f49] text-white'
                      : 'bg-white text-[#0c4a6e] border border-[#bae6fd] hover:bg-[#e0f2fe]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{mode.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#bae6fd] overflow-hidden grid md:grid-cols-12 items-center">
          <div className="md:col-span-7 relative bg-[#082f49]">
            <img
              src={activeMode.img}
              alt={activeMode.label}
              className="w-full h-64 sm:h-80 object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-3 left-3 bg-[#082f49]/85 text-white text-xs font-semibold px-3 py-1.5 rounded flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>{activeMode.tag}</span>
            </div>
          </div>
          <div className="md:col-span-5 p-6 sm:p-8">
            <h3 className="text-xl font-bold text-[#082f49] mb-3">{activeMode.label}</h3>
            <p className="text-base text-[#0369a1] leading-relaxed mb-5">
              {activeMode.overlayText}
            </p>
            <div className="space-y-2 text-sm text-[#0c4a6e]">
              <p className="flex items-center gap-2">
                <Wifi className="w-4 h-4 text-[#0284c7]" />
                <span>মোবাইল ডাটা বা ওয়াইফাই দুইভাবেই দেখা যায়</span>
              </p>
              <p className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-[#0284c7]" />
                <span>অ্যান্ড্রয়েড এবং আইফোন উভয় ফোনে সাপোর্ট করে</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ৩. সেটআপ ছবি বামে + নাম্বার্ড ১-২-৩ সেটআপ গাইড ডানে */}
      <section className="max-w-5xl mx-auto px-4 py-10">
        <div className="grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5">
            <img
              src={_ckImg1 || _ckImg0 || CAM_SETUP}
              alt="মোবাইলে সহজ সেটআপ পদ্ধতি"
              className="w-full rounded-2xl border border-[#bae6fd] shadow-sm object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="md:col-span-7">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#082f49] mb-6 text-balance">
              মিস্ত্রি ছাড়াই ২ মিনিটে নিজে সেটআপ করুন
            </h2>
            <div className="space-y-5">
              {SETUP_STEPS.map((item) => (
                <div key={item.step} className="flex items-start gap-4">
                  <span className="w-9 h-9 rounded-full bg-[#0284c7] text-white font-bold flex items-center justify-center shrink-0 tabular-nums">
                    {item.step}
                  </span>
                  <div className="border-b border-[#bae6fd] pb-4 flex-1">
                    <h3 className="text-lg font-bold text-[#082f49] mb-1">{item.title}</h3>
                    <p className="text-sm text-[#0369a1] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ৪. ৩x২ ড্যাশড-আউটলাইন "কোথায় ব্যবহার করবেন" গ্রিড */}
      <section className="max-w-5xl mx-auto px-4 py-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#082f49] text-center mb-8 text-balance">
          বাসা থেকে ব্যবসা—সর্বত্র নিশ্চিন্ত পাহারা
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PLACE_GRID.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="border border-dashed border-[#38bdf8] rounded-xl p-5 bg-white/60"
              >
                <Icon className="w-6 h-6 text-[#0284c7] mb-3" />
                <h3 className="text-base font-bold text-[#082f49] mb-1">{item.title}</h3>
                <p className="text-sm text-[#0369a1]">{item.sub}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm font-semibold text-[#0c4a6e]">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#0284c7]" />
            ১২৮ জিবি মেমোরি কার্ড সাপোর্ট
          </span>
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#0284c7]" />
            প্যাকেজে ফ্রি হোল্ডার অ্যাডাপ্টার
          </span>
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#0284c7]" />
            সারাদেশে হোম ডেলিভারি
          </span>
        </div>
      </section>

      {/* ৫. মেমোরি কার্ড রেকর্ডিং ক্যাপাসিটি ও বক্স প্যাকেজিং */}
      <section className="max-w-5xl mx-auto px-4 py-10 border-t border-[#bae6fd]/70">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white border border-[#bae6fd] rounded-[4px] p-6">
            <h3 className="text-lg font-bold text-[#082f49] mb-4">
              কোন মেমোরি কার্ডে কত দিনের ভিডিও সংরক্ষণ থাকবে?
            </h3>
            <div className="space-y-3 text-sm">
              {[
                { cap: '৩২ জিবি (SD Card)', days: '৭ – ১০ দিনের ধারাবাহিক রেকর্ডিং' },
                { cap: '৬৪ জিবি (SD Card)', days: '১৫ – ২০ দিনের ধারাবাহিক রেকর্ডিং' },
                { cap: '১২৮ জিবি (SD Card)', days: '৩০ – ৩৫ দিনের পূর্ণ মাস জুড়ে রেকর্ডিং' },
              ].map((row) => (
                <div key={row.cap} className="flex justify-between items-center border-b border-[#e0f2fe] pb-2">
                  <span className="font-bold text-[#0c4a6e]">{row.cap}</span>
                  <span className="text-[#0369a1] tabular-nums">{row.days}</span>
                </div>
              ))}
              <p className="text-xs text-[#64748b] pt-1">
                অটো লুপ রেকর্ডিং থাকায় মেমোরি পূর্ণ হলে পুরোনো ফাইল মুছে নতুন ভিডিও নিজে থেকেই সেভ হতে থাকে।
              </p>
            </div>
          </div>

          <div className="bg-white border border-[#bae6fd] rounded-[4px] p-6">
            <h3 className="text-lg font-bold text-[#082f49] mb-4">
              বক্সে যা যা থাকছে ও ব্যবহারকারী মতামত
            </h3>
            <ul className="space-y-2 text-sm text-[#0369a1] mb-4">
              <li>• ১টি ৩৬০° ওয়াইফাই স্মার্ট বাল্ব ক্যামেরা</li>
              <li>• ১টি E27 বাল্ব হোল্ডার সকেট ও স্ক্রু সেট</li>
              <li>• ১টি বাংলা-ইংরেজি সহজ সেটআপ গাইড বই</li>
            </ul>
            <p className="text-xs sm:text-sm italic text-[#0c4a6e] border-t border-[#e0f2fe] pt-3">
              “দোকানের জন্য নিয়েছিলাম, কারেন্ট চলে গিয়ে আবার এলেও অটো ওয়াইফাইয়ে কানেক্ট হয়ে যায়। নাইট ভিশন দারুণ।” — <strong className="not-italic">মো. সোহেল রানা, উত্তরা</strong>
            </p>
          </div>
        </div>
      </section>

      {/* ৬. অর্ডার ফর্ম (OrderFormOne - charcoal) */}
      <OrderFormOne
        sectionId="order-form-13"
        variant="charcoal"
        productName={_ckCustomTitle || "৩৬০° ওয়াইফাই স্মার্ট সিকিউরিটি ক্যামেরা (+ হোল্ডার অ্যাডাপ্টার)"}
        productPrice={_ckPrice || 1750}
        productImage={_ckImg0 || CAM_HERO}
        headerTitle={data?.checkoutHeading?.trim() || "ক্যামেরাটি অর্ডার করতে নিচের তথ্য দিন"}
            onPlaceOrder={onPlaceOrder}
          />

      <LandingStickyBar
        priceText={_ckPrice ? `৳${_ckPrice}` : "১,৭৫০৳ (ফ্রি হোল্ডার)"}
        subText={_ckCustomTitle || "৩৬০° ওয়াইফাই সিকিউরিটি ক্যামেরা"}
        bgClass="bg-[#082f49]"
        btnClass="bg-[#fde047] text-[#082f49]"
        onOrderClick={scrollToOrder}
          phone={data?.whatsappNumber}
        />
    </div>
  );
}
