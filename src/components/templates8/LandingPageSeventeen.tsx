import { useState } from 'react';
import type { DynamicTemplateProps } from './templateTypes';
import { BatteryCharging, CheckCircle2, Phone, Sparkles, Timer } from 'lucide-react';
import OrderFormOne from './OrderFormOne';
import LandingStickyBar from './LandingStickyBar';

const JUICER_HERO = '/assets/templates8/images/juicer_blender_hero_1798814564748.jpg';
const JUICER_DETAIL = '/assets/templates8/images/juicer_blender_closeup_1798814567031.jpg';

const RECIPES = [
  {
    id: 'mango',
    label: 'আম-দই লস্যি',
    ingredients: 'পাকা আম + মিষ্টি দই + ঠান্ডা পানি + সামান্য বরফ',
    time: '২৫ সেকেন্ড',
    result: 'একদম রেস্টুরেন্টের মতো মসৃণ ও ঘন লস্যি তৈরি হয় অফিসে বা বাড়িতেই।',
  },
  {
    id: 'dates',
    label: 'খেজুর ও বাদাম শেক',
    ingredients: '৪টি নরম খেজুর + ১ গ্লাস দুধ + ভেজানো কাঠবাদাম',
    time: '৩৫ সেকেন্ড',
    result: 'ইফতার বা সকালের নাশতায় শক্তি জোগাতে ৬-ব্লেডের মোটর সহজেই গুঁড়ো করে দেয়।',
  },
  {
    id: 'green',
    label: 'শসা ও লেবুর ডিটক্স',
    ingredients: 'কচি শসার টুকরো + পুদিনা পাতা + লেবুর রস + ঠান্ডা পানি',
    time: '২০ সেকেন্ড',
    result: 'গরমে ক্লান্তি দূর করতে ও ডায়েটের জন্য একদম ফ্রেশ জুস প্রস্তুত।',
  },
] as const;

export default function LandingPageSeventeen({ onBack, data, onPlaceOrder }: Partial<DynamicTemplateProps> & { onBack?: () => void }) {
  const _ckPhone = (data?.whatsappNumber || "").trim() || "01804983626";
  const _ckTelHref = `tel:${_ckPhone.replace(/[^\d+]/g, "") || "01804983626"}`;
  const _ckCustomTitle = (data?.productTitle || "").trim() && (data?.productTitle || "").trim() !== "আপনার পণ্য" ? (data?.productTitle || "").trim() : "";
  const _ckHasCustomPrice = Boolean(data && ((data.applyOffer !== false && Number(data.offerPrice) > 0) || (data.applyOffer === false && Number(data.regularPrice) > 0)));
  const _ckPrice = _ckHasCustomPrice ? Math.max(1, data?.applyOffer !== false ? Number(data?.offerPrice) : Number(data?.regularPrice)) : 0;
  const _ckImg0 = data?.productImages?.[0]?.trim() || "";
  const _ckImg1 = data?.productImages?.[1]?.trim() || "";
  const _ckImg2 = data?.productImages?.[2]?.trim() || "";
  const _ckCustomPkgs = Array.isArray(data?.customPackages) ? data!.customPackages.filter((p) => p && typeof p.name === "string" && p.name.trim()).map((p, i) => ({ id: `custom-pkg-${i + 1}`, label: p.name.trim(), price: Math.max(1, Number(p.price) || _ckPrice || 1), regularPrice: p.oldPrice && Number(p.oldPrice) > 0 ? Number(p.oldPrice) : undefined, badge: p.tag?.trim() || undefined })) : [];

  const [recipeId, setRecipeId] = useState<'mango' | 'dates' | 'green'>('mango');

  const activeRecipe = RECIPES.find((r) => r.id === recipeId) ?? RECIPES[0];

  const scrollToOrder = () => {
    document.getElementById('order-form-17')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#fffbeb] text-[#1c1917] font-hind pb-20 md:pb-0">
      {onBack && (
        <div className="max-w-4xl mx-auto px-4 pt-4">
          <button
            type="button"
            onClick={onBack}
            className="text-xs font-semibold text-[#b45309] hover:text-[#1c1917] cursor-pointer py-1"
          >
            ← ফিরে যান
          </button>
        </div>
      )}
      {/* ১. মেইন প্রোডাক্ট ছবি সবার উপরে */}
      <section className="max-w-4xl mx-auto px-4 pt-8 pb-10 text-center">
        <div className="max-w-lg mx-auto mb-6">
          <img
            src={_ckImg0 || JUICER_HERO}
            alt="৬-ব্লেড পোর্টেবল জুসার ব্লেন্ডার"
            className="w-full h-72 sm:h-96 object-cover rounded-2xl shadow-sm"
            referrerPolicy="no-referrer"
          />
        </div>

        <p className="text-xs font-bold uppercase tracking-widest text-[#d97706] mb-2">
          ইউএসবি রিচার্জেবল • ব্যাগে নিয়ে ঘোরার মতো হালকা
        </p>
        <h1 className="text-3xl sm:text-5xl font-bold text-[#1c1917] leading-tight text-balance mb-4">{_ckCustomTitle || (<>
          বিদ্যুৎ ছাড়াই যেকোনো জায়গায় ৩০ সেকেন্ডে তৈরি করুন তাজা জুস ও স্মুদি!
        </>)}</h1>
        <p className="text-base sm:text-lg text-[#57534e] max-w-2xl mx-auto leading-relaxed mb-7">
          ৬টি স্টেইনলেস স্টিল ৩ডি ব্লেড ও শক্তিশালী মোটর থাকায় ফল, খেজুর, বরফ বা বাচ্চার খাবার ব্লেন্ড করতে বড় ব্লেন্ডার বের করার ঝামেলা আর নয়।
        </p>

        <div className="flex flex-nowrap justify-center items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={scrollToOrder}
            className="font-headline bg-[#ea580c] hover:bg-[#c2410c] text-white font-bold px-4 sm:px-7 py-3.5 rounded-none text-xs sm:text-base cursor-pointer transition shadow-sm whitespace-nowrap"
          >
            অর্ডার করুন — ৯৮০৳
          </button>
          <a
            href={_ckTelHref}
            className="border border-[#fde68a] bg-white hover:bg-[#fef3c7] text-[#1c1917] font-bold px-3.5 sm:px-5 py-3.5 rounded-none text-xs sm:text-sm inline-flex items-center gap-1.5 transition whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-[#ea580c] shrink-0" />
            <span className="tabular-nums">01700-000000</span>
          </a>
        </div>
      </section>

      {/* ২. ইন্টারঅ্যাক্টিভ ৩০-সেকেন্ড স্মুদি রেসিপি মিক্সার */}
      <section className="max-w-4xl mx-auto px-4 py-10 border-t border-[#fde68a]">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#1c1917] mb-2 text-balance">
          কী কী বানাতে পারবেন এই মিনি জুসারে?
        </h2>
        <p className="text-sm text-[#78716c] text-center mb-6">
          পছন্দের পানীয়তে ক্লিক করে দেখে নিন
        </p>

        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {RECIPES.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setRecipeId(r.id)}
              className={`px-4 py-2.5 rounded-none text-sm font-bold cursor-pointer transition ${
                r.id === recipeId
                  ? 'bg-[#ea580c] text-white'
                  : 'bg-white border border-[#fde68a] text-[#44403c] hover:bg-[#fef3c7]'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        <div className="bg-white border border-[#fde68a] rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h3 className="text-xl font-bold text-[#1c1917]">{activeRecipe.label}</h3>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#c2410c] bg-[#ffedd5] px-2.5 py-1 rounded tabular-nums">
              <Timer className="w-3.5 h-3.5" />
              {activeRecipe.time}
            </span>
          </div>
          <p className="text-sm font-semibold text-[#78350f] mb-2">
            উপকরণ: {activeRecipe.ingredients}
          </p>
          <p className="text-sm sm:text-base text-[#57534e] leading-relaxed">
            {activeRecipe.result}
          </p>
        </div>
      </section>

      {/* ৩. ৬-ব্লেড ক্লোজআপ স্প্লিট + বোল্ড ফ্রেমড অফার বক্স */}
      <section className="max-w-5xl mx-auto px-4 py-10">
        <div className="grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6">
            <img
              src={_ckImg1 || _ckImg0 || JUICER_DETAIL}
              alt="৬-ব্লেড স্টেইনলেস স্টিল ক্লোজআপ"
              className="w-full rounded-2xl object-cover border border-[#fde68a]"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="md:col-span-6 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1c1917] text-balance">
              কেন সাধারণ ২-ব্লেডের জুসারের চেয়ে এটি দ্বিগুণ শক্তিশালী?
            </h2>
            <ul className="space-y-3 text-sm sm:text-base text-[#44403c]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#ea580c] shrink-0 mt-0.5" />
                <span>৬টি জাপানি স্টেইনলেস স্টিল ব্লেড নিমেষে বরফের টুকরো ও ফল গুঁড়ো করে।</span>
              </li>
              <li className="flex items-start gap-2.5">
                <BatteryCharging className="w-5 h-5 text-[#ea580c] shrink-0 mt-0.5" />
                <span>একবার ফুল চার্জ দিলে ১০–১২ কাপ জুস তৈরি করা যায় সহজেই।</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Sparkles className="w-5 h-5 text-[#ea580c] shrink-0 mt-0.5" />
                <span>ম্যাগনেটিক সেফটি লক—ঢাকনা না লাগানো থাকলে ব্লেড ঘোরে না।</span>
              </li>
            </ul>

            <div className="border-2 border-[#ea580c] rounded-[4px] p-5 bg-white flex flex-nowrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-[#c2410c]">বিশেষ ডিসকাউন্ট মূল্য</p>
                <div className="flex items-baseline gap-2 sm:gap-3">
                  <span className="font-headline text-2xl sm:text-3xl font-bold text-[#1c1917] tabular-nums">৯৮০৳</span>
                  <span className="text-sm sm:text-base text-[#78716c] line-through tabular-nums">
                    ১,৬৫০৳
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={scrollToOrder}
                className="font-headline bg-[#ea580c] hover:bg-[#c2410c] text-white font-bold px-4 sm:px-5 py-3 rounded-none text-xs sm:text-sm cursor-pointer transition shrink-0 whitespace-nowrap"
              >
                এখনই নিন
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ৪. কোথায় ও কীভাবে ব্যবহার করবেন + সহজ পরিষ্কারের গাইড */}
      <section className="max-w-5xl mx-auto px-4 py-10 border-t border-[#fde68a]">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white border border-[#fde68a] rounded-[4px] p-6">
            <h3 className="text-lg font-bold text-[#1c1917] mb-3">
              বাসা ও বাইরে প্রতিদিন কোথায় কাজে লাগবে?
            </h3>
            <ul className="space-y-2 text-sm text-[#44403c]">
              <li>• <strong>সোনামণির খাবার:</strong> বাচ্চাদের জন্য সেদ্ধ সবজি, কলা বা ফলের পিউরি বানাতে</li>
              <li>• <strong>অফিস ও জিম:</strong> দুপুরের বিরতিতে প্রোটিন শেক বা ঠান্ডা ফ্রুট স্মুদি</li>
              <li>• <strong>ভ্রমণ ও হোস্টেল:</strong> বিদ্যুৎ ছাড়াও পাওয়ার ব্যাংক থেকে চার্জ দিয়ে জুস তৈরি</li>
            </ul>
          </div>
          <div className="bg-white border border-[#fde68a] rounded-[4px] p-6">
            <h3 className="text-lg font-bold text-[#1c1917] mb-3">
              বক্সে যা যা থাকছে ও পরিষ্কারের নিয়ম
            </h3>
            <p className="text-sm text-[#44403c] leading-relaxed mb-3">
              সাথে পাচ্ছেন ৩৮০ মিলি ফুড-গ্রেড কাপ, স্ট্রেইনার ছাঁকনি এবং ইউএসবি চার্জিং কেবল।
            </p>
            <p className="text-xs sm:text-sm text-[#78350f] font-medium">
              টিপস: জুস বানানোর পর সামান্য সাবান-পানি ঢেলে ৫ সেকেন্ড সুইচ অন করলেই ব্লেড ও ভেতরটা ঝকঝকে পরিষ্কার হয়ে যায়!
            </p>
          </div>
        </div>
      </section>

      {/* ৪. মিনিমাল কোটেশন রিভিউ */}
      <section className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-6 border-t border-[#fde68a] pt-8">
          <blockquote className="text-sm sm:text-base text-[#44403c] leading-relaxed">
            &ldquo;বাচ্চার জন্য প্রতিদিন কলা আর আপেলের পিউরি বানাতে হয়। বড় ব্লেন্ডার ধোয়ার ঝামেলা কমেছে, এটা পানি দিয়ে ঘুরিয়ে নিলেই পরিষ্কার হয়ে যায়।&rdquo;
            <footer className="mt-2 font-bold text-[#1c1917] text-sm">
              — তাসলিমা নাসরিন, উত্তরা
            </footer>
          </blockquote>
          <blockquote className="text-sm sm:text-base text-[#44403c] leading-relaxed">
            &ldquo;অফিসে বসেই দুপুরের দিকে ঠান্ডা ম্যাঙ্গো বা ড্রাগন শেক বানিয়ে খাচ্ছি। চার্জ ভালো থাকে আর চার্জার হিসেবে ফোনের কেবলই চলে।&rdquo;
            <footer className="mt-2 font-bold text-[#1c1917] text-sm">
              — সাদমান সাকিব, মতিঝিল
            </footer>
          </blockquote>
        </div>
      </section>

      {/* ৫. অর্ডার ফর্ম (OrderFormOne - coral) */}
      <OrderFormOne
        sectionId="order-form-17"
        variant="coral"
        productName={_ckCustomTitle || "৬-ব্লেড পোর্টেবল জুসার ব্লেন্ডার"}
        productPrice={_ckPrice || 980}
        productImage={_ckImg0 || JUICER_HERO}
        headerTitle={data?.checkoutHeading?.trim() || "পোর্টেবল জুসার অর্ডার করতে নিচের তথ্য দিন"}
            onPlaceOrder={onPlaceOrder}
          />

      <LandingStickyBar
        priceText={_ckPrice ? `৳${_ckPrice}` : "৯৮০৳ (৬-ব্লেড)"}
        subText={_ckCustomTitle || "পোর্টেবল জুসার ব্লেন্ডার"}
        bgClass="bg-[#7c2d12]"
        btnClass="bg-[#fde047] text-[#1c1917]"
        onOrderClick={scrollToOrder}
          phone={data?.whatsappNumber}
        />
    </div>
  );
}
