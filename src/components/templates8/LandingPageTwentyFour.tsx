import { useState } from 'react';
import type { DynamicTemplateProps } from './templateTypes';
import { Backpack, Check, Droplets, Laptop, Lock, Phone, Usb } from 'lucide-react';
import OrderFormThree from './OrderFormThree';
import LandingStickyBar from './LandingStickyBar';

const BAG_HERO = '/assets/templates8/images/backpack_hero_travel_1798817137137.jpg';
const BAG_INTERIOR = '/assets/templates8/images/backpack_interior_comp_1798817138910.jpg';

const COLOR_CHOICES = [
  { id: 'charcoal', label: 'চারকোল ব্ল্যাক', swatch: 'bg-[#1e293b]' },
  { id: 'navy', label: 'ডিপ নেভি', swatch: 'bg-[#1e3a8a]' },
  { id: 'slate', label: 'স্লেট গ্রে', swatch: 'bg-[#64748b]' },
] as const;

const SPEC_METRICS = [
  { icon: Laptop, value: '১৬ ইঞ্চি', label: 'প্যাডেড ল্যাপটপ স্লট' },
  { icon: Backpack, value: '২৮ লিটার', label: 'প্রশস্ত মূল চেম্বার' },
  { icon: Usb, value: 'বিল্ট-ইন USB', label: 'হাঁটতে হাঁটতেই চার্জ' },
  { icon: Droplets, value: 'ওয়াটারপ্রুফ', label: 'বৃষ্টির পানি ঢোকে না' },
];

export default function LandingPageTwentyFour({ onBack, data, onPlaceOrder }: Partial<DynamicTemplateProps> & { onBack?: () => void }) {
  const _ckPhone = (data?.whatsappNumber || "").trim() || "01804983626";
  const _ckTelHref = `tel:${_ckPhone.replace(/[^\d+]/g, "") || "01804983626"}`;
  const _ckCustomTitle = (data?.productTitle || "").trim() && (data?.productTitle || "").trim() !== "আপনার পণ্য" ? (data?.productTitle || "").trim() : "";
  const _ckHasCustomPrice = Boolean(data && ((data.applyOffer !== false && Number(data.offerPrice) > 0) || (data.applyOffer === false && Number(data.regularPrice) > 0)));
  const _ckPrice = _ckHasCustomPrice ? Math.max(1, data?.applyOffer !== false ? Number(data?.offerPrice) : Number(data?.regularPrice)) : 0;
  const _ckImg0 = data?.productImages?.[0]?.trim() || "";
  const _ckImg1 = data?.productImages?.[1]?.trim() || "";
  const _ckImg2 = data?.productImages?.[2]?.trim() || "";
  const _ckCustomPkgs = Array.isArray(data?.customPackages) ? data!.customPackages.filter((p) => p && typeof p.name === "string" && p.name.trim()).map((p, i) => ({ id: `custom-pkg-${i + 1}`, label: p.name.trim(), price: Math.max(1, Number(p.price) || _ckPrice || 1), regularPrice: p.oldPrice && Number(p.oldPrice) > 0 ? Number(p.oldPrice) : undefined, badge: p.tag?.trim() || undefined })) : [];

  const [bagColor, setBagColor] = useState<'charcoal' | 'navy' | 'slate'>('charcoal');
  const [viewMode, setViewMode] = useState<'outside' | 'inside'>('outside');

  const selectedColorLabel = COLOR_CHOICES.find((c) => c.id === bagColor)?.label ?? 'চারকোল ব্ল্যাক';

  const scrollToOrder = () => {
    document.getElementById('order-form-24')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#e9eef2] text-[#0f172a] font-hind pb-20 md:pb-0">
      {onBack && (
        <div className="max-w-5xl mx-auto px-4 pt-4">
          <button
            type="button"
            onClick={onBack}
            className="text-xs font-semibold text-[#0f766e] hover:text-[#0f172a] cursor-pointer py-1"
          >
            ← ফিরে যান
          </button>
        </div>
      )}
      {/* ১. স্লেট ফগ ডেলাইট — ছবি সবার আগে + কালার সুইচার */}
      <section className="max-w-5xl mx-auto px-4 pt-8 pb-10 text-center">
        <div className="max-w-2xl mx-auto mb-5">
          <img
            src={viewMode === 'outside' ? BAG_HERO : BAG_INTERIOR}
            alt="ওয়াটারপ্রুফ অ্যান্টি-থেফট ইউএসবি ব্যাকপ্যাক"
            className="w-full h-72 sm:h-[420px] object-cover rounded-2xl border border-[#cbd5e1] shadow-sm"
            referrerPolicy="no-referrer"
          />

          {/* কালার বাটন ও ইনসাইড/আউটসাইড সুইচ */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
            <div className="inline-flex items-center gap-1.5 bg-white border border-[#cbd5e1] rounded-[4px] px-2.5 py-1.5">
              <span className="text-xs font-bold text-[#475569]">রঙ:</span>
              {COLOR_CHOICES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setBagColor(c.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-none text-xs font-semibold cursor-pointer transition ${
                    c.id === bagColor
                      ? 'bg-[#0f172a] text-white'
                      : 'text-[#334155] hover:bg-[#f1f5f9]'
                  }`}
                >
                  <span className={`w-2.5 h-2.5 rounded-full ${c.swatch}`} />
                  <span>{c.label}</span>
                </button>
              ))}
            </div>

            <div className="inline-flex bg-white border border-[#cbd5e1] rounded-[4px] p-1 gap-1">
              <button
                type="button"
                onClick={() => setViewMode('outside')}
                className={`px-3 py-1.5 rounded-none text-xs font-bold cursor-pointer transition ${
                  viewMode === 'outside' ? 'bg-[#0f766e] text-white' : 'text-[#475569]'
                }`}
              >
                বাইরের লুক ও USB
              </button>
              <button
                type="button"
                onClick={() => setViewMode('inside')}
                className={`px-3 py-1.5 rounded-none text-xs font-bold cursor-pointer transition ${
                  viewMode === 'inside' ? 'bg-[#0f766e] text-white' : 'text-[#475569]'
                }`}
              >
                ভেতরের ল্যাপটপ কম্পার্টমেন্ট
              </button>
            </div>
          </div>
        </div>

        <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#0f766e] mb-2">
          <Lock className="w-4 h-4" />
          <span>অফিস, ভার্সিটি ও ভ্রমণের আধুনিক সঙ্গী</span>
        </p>
        <h1 className="text-3xl sm:text-5xl font-bold text-[#0f172a] leading-tight text-balance mb-4">{_ckCustomTitle || (<>
          বৃষ্টি ও পকেটমার থেকে ল্যাপটপ-ডকুমেন্ট সুরক্ষিত রাখুন একই ব্যাগে!
        </>)}</h1>
        <p className="text-base sm:text-lg text-[#475569] max-w-2xl mx-auto leading-relaxed mb-7">
          গোপন পেছনের জিপার, বিল্ট-ইন এক্সটার্নাল USB চার্জিং পোর্ট এবং ওয়াটারপ্রুফ অক্সফোর্ড ফ্যাব্রিকে তৈরি—অফিস ও ভ্রমণে একদম পারফেক্ট।
        </p>

        <div className="flex flex-nowrap justify-center items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={scrollToOrder}
            className="font-headline bg-[#0f766e] hover:bg-[#115e59] text-white font-bold px-4 sm:px-7 py-3.5 rounded-none text-xs sm:text-base cursor-pointer transition whitespace-nowrap"
          >
            অর্ডার করুন — ১,৪৯০৳
          </button>
          <a
            href={_ckTelHref}
            className="border border-[#cbd5e1] bg-white hover:bg-[#f8fafc] text-[#0f172a] font-bold px-3.5 sm:px-5 py-3.5 rounded-none text-xs sm:text-sm inline-flex items-center gap-1.5 transition whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-[#0f766e] shrink-0" />
            <span className="tabular-nums">01700-000000</span>
          </a>
        </div>
      </section>

      {/* ২. ৪-মেট্রিক ট্যাবুলার স্পেক বার */}
      <section className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 bg-white border border-[#cbd5e1] rounded-2xl p-5">
          {SPEC_METRICS.map((m) => {
            const Icon = m.icon;
            return (
              <div key={m.label} className="text-center p-2">
                <Icon className="w-6 h-6 text-[#0f766e] mx-auto mb-2" />
                <p className="text-lg font-bold text-[#0f172a] tabular-nums">{m.value}</p>
                <p className="text-xs text-[#64748b]">{m.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ৩. সাধারণ ব্যাকপ্যাক বনাম অ্যান্টি-থেফট প্রো */}
      <section className="max-w-5xl mx-auto px-4 py-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#0f172a] mb-8">
          সাধারণ ব্যাগের চেয়ে কোথায় এগিয়ে?
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="border border-[#cbd5e1] rounded-2xl p-6 bg-white/55">
            <h3 className="text-lg font-bold text-[#64748b] mb-4">সাধারণ বাজারের ব্যাকপ্যাক</h3>
            <ul className="space-y-2.5 text-sm text-[#475569]">
              <li>• হালকা বৃষ্টিতেই পানি ঢুকে কাগজ ও ল্যাপটপ ভিজে যায়</li>
              <li>• সামনের চেইন সহজেই ভিড়ের মধ্যে কেউ খুলে ফেলতে পারে</li>
              <li>• ভারী বই বা ল্যাপটপ নিলে কাঁধে ব্যথা হয়ে যায়</li>
              <li>• ফোন চার্জ দিতে পাওয়ার ব্যাংক হাতে ধরে হাঁটতে হয়</li>
            </ul>
          </div>

          <div className="border-2 border-[#0f766e] rounded-2xl p-6 bg-white">
            <h3 className="text-lg font-bold text-[#0f766e] mb-4">
              আমাদের অ্যান্টি-থেফট USB প্রো
            </h3>
            <ul className="space-y-2.5 text-sm text-[#0f172a] font-medium">
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#0f766e] shrink-0 mt-0.5" />
                <span>পানি-প্রতিরোধী হাই-ডেনসিটি অক্সফোর্ড ফ্যাব্রিক ও সিল্ড জিপার</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#0f766e] shrink-0 mt-0.5" />
                <span>পিঠের দিকে লুকানো অ্যান্টি-থেফট পকেটে মানিব্যাগ ও পাসপোর্ট নিরাপদ</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#0f766e] shrink-0 mt-0.5" />
                <span>ব্রিদেবল এয়ার-মেশ প্যাডেড স্ট্র্যাপ ও ট্রলি লাগেজ বেল্ট</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#0f766e] shrink-0 mt-0.5" />
                <span>ব্যাগের বাইরে USB পোর্ট—ভেতরে পাওয়ার ব্যাংক রেখেই চার্জ</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ৪. একসাথে কী কী গুছিয়ে নিতে পারবেন + ক্রেতা মতামত */}
      <section className="max-w-5xl mx-auto px-4 py-10 border-t border-[#cbd5e1]">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white border border-[#cbd5e1] rounded-[4px] p-6">
            <h3 className="text-lg font-bold text-[#0f172a] mb-3">
              ব্যাগে অনায়াসে যেগুলো জায়গা করে নেবে
            </h3>
            <ul className="space-y-2 text-sm text-[#334155]">
              <li>• ১৬ ইঞ্চি ল্যাপটপ, ট্যাবলেট ও চার্জার অ্যাডাপ্টার আলাদা প্যাডেড স্লটে</li>
              <li>• অফিস ফাইল বা ভার্সিটির মোটা ৩–৪টি বই, পাওয়ার ব্যাংক ও ছাতা</li>
              <li>• ৩ দিনের ছোট ট্যুরের জন্য ৩–৪ সেট কাপড় ও পানির বোতল সাইড পকেটে</li>
            </ul>
          </div>

          <div className="bg-white border border-[#cbd5e1] rounded-[4px] p-6 space-y-3 text-sm text-[#475569]">
            <h3 className="text-lg font-bold text-[#0f172a]">নিয়মিত ব্যবহারকারীদের অভিজ্ঞতা</h3>
            <p className="italic">
              “মেট্রোরেলে যাতায়াতে পকেটমারের ভয় থাকে না আর হালকা বৃষ্টিতে ল্যাপটপ একদম শুকনো থাকে।” — <strong className="not-italic text-[#0f172a]">আশরাফুল ইসলাম, আগারগাঁও</strong>
            </p>
            <p className="italic border-t border-[#e2e8f0] pt-3">
              “চেইন আর কাঁধের ফোমগুলো অনেক মজবুত, ২–৩ দিনের অফিশিয়াল ট্যুরে এক ব্যাগেই হয়ে যায়।” — <strong className="not-italic text-[#0f172a]">ফারহান সাদিক, চট্টগ্রাম</strong>
            </p>
          </div>
        </div>
      </section>

      {/* ৫. অর্ডার ফর্ম (OrderFormThree - royalTeal) */}
      <OrderFormThree
        sectionId="order-form-24"
        variant="royalTeal"
        productName={_ckCustomTitle ? `${_ckCustomTitle}` : `ওয়াটারপ্রুফ অ্যান্টি-থেফট ইউএসবি ব্যাকপ্যাক (${selectedColorLabel})`}
        productPrice={_ckPrice || 1490}
        productImage={_ckImg0 || BAG_HERO}
        headerTitle={data?.checkoutHeading?.trim() || `${selectedColorLabel} ব্যাকপ্যাক অর্ডার করতে ফর্ম পূরণ করুন`}
        packages={_ckCustomPkgs.length > 0 ? _ckCustomPkgs : [
          { id: '1-bag', label: '১টি অ্যান্টি-থেফট ব্যাকপ্যাক', price: 1490, regularPrice: 2200 },
          {
            id: 'travel-combo',
            label: 'ব্যাকপ্যাক + আলাদা ওয়াটারপ্রুফ রেইন কভার কম্বো',
            price: 1690,
            regularPrice: 2650,
            badge: 'ট্র্যাভেল কম্বো',
          },
        ]}
            insideDhakaCharge={data?.insideDhakaCharge}
            outsideDhakaCharge={data?.outsideDhakaCharge}
            paymentPhone={data?.whatsappNumber}
            onPlaceOrder={onPlaceOrder}
          />

      <LandingStickyBar
        priceText={_ckPrice ? `৳${_ckPrice}` : "১,৪৯০৳"}
        subText={`${selectedColorLabel} অ্যান্টি-থেফট ব্যাকপ্যাক`}
        bgClass="bg-[#0f172a]"
        btnClass="bg-[#2dd4bf] text-[#0f172a]"
        onOrderClick={scrollToOrder}
          phone={data?.whatsappNumber}
        />
    </div>
  );
}
