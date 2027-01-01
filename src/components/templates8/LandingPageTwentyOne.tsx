import { CheckCircle2, Flame, MessageSquare, Phone, ShieldCheck } from 'lucide-react';
import type { DynamicTemplateProps } from './templateTypes';
import OrderFormOne from './OrderFormOne';
import LandingStickyBar from './LandingStickyBar';

const BAG_HERO = '/assets/templates8/images/heating_bag_hero_1798815379874.jpg';
const BAG_DETAIL = '/assets/templates8/images/heating_bag_detail_1798815377924.jpg';

const RELIEF_SCENARIOS = [
  {
    title: 'কোমর ও পিঠ ব্যথা',
    detail: 'দীর্ঘক্ষণ বসে কাজ বা বয়স্কদের মেরুদণ্ডের টান ধরা ব্যথায় মৃদু উষ্ণ সেঁক তাৎক্ষণিক আরাম দেয়।',
  },
  {
    title: 'পিরিয়ড ক্র্যাম্প',
    detail: 'তলপেটে নরম ভেলভেট কভারসহ রাখলে মাসিকের তীব্র ব্যথা ও খিঁচুনি দ্রুত কমে আসে।',
  },
  {
    title: 'হাঁটু ও গিঁটের বাত',
    detail: 'শীতকাল বা বৃষ্টির দিনে বয়স্ক বাবা-মায়ের হাঁটু ও গিঁটের ব্যথা উপশমে চমৎকার কাজ করে।',
  },
  {
    title: 'শীতের হাত-পা গরম রাখা',
    detail: 'রাতে ঘুমানোর আগে লেপের নিচে রাখলে ঘণ্টাব্যাপী আরামদায়ক উষ্ণতা ধরে রাখে।',
  },
];

const CHAT_PROOFS = [
  {
    sender: 'সালমা খাতুন • গাজীপুর',
    msg: 'আম্মুর হাঁটু ব্যথার জন্য ২ পিস নিয়েছিলাম। চুলায় পানি গরম করার ঝামেলা নাই, মাত্র ৮–১০ মিনিট চার্জ দিলেই ২ ঘণ্টা গরম থাকে!',
    time: 'গতকাল, রাত ৯:১৫',
  },
  {
    sender: 'নাফিসা তাসনিম • ধানমন্ডি',
    msg: 'পিরিয়ডের সময় পেটে দেওয়ার জন্য দারুণ। অটো কাট-অফ থাকায় অতিরিক্ত গরম হয়ে ফেটে যাওয়ার ভয় নাই।',
    time: '২ দিন আগে, বিকাল ৫:৪০',
  },
];

export default function LandingPageTwentyOne({ onBack, data, onPlaceOrder }: Partial<DynamicTemplateProps> & { onBack?: () => void }) {
  const _ckPhone = (data?.whatsappNumber || "").trim() || "01804983626";
  const _ckTelHref = `tel:${_ckPhone.replace(/[^\d+]/g, "") || "01804983626"}`;
  const _ckCustomTitle = (data?.productTitle || "").trim() && (data?.productTitle || "").trim() !== "আপনার পণ্য" ? (data?.productTitle || "").trim() : "";
  const _ckHasCustomPrice = Boolean(data && ((data.applyOffer !== false && Number(data.offerPrice) > 0) || (data.applyOffer === false && Number(data.regularPrice) > 0)));
  const _ckPrice = _ckHasCustomPrice ? Math.max(1, data?.applyOffer !== false ? Number(data?.offerPrice) : Number(data?.regularPrice)) : 0;
  const _ckImg0 = data?.productImages?.[0]?.trim() || "";
  const _ckImg1 = data?.productImages?.[1]?.trim() || "";
  const _ckImg2 = data?.productImages?.[2]?.trim() || "";
  const _ckCustomPkgs = Array.isArray(data?.customPackages) ? data!.customPackages.filter((p) => p && typeof p.name === "string" && p.name.trim()).map((p, i) => ({ id: `custom-pkg-${i + 1}`, label: p.name.trim(), price: Math.max(1, Number(p.price) || _ckPrice || 1), regularPrice: p.oldPrice && Number(p.oldPrice) > 0 ? Number(p.oldPrice) : undefined, badge: p.tag?.trim() || undefined })) : [];

  const scrollToOrder = () => {
    document.getElementById('order-form-21')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#5c1616] text-white font-hind pb-20 md:pb-0">
      {onBack && (
        <div className="max-w-5xl mx-auto px-4 pt-4">
          <button
            type="button"
            onClick={onBack}
            className="text-xs font-semibold text-[#fecaca] hover:text-white cursor-pointer py-1"
          >
            ← ফিরে যান
          </button>
        </div>
      )}
      {/* ১. রিচ টেরাকোটা রুবি ক্যানভাস — ছবি-প্রথম ইনফোগ্রাফিক কার্ড */}
      <section className="max-w-5xl mx-auto px-4 pt-8 pb-10">
        <div className="bg-[#fff7f0] text-[#450a0a] rounded-3xl p-5 sm:p-8 shadow-lg border border-[#fecaca]">
          <div className="grid lg:grid-cols-12 gap-7 items-center">
            <div className="lg:col-span-6">
              <img
                src={_ckImg0 || BAG_HERO}
                alt="রিচার্জেবল ইলেকট্রিক গরম পানির সেঁক ব্যাগ"
                className="w-full h-72 sm:h-96 object-cover rounded-2xl"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#991b1b] mb-2">
                <Flame className="w-4 h-4" />
                <span>অটো থার্মাল কাট-অফ • প্রি-ফিল্ড ওয়াটার ব্যাগ</span>
              </p>
              <h1 className="text-2xl sm:text-4xl font-bold leading-tight text-balance mb-4">{_ckCustomTitle || (<>
                পানি ফুটানোর ঝামেলা ছাড়াই মাত্র ৮ মিনিট চার্জে ২–৩ ঘণ্টা আরামদায়ক উষ্ণ সেঁক!
              </>)}</h1>

              <ul className="space-y-2.5 text-sm sm:text-base text-[#7f1d1d] mb-6">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#b91c1c] shrink-0 mt-0.5" />
                  <span>অতিরিক্ত গরম হলে নিজে থেকেই বিদ্যুৎ সংযোগ বিচ্ছিন্ন হয় (অটো কাট-অফ)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#b91c1c] shrink-0 mt-0.5" />
                  <span>ভেতরে বিশেষ তাপ-সংরক্ষক জেল তরল আগে থেকেই ভরা থাকে</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#b91c1c] shrink-0 mt-0.5" />
                  <span>নরম ভেলভেট পকেটে হাত ঢুকিয়েও আরামদায়ক তাপ নেওয়া যায়</span>
                </li>
              </ul>

              <div className="flex flex-nowrap items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={scrollToOrder}
                  className="font-headline bg-[#991b1b] hover:bg-[#7f1d1d] text-white font-bold px-4 sm:px-7 py-3.5 rounded-none text-xs sm:text-base cursor-pointer transition whitespace-nowrap"
                >
                  অর্ডার করুন — ৪৯০৳
                </button>
                <a
                  href={_ckTelHref}
                  className="border border-[#fca5a5] bg-white hover:bg-[#fef2f2] text-[#450a0a] font-bold px-3.5 sm:px-5 py-3.5 rounded-none text-xs sm:text-sm inline-flex items-center gap-1.5 transition whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#991b1b] shrink-0" />
                  <span className="tabular-nums">01700-000000</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ২. ৪টি ব্যবহারের ক্ষেত্র + সেফটি ডিটেইল ছবি */}
      <section className="max-w-5xl mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-balance">
              ঘরের ছোট-বড় সবার ব্যথা ও শীতের আরামে একটিই সমাধান
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {RELIEF_SCENARIOS.map((item) => (
                <div
                  key={item.title}
                  className="border border-white/20 rounded-xl p-5 bg-white/5"
                >
                  <h3 className="text-lg font-bold text-[#fde68a] mb-1.5">{item.title}</h3>
                  <p className="text-sm text-[#fecaca] leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <img
              src={_ckImg1 || _ckImg0 || BAG_DETAIL}
              alt="ইলেকট্রিক সেঁক ব্যাগের চার্জিং স্লট ও ভেলভেট কভার"
              className="w-full rounded-2xl border border-white/20 object-cover"
              referrerPolicy="no-referrer"
            />
            <p className="mt-3 text-xs text-[#fecaca] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#fde68a] shrink-0" />
              <span>বক্সে পাচ্ছেন: ১টি হিটিং ব্যাগ + ১টি পাওয়ার কেবল + ১টি ফানেল</span>
            </p>
          </div>
        </div>
      </section>

      {/* ৩. কাস্টমার মেসেঞ্জার চ্যাট ফিডব্যাক */}
      <section className="max-w-4xl mx-auto px-4 py-10 border-t border-white/15">
        <h2 className="text-2xl font-bold text-center mb-6">
          ক্রেতাদের সরাসরি ইনবক্স রিভিউ
        </h2>
        <div className="grid md:grid-cols-2 gap-5">
          {CHAT_PROOFS.map((chat) => (
            <div
              key={chat.sender}
              className="bg-white text-[#1e293b] rounded-2xl p-5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-gray-100">
                <span className="font-bold text-sm text-[#991b1b] flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4" />
                  {chat.sender}
                </span>
                <span className="text-xs text-gray-400">{chat.time}</span>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">{chat.msg}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ৪. ব্যবহারের সহজ ৩ ধাপ + সাধারণ রাবার ব্যাগের সাথে পার্থক্য */}
      <section className="max-w-5xl mx-auto px-4 py-10 border-t border-white/15">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="border border-white/20 bg-white/5 rounded-[4px] p-6">
            <h3 className="text-lg font-bold text-[#fde68a] mb-4">
              মাত্র ৩ ধাপে নিরাপদ ব্যবহারবিধি
            </h3>
            <ol className="space-y-2.5 text-sm text-[#fecaca]">
              <li><strong>১.</strong> চার্জিং ক্যাপ সরিয়ে কেবলটি ব্যাগের সকেটে লাগান ও সমতল টেবিলে রাখুন।</li>
              <li><strong>২.</strong> সুইচ অন করলে লাল বাতি জ্বলবে—মাত্র ৮ থেকে ১০ মিনিটে ৭০° তাপমাত্রায় পৌঁছে নিজেই বন্ধ হবে।</li>
              <li><strong>৩.</strong> কেবল খুলে শরীরের ব্যথার স্থানে রাখুন; একবার চার্জে ২ থেকে ৩ ঘণ্টা উষ্ণ থাকে।</li>
            </ol>
          </div>

          <div className="border border-white/20 bg-white/5 rounded-[4px] p-6">
            <h3 className="text-lg font-bold text-[#fde68a] mb-4">
              সাধারণ রাবার ব্যাগের চেয়ে কেন এটি নিরাপদ?
            </h3>
            <ul className="space-y-2 text-sm text-[#fecaca]">
              <li>• প্রতিবার গ্যাস বা চুলায় পানি ফুটিয়ে ঢালতে গিয়ে হাত পোড়ার ঝুঁকি নেই</li>
              <li>• ভেতরের জেল ৬ স্তরের লিক-প্রুফ পিভিসি লেয়ারে সিল করা—পানি চুঁইয়ে পড়ে না</li>
              <li>• চার্জিং ক্লিপ ও অটো-কাট সেন্সর অতিরিক্ত তাপে বিস্ফোরণের আশঙ্কা শূন্য রাখে</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ৫. অর্ডার ফর্ম (OrderFormOne - rosewood, ১ বনাম ২ ব্যাগ প্যাকেজ) */}
      <OrderFormOne
        sectionId="order-form-21"
        variant="rosewood"
        productName={_ckCustomTitle || "রিচার্জেবল ইলেকট্রিক গরম পানির সেঁক ব্যাগ"}
        productPrice={_ckPrice || 490}
        productImage={_ckImg0 || BAG_HERO}
        headerTitle={data?.checkoutHeading?.trim() || "ইলেকট্রিক সেঁক ব্যাগ অর্ডার করতে নিচের ফর্মটি পূরণ করুন"}
        packages={_ckCustomPkgs.length > 0 ? _ckCustomPkgs : [
          { id: '1-bag', label: '১ পিস সেঁক ব্যাগ (কেবলসহ)', price: 490, regularPrice: 750 },
          {
            id: '2-bags',
            label: '২ পিস ফ্যামিলি সেট (বাবা-মায়ের জন্য)',
            price: 890,
            regularPrice: 1500,
            badge: 'সেরা সাশ্রয়',
          },
        ]}
            onPlaceOrder={onPlaceOrder}
          />

      <LandingStickyBar
        priceText={_ckPrice ? `৳${_ckPrice}` : "৪৯০৳ / ১ পিস"}
        subText={_ckCustomTitle || "রিচার্জেবল ইলেকট্রিক সেঁক ব্যাগ"}
        bgClass="bg-[#450a0a]"
        btnClass="bg-[#fde047] text-[#450a0a]"
        onOrderClick={scrollToOrder}
          phone={data?.whatsappNumber}
        />
    </div>
  );
}
