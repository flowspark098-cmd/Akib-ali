import { useState } from 'react';
import type { DynamicTemplateProps } from './templateTypes';
import {
  AlertCircle,
  CheckCircle2,
  Droplets,
  Flame,
  Leaf,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import OrderFormThree from './OrderFormThree';
import LandingStickyBar from './LandingStickyBar';

const OIL_HERO = '/assets/templates8/images/mustard_oil_hero_1798819340646.jpg';
const OIL_SEEDS = '/assets/templates8/images/mustard_oil_seeds_1798819342408.jpg';

const USAGE_MODES = [
  {
    id: 'bhorta',
    label: 'ভর্তা ও ঝাঁঝালো স্বাদ',
    title: 'নাক-চোখে ধরে আসার মতো আসল দেশি ঝাঁঝ',
    desc: 'মাগুরা ও সিরাজগঞ্জের বাছাইকৃত লাল ও হলুদ সরিষা একসাথে কাঠের ঘানিতে কম তাপে ভাঙানো হয় বলে আলু ভর্তা, শুঁটকি বা মুড়ি মাখায় আসে খাঁটি গ্রাম-বাংলার ঘ্রাণ।',
  },
  {
    id: 'cooking',
    label: 'প্রতিদিনের রান্না ও ভাজা',
    title: 'বেশি আঁচেও পুড়ে কালো হয় না, খাবার থাকে হালকা',
    desc: 'সয়াবিন বা পাম তেলের বদলে রান্নায় ব্যবহার করলে সরিষা ইলিশ, মাংস ও সবজিতে আলাদা স্বাদ আসে এবং গ্যাস্ট্রিকের জ্বালাপোড়া কম থাকে।',
  },
  {
    id: 'massage',
    label: 'শিশু ও বয়স্কদের মালিশ',
    title: '১০০% কেমিক্যাল ও খনিজ তেলমুক্ত নিরাপদ মালিশ',
    desc: 'কোনো ঝাঁঝালো কেমিক্যাল বা কৃত্রিম রঙ না থাকায় শীতে বা গোসলের আগে বাচ্চা ও বয়স্কদের শরীরে নিশ্চিন্তে ব্যবহার করতে পারবেন।',
  },
] as const;

const GHANI_PRO = [
  'তেঁতুল কাঠের ঘানিতে ৩৫° সেলসিয়াসের নিচে কোল্ড-প্রেস',
  'সরাসরি মাগুরা-সিরাজগঞ্জের বাছাইকৃত দেশি লাল সরিষা',
  '০% পাম তেল, ০% সয়াবিন, ০% কৃত্রিম ঝাঁঝের কেমিক্যাল',
  'ঘরোয়া ভর্তা ও আচারে দীর্ঘদিন ফাঙ্গাসমুক্ত রাখে',
];

const FACTORY_CON = [
  'লোহার মেশিনে অতিরিক্ত তাপে পুড়িয়ে পুষ্টিগুণ নষ্ট করা',
  'খরচ কমাতে পাম, সয়াবিন বা সস্তা খনিজ তেল মেশানো',
  'ঝাঁঝ আনার জন্য ক্ষতিকর রাসায়নিক অ্যালাইল আইসোথায়োসায়ানেট',
  'হালকা রঙ ও গন্ধে আসল দেশি স্বাদ থাকে না',
];

export default function LandingPageTwentySeven({ onBack, data, onPlaceOrder }: Partial<DynamicTemplateProps> & { onBack?: () => void }) {
  const _ckPhone = (data?.whatsappNumber || "").trim() || "01804983626";
  const _ckTelHref = `tel:${_ckPhone.replace(/[^\d+]/g, "") || "01804983626"}`;
  const _ckCustomTitle = (data?.productTitle || "").trim() && (data?.productTitle || "").trim() !== "আপনার পণ্য" ? (data?.productTitle || "").trim() : "";
  const _ckHasCustomPrice = Boolean(data && ((data.applyOffer !== false && Number(data.offerPrice) > 0) || (data.applyOffer === false && Number(data.regularPrice) > 0)));
  const _ckPrice = _ckHasCustomPrice ? Math.max(1, data?.applyOffer !== false ? Number(data?.offerPrice) : Number(data?.regularPrice)) : 0;
  const _ckImg0 = data?.productImages?.[0]?.trim() || "";
  const _ckImg1 = data?.productImages?.[1]?.trim() || "";
  const _ckImg2 = data?.productImages?.[2]?.trim() || "";
  const _ckCustomPkgs = Array.isArray(data?.customPackages) ? data!.customPackages.filter((p) => p && typeof p.name === "string" && p.name.trim()).map((p, i) => ({ id: `custom-pkg-${i + 1}`, label: p.name.trim(), price: Math.max(1, Number(p.price) || _ckPrice || 1), regularPrice: p.oldPrice && Number(p.oldPrice) > 0 ? Number(p.oldPrice) : undefined, badge: p.tag?.trim() || undefined })) : [];

  const [usageId, setUsageId] = useState<'bhorta' | 'cooking' | 'massage'>('bhorta');

  const activeUsage = USAGE_MODES.find((u) => u.id === usageId) ?? USAGE_MODES[0];

  const scrollToOrder = () => {
    document.getElementById('order-form-27')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#1a2e12] text-[#fefce8] font-hind pb-20 md:pb-0">
      {onBack && (
        <div className="max-w-5xl mx-auto px-4 pt-4">
          <button
            type="button"
            onClick={onBack}
            className="text-xs font-semibold text-[#bef264] hover:text-white cursor-pointer py-1 rounded-none"
          >
            ← ফিরে যান
          </button>
        </div>
      )}

      {/* ১. অ্যাসিমেট্রিক ২-কলাম হার্ভেস্ট স্প্লিট হিরো */}
      <section className="max-w-5xl mx-auto px-4 pt-6 pb-12">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#facc15] mb-3">
              <Leaf className="w-4 h-4" />
              <span>তেঁতুল কাঠের ঘানি · কোল্ড-প্রেস খাঁটি সরিষার তেল</span>
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold leading-tight text-balance mb-4">{_ckCustomTitle || (<>
              এক চামচ ঢাললেই ভর্তা ও রান্নায় ফিরে পাবেন{' '}
              <span className="text-[#facc15]">আসল দেশি ঘানির ঝাঁঝ!</span>
            </>)}</h1>
            <p className="text-base text-[#ecfccb] leading-relaxed mb-6">
              সরাসরি মাগুরা ও সিরাজগঞ্জের বাছাইকৃত লাল সরিষা কাঠের ঘানিতে কম তাপে ভাঙানো — কোনো পাম তেল, কেমিক্যাল বা কৃত্রিম রঙ নেই।
            </p>

            <div className="flex flex-wrap items-baseline gap-3 mb-6">
              <span className="font-headline text-3xl sm:text-4xl font-bold text-[#facc15] tabular-nums">
                ৭৮০৳
              </span>
              <span className="text-base text-[#a3e635]/70 line-through tabular-nums">৯৯০৳</span>
              <span className="text-xs text-[#d9f99d]">· ২ লিটার ফুড-গ্রেড বোতল</span>
            </div>

            <div className="flex flex-nowrap items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={scrollToOrder}
                className="font-headline bg-[#facc15] hover:bg-[#eab308] text-[#1a2e12] font-bold px-4 sm:px-7 py-3.5 rounded-none text-xs sm:text-base cursor-pointer transition whitespace-nowrap min-h-[46px]"
              >
                অর্ডার করুন — ৭৮০৳
              </button>
              <a
                href={_ckTelHref}
                className="border border-[#facc15]/60 bg-[#233d19] hover:bg-[#2c4d20] text-[#facc15] font-bold px-3.5 sm:px-5 py-3.5 rounded-none text-xs sm:text-sm inline-flex items-center gap-1.5 transition whitespace-nowrap min-h-[46px]"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span className="tabular-nums">01700-000000</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <img
              src={_ckImg0 || OIL_HERO}
              alt="কাঠের ঘানি-ভাঙা খাঁটি সরিষার তেল"
              className="w-full h-72 sm:h-[400px] object-cover border-2 border-[#facc15]/60 shadow-xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* ২. ৪-মেট্রিক ট্যাবুলার বিশুদ্ধতা বার */}
      <section className="max-w-5xl mx-auto px-4 py-8 border-y border-white/15">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
          {[
            { val: '৩৫°C', lbl: 'কোল্ড-প্রেস কাঠের ঘানি' },
            { val: '১০০%', lbl: 'দেশি লাল ও হলুদ সরিষা' },
            { val: '০%', lbl: 'পাম ও খনিজ তেলমুক্ত' },
            { val: '৭ দিন', lbl: 'মান যাচাই ও রিটার্ন সুবিধা' },
          ].map((m) => (
            <div key={m.lbl} className="bg-[#233d19] border border-white/15 py-4 px-3">
              <p className="font-headline text-2xl font-bold text-[#facc15] tabular-nums">{m.val}</p>
              <p className="text-xs text-[#d9f99d] mt-1">{m.lbl}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ৩. ইন্টারঅ্যাক্টিভ "কোথায় ব্যবহার করবেন?" টগল + সরিষা দানা ক্লোজআপ */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <img
              src={_ckImg1 || _ckImg0 || OIL_SEEDS}
              alt="খাঁটি দেশি সরিষা দানা ও সোনালী তেল"
              className="w-full h-72 sm:h-80 object-cover border border-white/20"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#facc15] mb-3 text-balance">
              আপনার রান্নাঘরে এই তেল কীভাবে স্বাদ বদলে দেবে?
            </h2>
            <p className="text-sm text-[#d9f99d] mb-5">বাটনে ক্লিক করে বিস্তারিত জানুন</p>

            <div className="flex flex-wrap gap-2 mb-5">
              {USAGE_MODES.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => setUsageId(u.id)}
                  className={`px-4 py-2.5 text-xs sm:text-sm font-bold cursor-pointer rounded-none transition ${
                    u.id === usageId
                      ? 'bg-[#facc15] text-[#1a2e12]'
                      : 'bg-[#233d19] border border-white/20 text-[#fefce8] hover:border-[#facc15]'
                  }`}
                >
                  {u.label}
                </button>
              ))}
            </div>

            <div className="bg-[#233d19] border border-[#facc15]/40 p-6">
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">{activeUsage.title}</h3>
              <p className="text-sm sm:text-base text-[#ecfccb] leading-relaxed">
                {activeUsage.desc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ৪. কাঠের ঘানি VS কারখানার রিফাইন্ড তেল */}
      <section className="max-w-5xl mx-auto px-4 py-12 border-t border-white/15">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#facc15] mb-8 text-balance">
          আসল কাঠের ঘানি বনাম বাজারের খোলা রিফাইন্ড তেল
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="border-2 border-[#facc15] bg-[#233d19] p-6">
            <h3 className="text-lg font-bold text-[#facc15] pb-3 mb-4 border-b border-white/15">
              আমাদের কাঠের ঘানি-ভাঙা তেল
            </h3>
            <ul className="space-y-2.5 text-sm text-[#fefce8]">
              {GHANI_PRO.map((p) => (
                <li key={p} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#facc15] shrink-0 mt-0.5" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-white/20 bg-[#14240e] p-6">
            <h3 className="text-lg font-bold text-rose-300 pb-3 mb-4 border-b border-white/10">
              মিলের রিফাইন্ড ও ভেজাল তেল
            </h3>
            <ul className="space-y-2.5 text-sm text-[#cbd5e1]">
              {FACTORY_CON.map((c) => (
                <li key={c} className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ৫. ৩-কলাম কিচেন বেনিফিট */}
      <section className="max-w-5xl mx-auto px-4 py-10 border-t border-white/15">
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { icon: Flame, t: 'আচার ও দীর্ঘ সংরক্ষণ', d: 'আম, জলপাই বা রসুনের আচারে খাঁটি সরিষার তেল প্রাকৃতিক প্রিজারভেটিভের কাজ করে।' },
            { icon: Droplets, t: 'স্বাস্থ্যকর ওমেগা-৩ ও ৬', d: 'কম তাপে ভাঙানোয় প্রাকৃতিক ফ্যাটি অ্যাসিড ও অ্যান্টিঅক্সিডেন্ট অটুট থাকে।' },
            { icon: ShieldCheck, t: 'হাতে পেয়ে চেক করুন', d: 'বোতল খুলে ঘ্রাণ ও রঙ দেখে পছন্দ হলেই ডেলিভারিম্যানকে মূল্য দিন।' },
          ].map((b) => {
            const Icon = b.icon;
            return (
              <div key={b.t} className="bg-[#233d19] border border-white/15 p-5">
                <Icon className="w-6 h-6 text-[#facc15] mb-3" />
                <h3 className="text-base font-bold text-white mb-1.5">{b.t}</h3>
                <p className="text-sm text-[#d9f99d] leading-relaxed">{b.d}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ৬. সরাসরি হোয়াটসঅ্যাপ ও ফোন */}
      <section className="max-w-4xl mx-auto px-4 py-10 border-t border-white/15 text-center space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-[#facc15]">
          পাইকারি বা ফ্যামিলি জারের জন্য সরাসরি কথা বলুন
        </h2>
        <div className="flex flex-nowrap justify-center gap-2 sm:gap-3">
          <a
            href={`https://wa.me/88${_ckPhone.replace(/\D/g, "")}`}
            target="_blank"
            rel="noreferrer"
            className="bg-[#16a34a] hover:bg-[#15803d] text-white font-bold px-4 sm:px-6 py-3 rounded-none text-xs sm:text-sm inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>হোয়াটসঅ্যাপ</span>
          </a>
          <a
            href={_ckTelHref}
            className="bg-[#facc15] hover:bg-[#eab308] text-[#1a2e12] font-bold px-4 sm:px-6 py-3 rounded-none text-xs sm:text-sm inline-flex items-center gap-1.5 whitespace-nowrap tabular-nums"
          >
            <Phone className="w-4 h-4 shrink-0" />
            <span>01700-000000</span>
          </a>
        </div>
      </section>

      {/* ৭. অর্ডার ফর্ম (OrderFormThree - freshGreen) */}
      <OrderFormThree
        sectionId="order-form-27"
        variant="freshGreen"
        productName={_ckCustomTitle || "খাঁটি কাঠের ঘানি-ভাঙা সরিষার তেল"}
        productPrice={_ckPrice || 780}
        productImage={_ckImg0 || OIL_HERO}
        headerTitle={data?.checkoutHeading?.trim() || "ঘানি-ভাঙা সরিষার তেল অর্ডার করতে ফর্মটি পূরণ করুন"}
        packages={_ckCustomPkgs.length > 0 ? _ckCustomPkgs : [
          { id: '2l', label: '২ লিটার ফুড-গ্রেড বোতল', price: 780, regularPrice: 990 },
          {
            id: '5l',
            label: '৫ লিটার ফ্যামিলি জার (মাসিক প্যাক)',
            price: 1890,
            regularPrice: 2475,
            badge: 'সেরা সাশ্রয় ও জনপ্রিয়',
          },
        ]}
            insideDhakaCharge={data?.insideDhakaCharge}
            outsideDhakaCharge={data?.outsideDhakaCharge}
            paymentPhone={data?.whatsappNumber}
            onPlaceOrder={onPlaceOrder}
          />

      <LandingStickyBar
        priceText={_ckPrice ? `৳${_ckPrice}` : "৭৮০৳ (২ লিটার)"}
        subText={_ckCustomTitle || "কাঠের ঘানি-ভাঙা সরিষার তেল"}
        bgClass="bg-[#14240e]"
        btnClass="bg-[#facc15] text-[#1a2e12]"
        onOrderClick={scrollToOrder}
          phone={data?.whatsappNumber}
        />
    </div>
  );
}
