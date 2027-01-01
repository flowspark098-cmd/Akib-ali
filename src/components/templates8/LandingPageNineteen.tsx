import { useState } from 'react';
import type { DynamicTemplateProps } from './templateTypes';
import { BedDouble, CheckCircle2, MoonStar, Phone, ShieldCheck } from 'lucide-react';
import OrderFormThree from './OrderFormThree';
import LandingStickyBar from './LandingStickyBar';

const PILLOW_HERO = '/assets/templates8/images/orthopedic_pillow_hero_1798814565104.jpg';
const PILLOW_DETAIL = '/assets/templates8/images/orthopedic_pillow_detail_1798814566426.jpg';

const POSTURE_MODES = [
  {
    id: 'back',
    label: 'চিৎ হয়ে ঘুমানো',
    curve: '১৫° সার্ভাইক্যাল কনট্যুর',
    detail:
      'বালিশের মাঝের অংশে মাথা স্থির থাকে এবং সামনের উঁচু বর্ডার ঘাড়ের প্রাকৃতিক বাঁককে নিখুঁত সাপোর্ট দেয়—ফলে সকালে ঘাড় শক্ত হয়ে থাকা বন্ধ হয়।',
  },
  {
    id: 'side',
    label: 'কাত হয়ে ঘুমানো',
    curve: 'উইং শোল্ডার রিলিফ',
    detail:
      'দুই পাশের বাটারফ্লাই পাখাগুলো কাঁধের ওপর চাপ না দিয়ে মেরুদণ্ডকে সোজা লাইনে রাখে, যা কাঁধ ঝিনঝিন করা বা হাত অবশ হওয়া কমায়।',
  },
  {
    id: 'arm',
    label: 'আর্ম-রেস্ট পজিশন',
    curve: 'দুই পাশে আর্ম স্লট',
    detail:
      'ঘুমের মধ্যে বালিশের নিচে হাত রাখার অভ্যাস থাকলে পাশের খাঁজগুলোতে হাত আরামদায়কভাবে রাখতে পারবেন—রক্ত চলাচলে বাধা পড়ে না।',
  },
] as const;

export default function LandingPageNineteen({ onBack, data, onPlaceOrder }: Partial<DynamicTemplateProps> & { onBack?: () => void }) {
  const _ckPhone = (data?.whatsappNumber || "").trim() || "01804983626";
  const _ckTelHref = `tel:${_ckPhone.replace(/[^\d+]/g, "") || "01804983626"}`;
  const _ckCustomTitle = (data?.productTitle || "").trim() && (data?.productTitle || "").trim() !== "আপনার পণ্য" ? (data?.productTitle || "").trim() : "";
  const _ckHasCustomPrice = Boolean(data && ((data.applyOffer !== false && Number(data.offerPrice) > 0) || (data.applyOffer === false && Number(data.regularPrice) > 0)));
  const _ckPrice = _ckHasCustomPrice ? Math.max(1, data?.applyOffer !== false ? Number(data?.offerPrice) : Number(data?.regularPrice)) : 0;
  const _ckImg0 = data?.productImages?.[0]?.trim() || "";
  const _ckImg1 = data?.productImages?.[1]?.trim() || "";
  const _ckImg2 = data?.productImages?.[2]?.trim() || "";
  const _ckCustomPkgs = Array.isArray(data?.customPackages) ? data!.customPackages.filter((p) => p && typeof p.name === "string" && p.name.trim()).map((p, i) => ({ id: `custom-pkg-${i + 1}`, label: p.name.trim(), price: Math.max(1, Number(p.price) || _ckPrice || 1), regularPrice: p.oldPrice && Number(p.oldPrice) > 0 ? Number(p.oldPrice) : undefined, badge: p.tag?.trim() || undefined })) : [];

  const [postureId, setPostureId] = useState<'back' | 'side' | 'arm'>('back');

  const activePosture = POSTURE_MODES.find((p) => p.id === postureId) ?? POSTURE_MODES[0];

  const scrollToOrder = () => {
    document.getElementById('order-form-19')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0f293a] text-white font-hind pb-20 md:pb-0">
      {onBack && (
        <div className="max-w-5xl mx-auto px-4 pt-4">
          <button
            type="button"
            onClick={onBack}
            className="text-xs font-semibold text-[#7dd3fc] hover:text-white cursor-pointer py-1"
          >
            ← ফিরে যান
          </button>
        </div>
      )}
      {/* ১. অ্যাসিমেট্রিক ২-কলাম শান্ত স্লিপ হিরো */}
      <section className="max-w-5xl mx-auto px-4 pt-10 pb-12">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#7dd3fc] mb-3">
              <MoonStar className="w-4 h-4" />
              <span>অর্থোপেডিক সার্ভাইক্যাল কেয়ার</span>
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-balance mb-4">{_ckCustomTitle || (<>
              সকালে ঘুম থেকে উঠে ঘাড় ও কাঁধ ব্যথা? বালিশ বদলান, ঘুমের মান নয়
            </>)}</h1>
            <p className="text-base text-[#cbd5e1] leading-relaxed mb-6">
              বাটারফ্লাই আকৃতির হাই-ডেনসিটি মেমোরি ফোম আপনার মাথা ও ঘাড়ের গঠন অনুযায়ী খাপ খাইয়ে নিয়ে স্পাইন সোজা রাখে ও নাক ডাকা কমাতে সাহায্য করে।
            </p>

            <ul className="space-y-2.5 text-sm text-[#e0f2fe] mb-7">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#38bdf8] shrink-0" />
                <span>৫-সেকেন্ড স্লো-রিবাউন্ড মেমোরি ফোম—চ্যাপ্টা হয় না</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#38bdf8] shrink-0" />
                <span>ব্রিদেবল জিপার কভার—খুলে সহজেই ধোয়া যায়</span>
              </li>
            </ul>

            <div className="flex flex-nowrap items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={scrollToOrder}
                className="font-headline bg-[#38bdf8] hover:bg-[#7dd3fc] text-[#082f49] font-bold px-4 sm:px-7 py-3.5 rounded-none text-xs sm:text-base cursor-pointer transition whitespace-nowrap"
              >
                অর্ডার করুন — ১,২৯০৳
              </button>
              <a
                href={_ckTelHref}
                className="border border-white/25 hover:bg-white/10 text-white font-semibold px-3.5 sm:px-5 py-3.5 rounded-none text-xs sm:text-sm inline-flex items-center gap-1.5 transition whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#7dd3fc] shrink-0" />
                <span className="tabular-nums">01700-000000</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <img
              src={_ckImg0 || PILLOW_HERO}
              alt="বাটারফ্লাই অর্থোপেডিক মেমোরি ফোম বালিশ"
              className="w-full rounded-2xl border border-white/15 shadow-lg object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* ২. ইন্টারঅ্যাক্টিভ ৩-পশ্চার নেক অ্যাঙ্গেল এক্সপ্লোরার */}
      <section className="max-w-4xl mx-auto px-4 py-12 border-t border-white/10">
        <div className="text-center mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-balance mb-2">
            আপনার ঘুমানোর ধরন অনুযায়ী কীভাবে কাজ করে?
          </h2>
          <p className="text-sm text-[#94a3b8]">যেকোনো পজিশনে ক্লিক করে দেখুন</p>
        </div>

        <div className="flex flex-wrap justify-center gap-2.5 mb-6">
          {POSTURE_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setPostureId(m.id)}
              className={`px-4 py-2.5 rounded-none text-sm font-bold cursor-pointer transition ${
                m.id === postureId
                  ? 'bg-[#38bdf8] text-[#082f49]'
                  : 'bg-white/10 text-[#e0f2fe] hover:bg-white/15'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="bg-white/6 border border-white/15 rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <BedDouble className="w-5 h-5 text-[#38bdf8]" />
              <span>{activePosture.label}</span>
            </h3>
            <span className="text-xs font-semibold text-[#7dd3fc] border border-[#38bdf8]/40 px-2.5 py-1 rounded">
              {activePosture.curve}
            </span>
          </div>
          <p className="text-sm sm:text-base text-[#cbd5e1] leading-relaxed">
            {activePosture.detail}
          </p>
        </div>
      </section>

      {/* ৩. ৫-সেকেন্ড রিবাউন্ড ফোম ডিটেইল স্প্লিট */}
      <section className="max-w-5xl mx-auto px-4 py-10">
        <div className="grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5">
            <img
              src={_ckImg1 || _ckImg0 || PILLOW_DETAIL}
              alt="বাটারফ্লাই মেমোরি ফোম রিবাউন্ড টেক্সচার"
              className="w-full rounded-2xl border border-white/15 object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="md:col-span-7 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-balance">
              সাধারণ তুলার বালিশ বনাম বাটারফ্লাই মেমোরি ফোম
            </h2>
            <p className="text-sm sm:text-base text-[#cbd5e1] leading-relaxed">
              সাধারণ শিমুল বা ফাইবার বালিশ কয়েক রাত ব্যবহারেই নিচু হয়ে যায় এবং ঘাড়ের নিচে শূন্যস্থান তৈরি করে। আমাদের জার্মান-গ্রেড মেমোরি ফোম শরীরের ওজন সমানভাবে ছড়িয়ে দিয়ে সারারাত একদম স্থির সাপোর্ট দেয়।
            </p>
            <div className="border border-[#38bdf8]/30 bg-[#082f49]/50 rounded-[4px] p-5 flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-[#38bdf8] shrink-0 mt-0.5" />
              <p className="text-sm text-[#e0f2fe] leading-relaxed">
                অফিস কর্মী, কম্পিউটার ব্যবহারকারী, বয়স্ক বাবা-মা এবং যারা দীর্ঘদিন সার্ভাইক্যাল বা স্পন্ডিলাইটিস ব্যথায় ভুগছেন—সবার জন্য উপযোগী।
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ৪. কাদের জন্য সবচেয়ে বেশি প্রয়োজন + ঘুমের অভিজ্ঞতা */}
      <section className="max-w-5xl mx-auto px-4 py-10 border-t border-white/10">
        <h2 className="text-2xl font-bold text-center mb-6">
          যাদের প্রতিদিনের ঘুমে এই বালিশটি জরুরি
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { t: 'ঘাড় ও স্পাইন ব্যথা', d: 'সার্ভাইক্যাল সাপোর্ট ঘাড়ের স্নায়ুর ওপর চাপ কমায়' },
            { t: 'কম্পিউটার ও অফিস কাজ', d: 'সারাদিন স্ক্রিনে ঝুঁকে থাকার ক্লান্তি রাতে দূর করে' },
            { t: 'হালকা নাক ডাকা কমানো', d: 'সঠিক অ্যাঙ্গেল শ্বাসনালী খোলা রাখতে সহায়তা করে' },
            { t: 'গভীর আরামদায়ক ঘুম', d: 'এপাশ-ওপাশ কম ফেরায় টানা গভীর ঘুম আসে' },
          ].map((item) => (
            <div key={item.t} className="bg-white/6 border border-white/15 rounded-[4px] p-4">
              <h3 className="font-bold text-[#7dd3fc] text-sm sm:text-base mb-1">{item.t}</h3>
              <p className="text-xs sm:text-sm text-[#cbd5e1]">{item.d}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-5 border-t border-white/10 pt-6 text-sm text-[#e0f2fe]">
          <blockquote className="italic">
            “বাবার ঘাড়ের সমস্যার জন্য নিয়েছিলাম, এখন উনি আগের চেয়ে অনেক শান্তিতে ঘুমান ও সকালে ব্যথা কম অনুভব করেন।” — <strong className="not-italic text-[#7dd3fc]">ডা. নাহিদ হাসান, ঢাকা</strong>
          </blockquote>
          <blockquote className="italic">
            “কভারটা খুলে ধোয়া যায় আর ফোমটা বেশ ভারী ও মজবুত, সহজে দেবে যায় না।” — <strong className="not-italic text-[#7dd3fc]">ফারজানা হক, খুলনা</strong>
          </blockquote>
        </div>
      </section>

      {/* ৫. অর্ডার ফর্ম (OrderFormThree - navy) */}
      <OrderFormThree
        sectionId="order-form-19"
        variant="navy"
        productName={_ckCustomTitle || "বাটারফ্লাই অর্থোপেডিক মেমোরি ফোম বালিশ"}
        productPrice={_ckPrice || 1290}
        productImage={_ckImg0 || PILLOW_HERO}
        headerTitle={data?.checkoutHeading?.trim() || "অর্থোপেডিক বালিশ অর্ডার করতে নিচের ফর্মটি পূরণ করুন"}
            insideDhakaCharge={data?.insideDhakaCharge}
            outsideDhakaCharge={data?.outsideDhakaCharge}
            paymentPhone={data?.whatsappNumber}
            onPlaceOrder={onPlaceOrder}
          />

      <LandingStickyBar
        priceText={_ckPrice ? `৳${_ckPrice}` : "১,২৯০৳"}
        subText={_ckCustomTitle || "বাটারফ্লাই অর্থোপেডিক বালিশ"}
        bgClass="bg-[#082f49]"
        btnClass="bg-[#38bdf8] text-[#082f49]"
        onOrderClick={scrollToOrder}
          phone={data?.whatsappNumber}
        />
    </div>
  );
}
