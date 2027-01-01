import { useState } from 'react';
import type { DynamicTemplateProps } from './templateTypes';
import { Check, MessageCircle, Phone, Sparkles } from 'lucide-react';
import OrderFormOne from './OrderFormOne';
import LandingStickyBar from './LandingStickyBar';

const SERUM_HERO = '/assets/templates8/images/face_serum_hero_1798801108698.jpg';
const SERUM_FLATLAY = '/assets/templates8/images/face_serum_flatlay_1798801109587.jpg';

const KEY_ACTIVES = [
  {
    num: '01.',
    title: '১০% পিওর ভিটামিন-সি',
    desc: 'রোদে পোড়া কালচে ভাব, ব্রণের পুরোনো দাগ এবং অসম স্কিন টোন ধীরে ধীরে উজ্জ্বল করে।',
  },
  {
    num: '02.',
    title: '৫% নিয়াসিনামাইড',
    desc: 'মুখের অতিরিক্ত তেলতেলে ভাব নিয়ন্ত্রণ করে এবং খোলা পোরস ছোট রাখতে সাহায্য করে।',
  },
  {
    num: '03.',
    title: 'হায়ালুরনিক অ্যাসিড',
    desc: 'ত্বক ভারী বা আঠালো না করেই ভেতর থেকে দীর্ঘক্ষণ আর্দ্র ও কোমল রাখে।',
  },
];

const SKIN_BENEFITS = [
  'সব ধরনের ত্বকের জন্য উপযোগী (তৈলাক্ত ও সংবেদনশীল ত্বকেও মানায়)',
  'ব্যবহারের পর মুখ কালো বা চিটচিটে হয় না',
  'ব্রণ ও পিম্পলের লালচে দাগ হালকা করতে সহায়ক',
  'সানস্ক্রিন ও মেকআপের নিচে সহজেই মিশে যায়',
  'প্যারাবেন, সালফেট ও ক্ষতিকর স্টেরয়েডমুক্ত',
  'ছেলে ও মেয়ে উভয়ই সকাল-রাত ব্যবহার করতে পারবেন',
  'চোখের নিচের ক্লান্ত ভাব ও মলিনতা কমায়',
  '৩০ মিলি ড্রপার বোতল—নিয়মিত দেড় থেকে দুই মাস চলে',
];

export default function LandingPageFifteen({ onBack, data, onPlaceOrder }: Partial<DynamicTemplateProps> & { onBack?: () => void }) {
  const _ckPhone = (data?.whatsappNumber || "").trim() || "01804983626";
  const _ckTelHref = `tel:${_ckPhone.replace(/[^\d+]/g, "") || "01804983626"}`;
  const _ckCustomTitle = (data?.productTitle || "").trim() && (data?.productTitle || "").trim() !== "আপনার পণ্য" ? (data?.productTitle || "").trim() : "";
  const _ckHasCustomPrice = Boolean(data && ((data.applyOffer !== false && Number(data.offerPrice) > 0) || (data.applyOffer === false && Number(data.regularPrice) > 0)));
  const _ckPrice = _ckHasCustomPrice ? Math.max(1, data?.applyOffer !== false ? Number(data?.offerPrice) : Number(data?.regularPrice)) : 0;
  const _ckImg0 = data?.productImages?.[0]?.trim() || "";
  const _ckImg1 = data?.productImages?.[1]?.trim() || "";
  const _ckImg2 = data?.productImages?.[2]?.trim() || "";
  const _ckCustomPkgs = Array.isArray(data?.customPackages) ? data!.customPackages.filter((p) => p && typeof p.name === "string" && p.name.trim()).map((p, i) => ({ id: `custom-pkg-${i + 1}`, label: p.name.trim(), price: Math.max(1, Number(p.price) || _ckPrice || 1), regularPrice: p.oldPrice && Number(p.oldPrice) > 0 ? Number(p.oldPrice) : undefined, badge: p.tag?.trim() || undefined })) : [];

  const [photoView, setPhotoView] = useState<'bottle' | 'box'>('bottle');

  const scrollToOrder = () => {
    document.getElementById('order-form-15')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#fdf4f5] text-[#4c0519] font-hind pb-20 md:pb-0">
      {onBack && (
        <div className="max-w-4xl mx-auto px-4 pt-4">
          <button
            type="button"
            onClick={onBack}
            className="text-xs font-semibold text-[#9f1239] hover:text-[#4c0519] cursor-pointer py-1"
          >
            ← ফিরে যান
          </button>
        </div>
      )}
      {/* ১. মেইন প্রোডাক্ট ছবি সবার আগে + বোতল/বক্স সুইচার */}
      <section className="max-w-4xl mx-auto px-4 pt-8 pb-12 text-center">
        <div className="max-w-xl mx-auto mb-5">
          <img
            src={photoView === 'bottle' ? SERUM_HERO : SERUM_FLATLAY}
            alt="ভিটামিন-সি ও নিয়াসিনামাইড গ্লো ফেস সিরাম"
            className="w-full h-72 sm:h-96 object-cover rounded-2xl shadow-sm"
            referrerPolicy="no-referrer"
          />
          <div className="inline-flex mt-3 bg-white/80 border border-[#fecdd3] rounded-[4px] p-1 gap-1">
            <button
              type="button"
              onClick={() => setPhotoView('bottle')}
              className={`px-4 py-1.5 rounded-none text-xs font-bold cursor-pointer transition ${
                photoView === 'bottle'
                  ? 'bg-[#be123c] text-white'
                  : 'text-[#881337] hover:bg-[#ffe4e6]'
              }`}
            >
              সিরাম বোতল
            </button>
            <button
              type="button"
              onClick={() => setPhotoView('box')}
              className={`px-4 py-1.5 rounded-none text-xs font-bold cursor-pointer transition ${
                photoView === 'box'
                  ? 'bg-[#be123c] text-white'
                  : 'text-[#881337] hover:bg-[#ffe4e6]'
              }`}
            >
              প্যাকেজিং ও উপাদান
            </button>
          </div>
        </div>

        <p className="text-xs font-bold uppercase tracking-widest text-[#e11d48] mb-2">
          ডেইলি ব্রাইটেনিং ও ডার্ক-স্পট কেয়ার
        </p>
        <h1 className="text-3xl sm:text-5xl font-bold text-[#4c0519] leading-tight text-balance mb-4">{_ckCustomTitle || (<>
          ত্বক ফর্সা করার মিথ্যা আশ্বাস নয়—প্রাকৃতিক উজ্জ্বলতা ফিরিয়ে আনে ভেতর থেকে
        </>)}</h1>
        <p className="text-base sm:text-lg text-[#881337]/90 max-w-2xl mx-auto leading-relaxed mb-7">
          ভিটামিন-সি ও নিয়াসিনামাইডের হালকা জেল-বেজড ফর্মুলা মুহূর্তেই ত্বকে মিশে গিয়ে রোদে পোড়া কালচে ভাব, ব্রণের দাগ ও রুক্ষতা দূর করতে কাজ করে।
        </p>

        <div className="flex flex-nowrap items-center justify-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={scrollToOrder}
            className="font-headline bg-[#e11d48] hover:bg-[#be123c] text-white font-bold px-4 sm:px-7 py-3.5 rounded-none text-xs sm:text-base cursor-pointer transition shadow-sm whitespace-nowrap"
          >
            অর্ডার করুন — ৭৫০৳
          </button>
          <a
            href={_ckTelHref}
            className="border border-[#fda4af] bg-white hover:bg-[#fff1f2] text-[#4c0519] font-bold px-3.5 sm:px-5 py-3.5 rounded-none text-xs sm:text-sm inline-flex items-center gap-1.5 transition whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-[#e11d48] shrink-0" />
            <span className="tabular-nums">01700-000000</span>
          </a>
        </div>
      </section>

      {/* ২. ০১-০৩ এডিটোরিয়াল উপাদান বিবরণী (কোনো বক্সি কার্ড ছাড়া ক্লিন লাইন) */}
      <section className="max-w-4xl mx-auto px-4 py-10 border-t border-[#fecdd3]">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#4c0519] mb-8 text-balance">
          কেন এই ৩০ মিলি সিরামটি আপনার দৈনন্দিন রুটিনে থাকা জরুরি?
        </h2>
        <div className="divide-y divide-[#fecdd3]">
          {KEY_ACTIVES.map((item) => (
            <div
              key={item.num}
              className="py-5 grid sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
            >
              <span className="font-headline sm:col-span-2 text-2xl font-bold text-[#e11d48] tabular-nums">
                {item.num}
              </span>
              <h3 className="sm:col-span-4 text-lg font-bold text-[#4c0519]">{item.title}</h3>
              <p className="sm:col-span-6 text-sm sm:text-base text-[#881337] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ৩. ২-কলাম ৮-পয়েন্ট স্কিন বেনিফিট চেকলিস্ট */}
      <section className="max-w-4xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold text-[#4c0519] mb-6 text-balance">
          এক নজরে সিরামের কার্যকরী দিকগুলো
        </h2>
        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
          {SKIN_BENEFITS.map((benefit) => (
            <div key={benefit} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-[#e11d48] shrink-0 mt-0.5" />
              <span className="text-sm sm:text-base text-[#4c0519]">{benefit}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ৪. ডায়াগোনাল কাটা দাম অফার ব্যানার ও পরামর্শ বাটন */}
      <section className="max-w-4xl mx-auto px-4 py-8">
        <div className="border-2 border-[#fda4af] rounded-2xl p-6 sm:p-8 text-center bg-white/60">
          <p className="inline-flex items-center gap-1.5 text-sm font-bold text-[#be123c] mb-2">
            <Sparkles className="w-4 h-4" />
            <span>সীমিত সময়ের বিশেষ অফার</span>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 my-2">
            <span className="font-headline relative text-2xl font-bold text-[#9f1239]/55 px-2 tabular-nums">
              ১,১৫০৳
              <span className="absolute left-0 right-0 top-1/2 h-0.5 bg-[#e11d48] -rotate-12" />
            </span>
            <span className="font-headline text-4xl font-bold text-[#be123c] tabular-nums">৭৫০৳</span>
          </div>
          <p className="text-sm text-[#881337] mb-5">
            সারাদেশে হোম ডেলিভারি ও হাতে পেয়ে দেখে নেওয়ার নিশ্চয়তা
          </p>
          <div className="flex flex-nowrap justify-center gap-2 sm:gap-3">
            <a
              href={`https://wa.me/88${_ckPhone.replace(/\D/g, "")}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#16a34a] hover:bg-[#15803d] text-white font-bold px-4 sm:px-5 py-3 rounded-none text-xs sm:text-sm transition whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>হোয়াটসঅ্যাপ পরামর্শ</span>
            </a>
            <a
              href={_ckTelHref}
              className="inline-flex items-center gap-1.5 border border-[#fda4af] bg-white hover:bg-[#fff1f2] text-[#4c0519] font-bold px-4 sm:px-5 py-3 rounded-none text-xs sm:text-sm transition whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#e11d48] shrink-0" />
              <span className="tabular-nums">01700-000000</span>
            </a>
          </div>
        </div>
      </section>

      {/* ৫. সকাল ও রাতের ব্যবহার রুটিন + ব্যবহারকারীর অনুভূতি */}
      <section className="max-w-4xl mx-auto px-4 py-10 border-t border-[#fecdd3]">
        <h2 className="text-2xl font-bold text-[#4c0519] mb-6 text-center">
          সকাল ও রাতের স্কিনকেয়ারে কীভাবে প্রয়োগ করবেন?
        </h2>
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white/80 border border-[#fecdd3] rounded-[4px] p-5">
            <h3 className="font-bold text-[#be123c] text-base mb-2">সকালের রুটিন</h3>
            <p className="text-sm text-[#4c0519] leading-relaxed">
              ফেসওয়াশ দিয়ে মুখ ধুয়ে ৩ ফোঁটা সিরাম মুখে লাগিয়ে আলতোভাবে ড্যাব করুন, এরপর অবশ্যই সানস্ক্রিন বা ময়েশ্চারাইজার ব্যবহার করুন।
            </p>
          </div>
          <div className="bg-white/80 border border-[#fecdd3] rounded-[4px] p-5">
            <h3 className="font-bold text-[#be123c] text-base mb-2">রাতের রুটিন</h3>
            <p className="text-sm text-[#4c0519] leading-relaxed">
              রাতে পরিষ্কার মুখে ৩–৪ ফোঁটা সিরাম দিয়ে সারারাত রেখে দিন—ভিটামিন-সি ও নিয়াসিনামাইড ঘুমের মধ্যেই ব্রণের দাগ হালকা করবে।
            </p>
          </div>
        </div>

        <div className="border-t border-[#fecdd3] pt-6 grid sm:grid-cols-2 gap-5 text-sm">
          <blockquote className="text-[#4c0519] italic">
            “আমার তৈলাক্ত ত্বকে অন্য সিরাম চিটচিটে লাগতো, এটা খুব হালকা এবং ৩ সপ্তাহে নাকের পাশের কালো ভাব অনেকটা কমেছে।” — <strong className="not-italic text-[#be123c]">সামিয়া ইসলাম, মিরপুর</strong>
          </blockquote>
          <blockquote className="text-[#4c0519] italic">
            “রোদে পোড়া দাগ অনেকটাই পরিষ্কার হয়েছে। ৩০ মিলি ড্রপার বোতল বেশ দীর্ঘদিন চলে।” — <strong className="not-italic text-[#be123c]">আরিফা রহমান, সিলেট</strong>
          </blockquote>
        </div>
      </section>

      {/* ৬. অর্ডার ফর্ম (OrderFormOne - coral) */}
      <OrderFormOne
        sectionId="order-form-15"
        variant="coral"
        productName={_ckCustomTitle || "ভিটামিন-সি ও নিয়াসিনামাইড গ্লো ফেস সিরাম (৩০ মিলি)"}
        productPrice={_ckPrice || 750}
        productImage={_ckImg0 || SERUM_HERO}
        headerTitle={data?.checkoutHeading?.trim() || "সিরামটি অর্ডার করতে নিচের ফর্মটি পূরণ করুন"}
            onPlaceOrder={onPlaceOrder}
          />

      <LandingStickyBar
        priceText={_ckPrice ? `৳${_ckPrice}` : "৭৫০৳ (৩০ মিলি)"}
        subText={_ckCustomTitle || "ভিটামিন-সি গ্লো ফেস সিরাম"}
        bgClass="bg-[#881337]"
        btnClass="bg-[#fde047] text-[#4c0519]"
        onOrderClick={scrollToOrder}
          phone={data?.whatsappNumber}
        />
    </div>
  );
}
