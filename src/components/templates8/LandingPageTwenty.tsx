import { useState } from 'react';
import type { DynamicTemplateProps } from './templateTypes';
import { Activity, Check, Phone, Ruler } from 'lucide-react';
import OrderFormThree from './OrderFormThree';
import LandingStickyBar from './LandingStickyBar';

const BELT_HERO = '/assets/templates8/images/posture_belt_hero_1798815377163.jpg';
const BELT_DETAIL = '/assets/templates8/images/posture_belt_detail_1798815379074.jpg';

const WAIST_SIZES = [
  { id: 'M', label: 'M', waist: '২৬ – ৩২ ইঞ্চি কোমর', weight: '৪৫ – ৬০ কেজি' },
  { id: 'L', label: 'L', waist: '৩৩ – ৩৭ ইঞ্চি কোমর', weight: '৬১ – ৭৫ কেজি' },
  { id: 'XL', label: 'XL', waist: '৩৮ – ৪২ ইঞ্চি কোমর', weight: '৭৬ – ৯০ কেজি' },
  { id: 'XXL', label: 'XXL', waist: '৪৩ – ৪৮ ইঞ্চি কোমর', weight: '৯১+ কেজি' },
] as const;

const HABIT_STAGES = [
  {
    days: 'দিন ১ – ৭',
    title: 'ঝুঁকে বসার প্রবণতা কমে',
    note: 'প্রথম এক সপ্তাহ প্রতিদিন মাত্র ৩০–৪৫ মিনিট পরুন। আপনার কাঁধ ও মেরুদণ্ড নিজেই সোজা অবস্থানের অনুভূতি মনে রাখতে শুরু করবে।',
  },
  {
    days: 'দিন ৮ – ১৪',
    title: 'পিঠ ও কোমরের ক্লান্তি দূর হয়',
    note: 'কাজের সময় সামনে ঝুঁকে থাকার অভ্যাস কমে আসায় ঘাড় ও কোমরের পেশীতে টান ধরা অনেকটাই কমে যায়।',
  },
  {
    days: 'দিন ১৫ – ২১',
    title: 'প্রাকৃতিকভাবেই সোজা হয়ে দাঁড়ানোর অভ্যাস',
    note: '৩ সপ্তাহ পর বেল্ট খুলে রাখলেও আপনার মাসল মেমোরি শরীরকে সোজা ও আত্মবিশ্বাসী ভঙ্গিতে রাখতে সহায়তা করে।',
  },
];

const SPEC_ROWS = [
  { label: 'ম্যাগনেট সংখ্যা', value: '১২টি বিল্ট-ইন ম্যাগনেটিক থেরাপি স্টোন' },
  { label: 'সাপোর্ট বার', value: '২টি ফ্লেক্সিবল স্পাইন অ্যালাইনমেন্ট সাপোর্ট' },
  { label: 'ফ্যাব্রিক', value: 'হালকা ব্রিদেবল নিওপ্রিন — শার্টের নিচেও পরা যায়' },
  { label: 'ব্যবহারকারী', value: 'নারী ও পুরুষ উভয়ের জন্য এডজাস্টেবল ভেলক্রো স্ট্র্যাপ' },
];

export default function LandingPageTwenty({ onBack, data, onPlaceOrder }: Partial<DynamicTemplateProps> & { onBack?: () => void }) {
  const _ckPhone = (data?.whatsappNumber || "").trim() || "01804983626";
  const _ckTelHref = `tel:${_ckPhone.replace(/[^\d+]/g, "") || "01804983626"}`;
  const _ckCustomTitle = (data?.productTitle || "").trim() && (data?.productTitle || "").trim() !== "আপনার পণ্য" ? (data?.productTitle || "").trim() : "";
  const _ckHasCustomPrice = Boolean(data && ((data.applyOffer !== false && Number(data.offerPrice) > 0) || (data.applyOffer === false && Number(data.regularPrice) > 0)));
  const _ckPrice = _ckHasCustomPrice ? Math.max(1, data?.applyOffer !== false ? Number(data?.offerPrice) : Number(data?.regularPrice)) : 0;
  const _ckImg0 = data?.productImages?.[0]?.trim() || "";
  const _ckImg1 = data?.productImages?.[1]?.trim() || "";
  const _ckImg2 = data?.productImages?.[2]?.trim() || "";
  const _ckCustomPkgs = Array.isArray(data?.customPackages) ? data!.customPackages.filter((p) => p && typeof p.name === "string" && p.name.trim()).map((p, i) => ({ id: `custom-pkg-${i + 1}`, label: p.name.trim(), price: Math.max(1, Number(p.price) || _ckPrice || 1), regularPrice: p.oldPrice && Number(p.oldPrice) > 0 ? Number(p.oldPrice) : undefined, badge: p.tag?.trim() || undefined })) : [];

  const [sizeId, setSizeId] = useState<'M' | 'L' | 'XL' | 'XXL'>('L');

  const selectedSize = WAIST_SIZES.find((s) => s.id === sizeId) ?? WAIST_SIZES[1];

  const scrollToOrder = () => {
    document.getElementById('order-form-20')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#f4f2ed] text-[#1c1917] font-hind pb-20 md:pb-0">
      {onBack && (
        <div className="max-w-5xl mx-auto px-4 pt-4">
          <button
            type="button"
            onClick={onBack}
            className="text-xs font-semibold text-[#1e3a8a] hover:text-[#1c1917] cursor-pointer py-1"
          >
            ← ফিরে যান
          </button>
        </div>
      )}
      {/* ১. মেইন প্রোডাক্ট ছবি সবার আগে + কোমরের সাইজ সিলেক্টর */}
      <section className="max-w-5xl mx-auto px-4 pt-8 pb-12">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <img
              src={_ckImg0 || BELT_HERO}
              alt="ম্যাগনেটিক পশ্চার বেল্ট"
              className="w-full max-h-[430px] object-cover rounded-2xl border border-[#d6d3cd] shadow-sm"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#1e3a8a] mb-2">
              <Activity className="w-4 h-4" />
              <span>স্পাইন ও কাঁধ সাপোর্ট • নারী-পুরুষ উভয়ের জন্য</span>
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#1c1917] leading-tight text-balance mb-3">{_ckCustomTitle || (<>
              কুঁজো হয়ে বসার অভ্যাস ও পিঠ-কোমরের ব্যথা দূর করুন ২১ দিনে
            </>)}</h1>
            <p className="text-base text-[#57534e] leading-relaxed mb-5">
              অফিস ডেস্কে ল্যাপটপ ব্যবহার, মোটরসাইকেল চালানো বা দীর্ঘক্ষণ দাঁড়িয়ে কাজ করার সময় আপনার মেরুদণ্ডকে প্রাকৃতিকভাবে সোজা রাখে।
            </p>

            {/* কোমরের সাইজ সিলেক্টর */}
            <div className="bg-white border border-[#d6d3cd] rounded-xl p-4 mb-6">
              <div className="flex items-center justify-between text-xs font-bold text-[#44403c] mb-2.5">
                <span className="inline-flex items-center gap-1.5">
                  <Ruler className="w-3.5 h-3.5 text-[#1e3a8a]" />
                  <span>আপনার কোমরের সাইজ নির্বাচন করুন:</span>
                </span>
                <span className="text-[#1e3a8a] tabular-nums">{selectedSize.waist}</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {WAIST_SIZES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSizeId(s.id)}
                    className={`py-2.5 rounded-none font-bold text-sm cursor-pointer transition ${
                      s.id === sizeId
                        ? 'bg-[#1e3a8a] text-white'
                        : 'bg-[#f4f2ed] text-[#44403c] hover:bg-[#e7e5e4]'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
              <p className="text-xs text-[#78716c] mt-2">
                আনুমানিক ওজন: {selectedSize.weight} (অর্ডার ফর্মে {selectedSize.label} সাইজ স্বয়ংক্রিয়ভাবে যুক্ত হবে)
              </p>
            </div>

            <div className="flex flex-nowrap items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={scrollToOrder}
                className="font-headline bg-[#1e3a8a] hover:bg-[#172554] text-white font-bold px-4 sm:px-7 py-3.5 rounded-none text-xs sm:text-base cursor-pointer transition whitespace-nowrap"
              >
                অর্ডার করুন — ৬৯০৳
              </button>
              <a
                href={_ckTelHref}
                className="border border-[#d6d3cd] bg-white hover:bg-[#fafaf9] text-[#1c1917] font-bold px-3.5 sm:px-5 py-3.5 rounded-none text-xs sm:text-sm inline-flex items-center gap-1.5 transition whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#1e3a8a] shrink-0" />
                <span className="tabular-nums">01700-000000</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ২. ২১-দিনের পশ্চার হ্যাবিট ট্র্যাকার ধাপ */}
      <section className="max-w-5xl mx-auto px-4 py-10 border-t border-[#d6d3cd]">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#1c1917] mb-8 text-balance">
          কীভাবে ২১ দিনে আপনার বসার ও দাঁড়ানোর ভঙ্গি বদলে যায়?
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {HABIT_STAGES.map((stage) => (
            <div key={stage.days} className="border-t-2 border-[#1e3a8a] pt-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#1e3a8a] mb-1">
                {stage.days}
              </p>
              <h3 className="text-lg font-bold text-[#1c1917] mb-2">{stage.title}</h3>
              <p className="text-sm text-[#57534e] leading-relaxed">{stage.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ৩. ডুয়াল-পুল ম্যাক্রো ছবি + ৪-লাইন হেয়ারলাইন স্পেসিফিকেশন শিট */}
      <section className="max-w-5xl mx-auto px-4 py-10">
        <div className="grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5">
            <img
              src={_ckImg1 || _ckImg0 || BELT_DETAIL}
              alt="ম্যাগনেটিক বেল্টের ভেলক্রো ও স্ট্র্যাপ ডিটেইল"
              className="w-full rounded-2xl border border-[#d6d3cd] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="md:col-span-7">
            <h2 className="text-2xl font-bold text-[#1c1917] mb-5">
              টেকসই ডুয়াল-পুল ডিজাইন ও মূল বৈশিষ্ট্য
            </h2>
            <div className="divide-y divide-[#d6d3cd] border-y border-[#d6d3cd]">
              {SPEC_ROWS.map((row) => (
                <div key={row.label} className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <span className="font-bold text-sm text-[#44403c] flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#1e3a8a] shrink-0" />
                    {row.label}
                  </span>
                  <span className="text-sm text-[#1c1917] font-medium">{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ৪. দৈনন্দিন কোন কাজে পরবেন + ক্রেতা অভিজ্ঞতা */}
      <section className="max-w-5xl mx-auto px-4 py-10 border-t border-[#d6d3cd]">
        <h2 className="text-2xl font-bold text-[#1c1917] mb-6 text-center">
          দিনের কোন সময়গুলোতে বেল্টটি পরলে সবচেয়ে বেশি আরাম পাবেন?
        </h2>
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {[
            { t: 'অফিস ও ফ্রিল্যান্সিং ডেস্কে', d: 'কম্পিউটার বা ল্যাপটপের সামনে একটানা বসে থাকার সময় কাঁধ ঝুঁকে পড়া আটকায়' },
            { t: 'বাইক ও গাড়ি ড্রাইভিং', d: 'দীর্ঘ যাত্রায় কোমরের নিচে বাড়তি সাপোর্ট দেয় ও ঝাঁকুনিতে ব্যথা কমায়' },
            { t: 'ছাত্র-ছাত্রী ও গৃহস্থালি কাজ', d: 'পড়াশোনা বা হাঁটাচলার সময় মেরুদণ্ড সোজা রাখার অভ্যাস গড়ে তোলে' },
          ].map((u) => (
            <div key={u.t} className="bg-white border border-[#d6d3cd] rounded-[4px] p-5">
              <h3 className="font-bold text-[#1e3a8a] text-base mb-1.5">{u.t}</h3>
              <p className="text-sm text-[#57534e] leading-relaxed">{u.d}</p>
            </div>
          ))}
        </div>

        <div className="bg-white border border-[#d6d3cd] rounded-[4px] p-5 grid md:grid-cols-2 gap-4 text-sm text-[#44403c]">
          <p className="italic">
            “বাইক চালানোর সময় কোমরে খুব ব্যথা হতো। L সাইজের বেল্টটা শার্টের নিচে পরে নিই, অনেক আরাম পেয়েছি।” — <strong className="not-italic text-[#1c1917]">কামরুল হাসান, মিরপুর</strong>
          </p>
          <p className="italic">
            “সেলস ও অফিসের কাজে সারা দিন ঘুরতে হয়। ১২টি ম্যাগনেট আর দুই পাশের স্ট্র্যাপ খুব মজবুত।” — <strong className="not-italic text-[#1c1917]">সাজ্জাদ হোসেন, নারায়ণগঞ্জ</strong>
          </p>
        </div>
      </section>

      {/* ৫. অর্ডার ফর্ম (OrderFormThree - royalNavy, ডায়নামিক সাইজসহ) */}
      <OrderFormThree
        sectionId="order-form-20"
        variant="royalNavy"
        productName={_ckCustomTitle ? `${_ckCustomTitle}` : `ম্যাগনেটিক পশ্চার বেল্ট (সাইজ: ${selectedSize.label})`}
        productPrice={_ckPrice || 690}
        productImage={_ckImg0 || BELT_HERO}
        headerTitle={data?.checkoutHeading?.trim() || `সাইজ ${selectedSize.label} অর্ডার করতে নিচের ফর্মটি পূরণ করুন`}
            insideDhakaCharge={data?.insideDhakaCharge}
            outsideDhakaCharge={data?.outsideDhakaCharge}
            paymentPhone={data?.whatsappNumber}
            onPlaceOrder={onPlaceOrder}
          />

      <LandingStickyBar
        priceText={`৬৯০৳ (সাইজ: ${selectedSize.label})`}
        subText={_ckCustomTitle || "ম্যাগনেটিক পশ্চার কারেক্টর বেল্ট"}
        bgClass="bg-[#172554]"
        btnClass="bg-[#fde047] text-[#172554]"
        onOrderClick={scrollToOrder}
          phone={data?.whatsappNumber}
        />
    </div>
  );
}
