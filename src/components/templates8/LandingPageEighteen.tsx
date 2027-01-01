import { useState } from 'react';
import type { DynamicTemplateProps } from './templateTypes';
import { Check, ChefHat, Phone, ShieldCheck, Utensils } from 'lucide-react';
import OrderFormThree from './OrderFormThree';
import LandingStickyBar from './LandingStickyBar';

const CHOPPER_HERO = '/assets/templates8/images/chopper_slicer_hero_1798814567102.jpg';
const CHOPPER_BLADES = '/assets/templates8/images/chopper_blades_set_1798814565520.jpg';

const BLADE_MODES = [
  {
    id: 'dicing',
    label: 'ডাইসিং কিউব',
    cutSize: 'সমান ৪কোনা টুকরো',
    bestFor: 'পেঁয়াজ, টমেটো, শসা, আলু ও সালাদ ঝটপট কাটার জন্য',
    detail:
      'এক চাপে কয়েক সেকেন্ডে শত শত সমান কিউব তৈরি হয়—বঁটি বা ছুরির মতো চোখ জ্বালা বা আঙুল কাটার ভয় থাকে না।',
  },
  {
    id: 'slicer',
    label: 'স্লাইসার ব্লেড',
    cutSize: 'পাতলা ও মোটা চিপস কাট',
    bestFor: 'আলু চিপস, শসা স্লাইস, গাজর ও কলা কাটার জন্য',
    detail:
      'বাইরের চিপসের মতো সমান পুরুত্বে স্লাইস কাটে—সঙ্গে থাকা সেফটি হ্যান্ড-গার্ড আপনার আঙুল সম্পূর্ণ সুরক্ষিত রাখে।',
  },
  {
    id: 'julienne',
    label: 'জুলিয়েন / ভাজি কাট',
    cutSize: 'চিকন ভাজি ও নুডুলস কাট',
    bestFor: 'আলু ভাজি, গাজর কুচি, মুলা ও বাঁধাকপির জন্য',
    detail:
      'বিয়ে বাড়ির বা হোটেলের মতো চিকন ঝুরি আলু ভাজি বা চাইনিজ সবজি কাটতে মাত্র ১ মিনিট সময় লাগে।',
  },
] as const;

const KITCHEN_BENEFITS = [
  '১৪টি আলাদা কাজ এক বক্সেই — চপিং, স্লাইসিং, গ্রেটিং ও ডিমের কুসুম আলাদা করা',
  '৪২০-গ্রেড মরিচারোধী স্টেইনলেস স্টিল ব্লেড—বছরের পর বছর ধার থাকে',
  'নিচে নন-স্লিপ রাবার গ্রিপ থাকায় কাটার সময় টেবিল থেকে পিছলে যায় না',
  'খাদ্যমানসম্মত BPA-মুক্ত টেকসই এবিএস কনটেইনার—কাটার সাথে সাথে পাত্রে জমা হয়',
  'সাথে থাকা ক্লিনিং ব্রাশ ও পুশার দিয়ে মাত্র ৩০ সেকেন্ডে পরিষ্কার করা যায়',
  'সালাদ ঝরানোর ড্রেইনার ঝুড়ি—সবজি ধুয়ে সরাসরি পানি ঝরানো যায়',
];

function ZigzagDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div className={`w-full overflow-hidden leading-none ${flip ? 'rotate-180' : ''}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 28"
        preserveAspectRatio="none"
        className="w-full h-5 sm:h-6 text-[#15803d]/15 fill-current"
      >
        <path d="M0,28 L30,4 L60,28 L90,4 L120,28 L150,4 L180,28 L210,4 L240,28 L270,4 L300,28 L330,4 L360,28 L390,4 L420,28 L450,4 L480,28 L510,4 L540,28 L570,4 L600,28 L630,4 L660,28 L690,4 L720,28 L750,4 L780,28 L810,4 L840,28 L870,4 L900,28 L930,4 L960,28 L990,4 L1020,28 L1050,4 L1080,28 L1110,4 L1140,28 L1170,4 L1200,28 L1200,28 L0,28 Z" />
      </svg>
    </div>
  );
}

export default function LandingPageEighteen({ onBack, data, onPlaceOrder }: Partial<DynamicTemplateProps> & { onBack?: () => void }) {
  const _ckPhone = (data?.whatsappNumber || "").trim() || "01804983626";
  const _ckTelHref = `tel:${_ckPhone.replace(/[^\d+]/g, "") || "01804983626"}`;
  const _ckCustomTitle = (data?.productTitle || "").trim() && (data?.productTitle || "").trim() !== "আপনার পণ্য" ? (data?.productTitle || "").trim() : "";
  const _ckHasCustomPrice = Boolean(data && ((data.applyOffer !== false && Number(data.offerPrice) > 0) || (data.applyOffer === false && Number(data.regularPrice) > 0)));
  const _ckPrice = _ckHasCustomPrice ? Math.max(1, data?.applyOffer !== false ? Number(data?.offerPrice) : Number(data?.regularPrice)) : 0;
  const _ckImg0 = data?.productImages?.[0]?.trim() || "";
  const _ckImg1 = data?.productImages?.[1]?.trim() || "";
  const _ckImg2 = data?.productImages?.[2]?.trim() || "";
  const _ckCustomPkgs = Array.isArray(data?.customPackages) ? data!.customPackages.filter((p) => p && typeof p.name === "string" && p.name.trim()).map((p, i) => ({ id: `custom-pkg-${i + 1}`, label: p.name.trim(), price: Math.max(1, Number(p.price) || _ckPrice || 1), regularPrice: p.oldPrice && Number(p.oldPrice) > 0 ? Number(p.oldPrice) : undefined, badge: p.tag?.trim() || undefined })) : [];

  const [bladeId, setBladeId] = useState<'dicing' | 'slicer' | 'julienne'>('dicing');

  const activeBlade = BLADE_MODES.find((b) => b.id === bladeId) ?? BLADE_MODES[0];

  const scrollToOrder = () => {
    document.getElementById('order-form-18')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0f172a] font-hind pb-20 md:pb-0">
      {onBack && (
        <div className="max-w-5xl mx-auto px-4 pt-4">
          <button
            type="button"
            onClick={onBack}
            className="text-xs font-semibold text-[#15803d] hover:text-[#0f172a] cursor-pointer py-1"
          >
            ← ফিরে যান
          </button>
        </div>
      )}
      {/* ১. মেইন প্রোডাক্ট ছবি সবার উপরে — ক্লিন ডেলাইট হোয়াইট */}
      <section className="max-w-5xl mx-auto px-4 pt-8 pb-10">
        <div className="max-w-2xl mx-auto mb-6">
          <img
            src={_ckImg0 || CHOPPER_HERO}
            alt="১৪-ইন-১ মাল্টিফাংশনাল ভেজিটেবল চপার সেট"
            className="w-full h-72 sm:h-[420px] object-cover rounded-2xl border border-[#e2e8f0] shadow-sm"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="text-center max-w-3xl mx-auto">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#15803d] mb-2">
            <ChefHat className="w-4 h-4" />
            <span>স্মার্ট কিচেন হেল্পার • ১৪-ইন-১ সেট</span>
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#0f172a] leading-tight text-balance mb-4">{_ckCustomTitle || (<>
            আধা ঘণ্টার পেঁয়াজ-সবজি কাটার কাজ শেষ হবে মাত্র ২ মিনিটে!
          </>)}</h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed mb-6">
            ভাজি, সালাদ, পেঁয়াজ কুচি বা চিপস—আঙুল কাটার ভয় ও চোখের পানি ছাড়াই সবজি কাটুন হোটেলের শেফের মতো নিখুঁতভাবে।
          </p>

          <div className="flex flex-nowrap justify-center items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={scrollToOrder}
              className="font-headline bg-[#15803d] hover:bg-[#166534] text-white font-bold px-4 sm:px-7 py-3.5 rounded-none text-xs sm:text-base cursor-pointer transition shadow-sm whitespace-nowrap"
            >
              অর্ডার করুন — ৭৯০৳
            </button>
            <a
              href={_ckTelHref}
              className="border border-[#cbd5e1] bg-white hover:bg-[#f1f5f9] text-[#0f172a] font-bold px-3.5 sm:px-5 py-3.5 rounded-none text-xs sm:text-sm inline-flex items-center gap-1.5 transition whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#15803d] shrink-0" />
              <span className="tabular-nums">01700-000000</span>
            </a>
          </div>
        </div>
      </section>

      <ZigzagDivider />

      {/* ২. ইন্টারঅ্যাক্টিভ ৩-ব্লেড এক্সপ্লোরার + সব ব্লেড সেটের ছবি */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <img
              src={_ckImg1 || _ckImg0 || CHOPPER_BLADES}
              alt="১৪-ইন-১ চপারের সব ব্লেড ও অংশ"
              className="w-full rounded-2xl border border-[#e2e8f0] shadow-sm object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="lg:col-span-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0f172a] mb-2 text-balance">
              কোন ব্লেডে কী কাটবেন? যাচাই করুন
            </h2>
            <p className="text-sm text-[#64748b] mb-5">
              বাটনে ক্লিক করে ব্লেডের কার্যকারিতা দেখুন
            </p>

            <div className="flex flex-wrap gap-2 mb-5">
              {BLADE_MODES.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBladeId(b.id)}
                  className={`px-4 py-2.5 rounded-none text-sm font-bold cursor-pointer transition ${
                    b.id === bladeId
                      ? 'bg-[#15803d] text-white'
                      : 'bg-white border border-[#cbd5e1] text-[#334155] hover:bg-[#ecfdf5]'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>

            <div className="bg-white border border-[#cbd5e1] rounded-2xl p-6">
              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="text-xl font-bold text-[#0f172a]">{activeBlade.label}</h3>
                <span className="text-xs font-bold text-[#15803d] bg-[#dcfce7] px-2.5 py-1 rounded">
                  {activeBlade.cutSize}
                </span>
              </div>
              <p className="text-sm font-semibold text-[#15803d] mb-2">{activeBlade.bestFor}</p>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                {activeBlade.detail}
              </p>
            </div>
          </div>
        </div>
      </section>

      <ZigzagDivider flip />

      {/* ৩. ক্লিন এমারেল্ড কিচেন বেনিফিট চেকলিস্ট + সরাসরি কল ব্যানার */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#0f172a] mb-8 text-balance">
          প্রতিটি গৃহিণী ও ব্যাচেলর রান্নাঘরের নিত্যসঙ্গী
        </h2>

        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4 mb-10">
          {KITCHEN_BENEFITS.map((item) => (
            <div key={item} className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-[#15803d] text-white flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-3.5 h-3.5" />
              </span>
              <span className="text-sm sm:text-base text-[#1e293b]">{item}</span>
            </div>
          ))}
        </div>

        <div className="border border-[#bbf7d0] bg-[#f0fdf4] rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-[#15803d] shrink-0" />
            <div>
              <p className="font-bold text-[#0f172a]">ডেলিভারিম্যানের সামনে চেক করে নিন</p>
              <p className="text-sm text-[#475569]">
                সব ব্লেড ও সেফটি হ্যান্ডগার্ড অক্ষত দেখে মূল্য পরিশোধের সুবিধা
              </p>
            </div>
          </div>
          <a
            href={_ckTelHref}
            className="inline-flex items-center gap-2 bg-[#15803d] hover:bg-[#166534] text-white font-bold px-5 py-3 rounded-none text-sm shrink-0 transition whitespace-nowrap"
          >
            <Utensils className="w-4 h-4" />
            <span className="tabular-nums">কল করুন: 01700-000000</span>
          </a>
        </div>
      </section>

      {/* ৪. ১৪-পিস বক্স ইনভেন্টরি + ব্যবহারকারীদের মতামত */}
      <section className="max-w-5xl mx-auto px-4 py-10 border-t border-[#e2e8f0]">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white border border-[#cbd5e1] rounded-[4px] p-6">
            <h3 className="text-lg font-bold text-[#0f172a] mb-3">
              বক্সের ভেতরে যে ১৪টি উপকরণ থাকছে
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-[#334155]">
              <li>• ২টি ডাইসার ব্লেড (বড় ও ছোট কিউব)</li>
              <li>• ৩টি স্লাইসার ও ওয়েভি চিপস ব্লেড</li>
              <li>• ২টি চিকন ও মোটা জুলিয়েন ব্লেড</li>
              <li>• ১টি রসুন-আদা ম্যাশার ও গ্রেটার</li>
              <li>• ১টি সেফটি হ্যান্ড গার্ড</li>
              <li>• ১টি ড্রেইনার ঝুড়ি ও ডিম আলাদা করার ছাঁকনি</li>
              <li>• ১টি পিলার + ক্লিনিং ব্রাশ ও মূল কনটেইনার</li>
            </ul>
          </div>

          <div className="bg-white border border-[#cbd5e1] rounded-[4px] p-6 space-y-4">
            <h3 className="text-lg font-bold text-[#0f172a]">গৃহিণীদের সরাসরি অভিজ্ঞতা</h3>
            <p className="text-sm text-[#475569] italic leading-relaxed">
              “মেহমান আসলে ২০ জন মানুষের সালাদ আর পেঁয়াজ কাটতে আগে হাত ব্যথা হতো, এখন ৫ মিনিটেই শেষ!” — <strong className="not-italic text-[#0f172a]">রোকসানা পারভীন, বনশ্রী</strong>
            </p>
            <p className="text-sm text-[#475569] italic leading-relaxed border-t border-[#e2e8f0] pt-3">
              “সব ব্লেড আলাদা বক্সে গুছিয়ে রাখা যায়, ধার অনেক ভালো।” — <strong className="not-italic text-[#0f172a]">মাহবুব আলম, কুমিল্লা</strong>
            </p>
          </div>
        </div>
      </section>

      {/* ৫. অর্ডার ফর্ম (OrderFormThree - freshGreen) */}
      <OrderFormThree
        sectionId="order-form-18"
        variant="freshGreen"
        productName={_ckCustomTitle || "১৪-ইন-১ মাল্টিফাংশনাল ভেজিটেবল চপার সেট"}
        productPrice={_ckPrice || 790}
        productImage={_ckImg0 || CHOPPER_HERO}
        headerTitle={data?.checkoutHeading?.trim() || "ভেজিটেবল চপার অর্ডার করতে নিচের ফর্মটি পূরণ করুন"}
            insideDhakaCharge={data?.insideDhakaCharge}
            outsideDhakaCharge={data?.outsideDhakaCharge}
            paymentPhone={data?.whatsappNumber}
            onPlaceOrder={onPlaceOrder}
          />

      <LandingStickyBar
        priceText={_ckPrice ? `৳${_ckPrice}` : "৭৯০৳ (১৪-ইন-১)"}
        subText={_ckCustomTitle || "মাল্টিফাংশনাল ভেজিটেবল চপার"}
        bgClass="bg-[#14532d]"
        btnClass="bg-[#fde047] text-[#0f172a]"
        onOrderClick={scrollToOrder}
          phone={data?.whatsappNumber}
        />
    </div>
  );
}
