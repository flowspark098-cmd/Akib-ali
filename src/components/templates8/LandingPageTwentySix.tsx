import { useState } from 'react';
import type { DynamicTemplateProps } from './templateTypes';
import {
  CheckCircle2,
  ChevronDown,
  Droplets,
  Flame,
  Phone,
  ShieldCheck,
  Sparkles,
  Utensils,
} from 'lucide-react';
import OrderFormOne from './OrderFormOne';
import LandingStickyBar from './LandingStickyBar';

const GHEE_HERO = '/assets/templates8/images/ghee_jar_hero_1798819339925.jpg';
const GHEE_SPOON = '/assets/templates8/images/ghee_spoon_detail_1798819339888.jpg';

const WEIGHT_PREVIEW = [
  { id: '500g', label: '৫০০ গ্রাম জার', price: '৯৫০৳', old: '১,৩৫০৳', note: 'ছোট পরিবারের ১ মাসের চাহিদা' },
  { id: '1kg', label: '১ কেজি ফ্যামিলি জার', price: '১,৮৫০৳', old: '২,৭০০৳', note: 'পরিবার ও রান্নার সেরা সাশ্রয়' },
] as const;

const BILONA_STEPS = [
  {
    step: '01.',
    title: 'পাবনার বাছাইকৃত দেশি গরুর তাজা দুধ',
    detail: 'ভোরবেলা সংগৃহীত কাঁচা দুধ মাটির হাঁড়িতে ফুটিয়ে ধীরে ঠান্ডা করা হয়—কোনো পাউডার দুধ মেশানো হয় না।',
  },
  {
    step: '02.',
    title: 'প্রাকৃতিক দই ও হাতে মন্থন মাখন',
    detail: 'রাতে মাটির পাত্রে দই জমিয়ে পরদিন কাঠের মন্থনী দিয়ে মাখন তোলা হয়—তাই ঘি হয় সুগন্ধি ও দানাদার।',
  },
  {
    step: '03.',
    title: 'ধীর আঁচে জ্বাল দিয়ে সোনালী ঘি',
    detail: 'কম আঁচে জ্বাল দিয়ে খাঁটি দানাদার ঘি কাঁচের জারে সিল করা হয়, যাতে রঙ ও ঘ্রাণ থাকে একদম অটুট।',
  },
];

const PURITY_TESTS = [
  {
    icon: Sparkles,
    title: 'দানাদার ভাব ও ঘ্রাণ পরীক্ষা',
    desc: 'জার খুললেই ভাজা মাখনের মিষ্টি দেশি ঘ্রাণ বেরোবে এবং চামচে তুললে সূক্ষ্ম দানা (দানাদার টেক্সচার) স্পষ্ট দেখা যাবে।',
  },
  {
    icon: Droplets,
    title: 'হাতের তালুতে গলন পরীক্ষা',
    desc: 'অল্প একটু ঘি হাতের তালুতে রাখলে শরীরের উষ্ণতাতেই দ্রুত গলে যাবে—কোনো চর্বি বা ডালডার আস্তরণ জমবে না।',
  },
  {
    icon: Flame,
    title: 'হালকা আঁচে ভাজা পরীক্ষা',
    desc: 'গরম ভাত বা কড়াইয়ে দিলেই সোনালী বুদবুদ ও সুবাস ছড়াবে; কৃত্রিম এসেন্সের মতো কালো ধোঁয়া উঠবে না।',
  },
];

const USE_CASES = [
  { title: 'সোনামণির পুষ্টি', text: 'খিচুড়ি বা ভাতের সাথে ১ চা চামচ ঘি শিশুর মস্তিষ্ক ও হাড়ের গঠনে সহায়তা করে।' },
  { title: 'গরম ভাতে অমৃত', text: 'সাদা ভাত, আলু ভর্তা বা ডালের ওপর ১ চামচ ঢাললেই সাধারণ খাবার হয়ে ওঠে অসাধারণ।' },
  { title: 'পায়েস, পোলাও ও হালুয়া', text: 'ঈদ বা পারিবারিক আয়োজনে মিষ্টান্ন ও বিরিয়ানিতে আনে খাঁটি শাহী সুবাস।' },
  { title: 'প্রিয়জনকে স্বাস্থ্যকর উপহার', text: 'বাবা-মা বা আত্মীয়ের বাড়িতে নিয়ে যাওয়ার জন্য রুচিশীল কাঁচের জার প্যাকিং।' },
];

const FAQS = [
  {
    q: 'ডেলিভারির সময় কি ঘি গলে গিয়ে নষ্ট হয়ে যাবে?',
    a: 'একদমই না। তাপমাত্রা অনুযায়ী ঘি কখনো আংশিক তরল, কখনো দানাদার হয়ে জমে থাকে—এটিই খাঁটি গরুর ঘিয়ের স্বাভাবিক ধর্ম।',
  },
  {
    q: 'হাতে পেয়ে স্বাদ ও গন্ধ পরীক্ষা করে টাকা দিতে পারবো?',
    a: 'জি, ডেলিভারি ম্যানের সামনে জার দেখে এবং নিশ্চিত হয়েই ক্যাশ অন ডেলিভারিতে মূল্য পরিশোধ করতে পারবেন।',
  },
  {
    q: 'ফ্রিজে না রেখে বাইরে কতদিন ভালো থাকে?',
    a: 'শুষ্ক ও পরিষ্কার চামচ ব্যবহার করলে সাধারণ তাপমাত্রাতেই ৬ থেকে ৮ মাস ঘ্রাণ ও মান অটুট থাকে।',
  },
];

export default function LandingPageTwentySix({ onBack, data, onPlaceOrder }: Partial<DynamicTemplateProps> & { onBack?: () => void }) {
  const _ckPhone = (data?.whatsappNumber || "").trim() || "01804983626";
  const _ckTelHref = `tel:${_ckPhone.replace(/[^\d+]/g, "") || "01804983626"}`;
  const _ckCustomTitle = (data?.productTitle || "").trim() && (data?.productTitle || "").trim() !== "আপনার পণ্য" ? (data?.productTitle || "").trim() : "";
  const _ckHasCustomPrice = Boolean(data && ((data.applyOffer !== false && Number(data.offerPrice) > 0) || (data.applyOffer === false && Number(data.regularPrice) > 0)));
  const _ckPrice = _ckHasCustomPrice ? Math.max(1, data?.applyOffer !== false ? Number(data?.offerPrice) : Number(data?.regularPrice)) : 0;
  const _ckImg0 = data?.productImages?.[0]?.trim() || "";
  const _ckImg1 = data?.productImages?.[1]?.trim() || "";
  const _ckImg2 = data?.productImages?.[2]?.trim() || "";
  const _ckCustomPkgs = Array.isArray(data?.customPackages) ? data!.customPackages.filter((p) => p && typeof p.name === "string" && p.name.trim()).map((p, i) => ({ id: `custom-pkg-${i + 1}`, label: p.name.trim(), price: Math.max(1, Number(p.price) || _ckPrice || 1), regularPrice: p.oldPrice && Number(p.oldPrice) > 0 ? Number(p.oldPrice) : undefined, badge: p.tag?.trim() || undefined })) : [];

  const [selectedWeight, setSelectedWeight] = useState<'500g' | '1kg'>('500g');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeWeight = WEIGHT_PREVIEW.find((w) => w.id === selectedWeight) ?? WEIGHT_PREVIEW[0];

  const scrollToOrder = () => {
    document.getElementById('order-form-26')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#fdf6e3] text-[#3b2209] font-hind pb-20 md:pb-0">
      {onBack && (
        <div className="max-w-4xl mx-auto px-4 pt-4">
          <button
            type="button"
            onClick={onBack}
            className="text-xs font-semibold text-[#92400e] hover:text-[#3b2209] cursor-pointer py-1 rounded-none"
          >
            ← ফিরে যান
          </button>
        </div>
      )}

      {/* ১. মেইন প্রোডাক্ট ছবি সবার উপরে — বাটারক্রিম পার্চমেন্ট এডিটোরিয়াল */}
      <section className="max-w-4xl mx-auto px-4 pt-6 pb-12 text-center">
        <div className="max-w-xl mx-auto mb-5">
          <img
            src={_ckImg0 || GHEE_HERO}
            alt="খাঁটি পাবনার দানাদার গাওয়া ঘি"
            className="w-full h-72 sm:h-[400px] object-cover border border-[#d6b77b] shadow-sm"
            referrerPolicy="no-referrer"
          />

          <div className="inline-flex mt-3 border border-[#d6b77b] bg-[#fffbeb] p-1 gap-1">
            {WEIGHT_PREVIEW.map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => setSelectedWeight(w.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-bold cursor-pointer rounded-none transition ${
                  w.id === selectedWeight
                    ? 'bg-[#78350f] text-[#fef3c7]'
                    : 'text-[#78350f] hover:bg-[#fef3c7]'
                }`}
              >
                {w.label}
              </button>
            ))}
          </div>
        </div>

        <p className="text-xs font-semibold tracking-wider uppercase text-[#b45309] mb-2">
          পাবনা-সিরাজগঞ্জের ঐতিহ্যবাহী বিলোনা পদ্ধতিতে তৈরি · ১০০% খাঁটি
        </p>
        <h1 className="text-3xl sm:text-5xl font-bold leading-tight text-[#3b2209] text-balance mb-4">{_ckCustomTitle || (<>
          গরম ভাতে ঢাললেই ছড়াবে ছোটবেলার সেই{' '}
          <span className="text-[#b45309]">খাঁটি দানাদার গাওয়া ঘির ঘ্রাণ!</span>
        </>)}</h1>
        <p className="text-base sm:text-lg text-[#6b4423] max-w-2xl mx-auto leading-relaxed mb-6">
          ডালডা, পাম তেল কিংবা কৃত্রিম এসেন্সমুক্ত — সরাসরি দেশি গরুর দুধের দই মন্থন করে ধীর আঁচে জ্বাল দেওয়া আসল ঘি।
        </p>

        <div className="flex flex-wrap items-baseline justify-center gap-3 mb-5">
          <span className="font-headline text-3xl sm:text-4xl font-bold text-[#78350f] tabular-nums">
            {activeWeight.price}
          </span>
          <span className="text-lg text-[#9a7b5a] line-through tabular-nums">
            {activeWeight.old}
          </span>
          <span className="text-xs font-semibold text-[#92400e]">· {activeWeight.note}</span>
        </div>

        <div className="flex flex-nowrap items-center justify-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={scrollToOrder}
            className="font-headline bg-[#78350f] hover:bg-[#5c280a] text-[#fef3c7] font-bold px-4 sm:px-8 py-3.5 rounded-none text-xs sm:text-base cursor-pointer transition whitespace-nowrap min-h-[46px]"
          >
            অর্ডার করুন — {activeWeight.price}
          </button>
          <a
            href={_ckTelHref}
            className="border border-[#78350f]/50 bg-[#fffbeb] hover:bg-[#fef3c7] text-[#3b2209] font-bold px-3.5 sm:px-5 py-3.5 rounded-none text-xs sm:text-sm inline-flex items-center gap-1.5 transition whitespace-nowrap min-h-[46px]"
          >
            <Phone className="w-4 h-4 text-[#b45309] shrink-0" />
            <span className="tabular-nums">01700-000000</span>
          </a>
        </div>
      </section>

      {/* ২. দানাদার টেক্সচার ক্লোজআপ ও বিলোনা ৩-ধাপ প্রস্তুতি */}
      <section className="max-w-5xl mx-auto px-4 py-12 border-t border-[#e6d5b2]">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <img
              src={_ckImg1 || _ckImg0 || GHEE_SPOON}
              alt="চামচে তোলা খাঁটি দানাদার ঘি"
              className="w-full h-72 sm:h-80 object-cover border border-[#d6b77b]"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#3b2209] mb-6 text-balance">
              কীভাবে তৈরি হয় আমাদের প্রতিটি জার খাঁটি ঘি?
            </h2>
            <div className="divide-y divide-[#e6d5b2]">
              {BILONA_STEPS.map((item) => (
                <div key={item.step} className="py-4 flex items-start gap-4">
                  <span className="font-headline text-2xl font-bold text-[#b45309] tabular-nums shrink-0">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#3b2209] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#6b4423] leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ৩. ঘরে বসেই খাঁটি ঘি চেনার ৩টি সহজ পরীক্ষা */}
      <section className="max-w-5xl mx-auto px-4 py-12 border-t border-[#e6d5b2]">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#3b2209] mb-8 text-balance">
          হাতে পেয়েই নিজে পরীক্ষা করে নিন ঘি খাঁটি কিনা
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {PURITY_TESTS.map((t) => {
            const Icon = t.icon;
            return (
              <div
                key={t.title}
                className="bg-[#fffbeb] border border-[#e6d5b2] p-6"
              >
                <Icon className="w-6 h-6 text-[#b45309] mb-3" />
                <h3 className="text-base sm:text-lg font-bold text-[#3b2209] mb-2">{t.title}</h3>
                <p className="text-sm text-[#6b4423] leading-relaxed">{t.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ৪. দৈনন্দিন ব্যবহারের ৪টি উপায় */}
      <section className="max-w-5xl mx-auto px-4 py-10 border-t border-[#e6d5b2]">
        <div className="flex items-center justify-center gap-2 text-[#b45309] mb-6">
          <Utensils className="w-5 h-5" />
          <h2 className="text-2xl sm:text-3xl font-bold text-[#3b2209]">
            পরিবারের সবার প্রতিদিনে খাঁটি ঘিয়ের ছোঁয়া
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {USE_CASES.map((u) => (
            <div key={u.title} className="border-t-2 border-[#b45309] bg-[#fffbeb]/70 p-4">
              <h3 className="text-sm sm:text-base font-bold text-[#78350f] mb-1.5">{u.title}</h3>
              <p className="text-xs sm:text-sm text-[#6b4423] leading-relaxed">{u.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ৫. ক্রেতাদের মতামত */}
      <section className="max-w-4xl mx-auto px-4 py-10 border-t border-[#e6d5b2]">
        <div className="grid md:grid-cols-2 gap-6">
          <blockquote className="text-sm sm:text-base text-[#4a2b0d] leading-relaxed border-t border-[#d6b77b] pt-4">
            &ldquo;জার খোলার সাথে সাথেই পুরো রান্নাঘরে ঘ্রাণ ছড়িয়ে গেছে। বাজারের কেনা ঘির চেয়ে আসমান-জমিন পার্থক্য—বাচ্চার খিচুড়িতে প্রতিদিন দিচ্ছি।&rdquo;
            <footer className="mt-2 text-sm font-bold text-[#78350f]">
              — ফারজানা ইয়াসমিন, ধানমন্ডি
            </footer>
          </blockquote>
          <blockquote className="text-sm sm:text-base text-[#4a2b0d] leading-relaxed border-t border-[#d6b77b] pt-4">
            &ldquo;দ্বিতীয়বার ১ কেজির জার অর্ডার করলাম। দানাগুলো একদম পারফেক্ট আর গরম ভাতের সাথে অসাধারণ লাগে।&rdquo;
            <footer className="mt-2 text-sm font-bold text-[#78350f]">
              — মাহবুবুর রহমান, সিলেট
            </footer>
          </blockquote>
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-6 text-xs sm:text-sm font-semibold text-[#78350f]">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#b45309]" />
            কোনো কৃত্রিম ফ্লেভার নেই
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#b45309]" />
            পাবনা থেকে সরাসরি কাঁচের জারে প্যাকিং
          </span>
        </div>
      </section>

      {/* ৬. সাধারণ প্রশ্ন ও উত্তর */}
      <section className="max-w-3xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold text-center text-[#3b2209] mb-6">
          সাধারণ প্রশ্ন ও উত্তর
        </h2>
        <div className="divide-y divide-[#d6b77b] border-y border-[#d6b77b]">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full py-4 flex items-center justify-between gap-4 text-left font-bold text-base text-[#3b2209] cursor-pointer rounded-none"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-[#b45309] transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="pb-4 text-sm text-[#6b4423] leading-relaxed">{item.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ৭. অর্ডার ফর্ম (OrderFormOne - brassGold) */}
      <OrderFormOne
        sectionId="order-form-26"
        variant="brassGold"
        productName={_ckCustomTitle || "খাঁটি পাবনার দানাদার গাওয়া ঘি"}
        productPrice={_ckPrice || 950}
        productImage={_ckImg0 || GHEE_HERO}
        headerTitle={data?.checkoutHeading?.trim() || "পাবনার খাঁটি গাওয়া ঘি অর্ডার করতে নিচের ফর্মটি পূরণ করুন"}
        packages={_ckCustomPkgs.length > 0 ? _ckCustomPkgs : [
          { id: '500g', label: '৫০০ গ্রাম কাঁচের জার', price: 950, regularPrice: 1350 },
          {
            id: '1kg',
            label: '১ কেজি ফ্যামিলি জার',
            price: 1850,
            regularPrice: 2700,
            badge: '৫০৳ সাশ্রয় ও সেরা পছন্দ',
          },
        ]}
            onPlaceOrder={onPlaceOrder}
          />

      <LandingStickyBar
        priceText={activeWeight.price}
        subText={_ckCustomTitle || "পাবনার খাঁটি গাওয়া ঘি"}
        bgClass="bg-[#5c280a]"
        btnClass="bg-[#fde047] text-[#3b2209]"
        onOrderClick={scrollToOrder}
          phone={data?.whatsappNumber}
        />
    </div>
  );
}
