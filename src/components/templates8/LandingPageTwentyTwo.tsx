import { useEffect, useState } from 'react';
import type { DynamicTemplateProps } from './templateTypes';
import { Clock, Gauge, Phone, ShieldCheck, Truck, Zap } from 'lucide-react';
import OrderFormThree from './OrderFormThree';
import LandingStickyBar from './LandingStickyBar';

const GUN_HERO = '/assets/templates8/images/massage_gun_hero_1798815380516.jpg';
const GUN_HEADS = '/assets/templates8/images/massage_gun_heads_1798815379851.jpg';

const NOZZLE_HEADS = [
  {
    id: 'round',
    label: 'রাউন্ড বল হেড',
    target: 'পিঠ, উরু, কোমর ও বড় পেশী',
    desc: 'নরম ইভা ফোমে তৈরি—বড় মাসল গ্রুপে আরামদায়ক গভীর ভাইব্রেশন দিয়ে ব্যথা ও জমে থাকা ল্যাকটিক অ্যাসিড দূর করে।',
  },
  {
    id: 'flat',
    label: 'ফ্ল্যাট হেড',
    target: 'পুরো শরীর ও কাঁধের মাংসপেশী',
    desc: 'যেকোনো পেশীতে সমান চাপ দিয়ে রক্ত সঞ্চালন বাড়ায়—সারা দিনের কাজের ক্লান্তি ঝরাতে আদর্শ।',
  },
  {
    id: 'bullet',
    label: 'বুলেট হেড',
    target: 'পায়ের তালু, হাতের তালু ও ট্রিগার পয়েন্ট',
    desc: 'শক্ত গিঁট বা নির্দিষ্ট একটি ব্যথার পয়েন্টে গভীরভাবে থেরাপি দেওয়ার জন্য কার্যকরী।',
  },
  {
    id: 'fork',
    label: 'ইউ-আকৃতির ফর্ক হেড',
    target: 'ঘাড় ও মেরুদণ্ডের দুই পাশ',
    desc: 'হাড়ের ওপর সরাসরি আঘাত না করে মেরুদণ্ড ও ঘাড়ের দুই পাশের পেশী আলতোভাবে রিল্যাক্স করে।',
  },
] as const;

const RPM_LEVELS = [
  { speed: 1, rpm: '১,২০০', label: 'হালকা ওয়ার্ম-আপ', note: 'ঘাড় ও বয়স্কদের মৃদু ম্যাসাজের জন্য' },
  { speed: 2, rpm: '১,৬০০', label: 'দৈনন্দিন রিলাক্স', note: 'অফিস শেষে পা ও কাঁধের ক্লান্তি দূর করতে' },
  { speed: 3, rpm: '২,০০০', label: 'মাসল রিকভারি', note: 'ব্যায়াম বা হাঁটাহাঁটির পর পেশী শিথিল করতে' },
  { speed: 4, rpm: '২,৪০০', label: 'ডিপ ফ্যাসিয়া রিলিজ', note: 'জমে থাকা পিঠ-কোমরের শক্ত ব্যথা কমাতে' },
  { speed: 5, rpm: '২,৮০০', label: 'স্পোর্টস থেরাপি', note: 'ক্রীড়াবিদ ও জিম ট্রেনিং পরবর্তী রিকভারিতে' },
  { speed: 6, rpm: '৩,২০০', label: 'সর্বোচ্চ প্রো মোড', note: 'গভীরতম ডিপ-টিস্যু পারকাশন থেরাপি' },
] as const;

export default function LandingPageTwentyTwo({ onBack, data, onPlaceOrder }: Partial<DynamicTemplateProps> & { onBack?: () => void }) {
  const _ckPhone = (data?.whatsappNumber || "").trim() || "01804983626";
  const _ckTelHref = `tel:${_ckPhone.replace(/[^\d+]/g, "") || "01804983626"}`;
  const _ckCustomTitle = (data?.productTitle || "").trim() && (data?.productTitle || "").trim() !== "আপনার পণ্য" ? (data?.productTitle || "").trim() : "";
  const _ckHasCustomPrice = Boolean(data && ((data.applyOffer !== false && Number(data.offerPrice) > 0) || (data.applyOffer === false && Number(data.regularPrice) > 0)));
  const _ckPrice = _ckHasCustomPrice ? Math.max(1, data?.applyOffer !== false ? Number(data?.offerPrice) : Number(data?.regularPrice)) : 0;
  const _ckImg0 = data?.productImages?.[0]?.trim() || "";
  const _ckImg1 = data?.productImages?.[1]?.trim() || "";
  const _ckImg2 = data?.productImages?.[2]?.trim() || "";
  const _ckCustomPkgs = Array.isArray(data?.customPackages) ? data!.customPackages.filter((p) => p && typeof p.name === "string" && p.name.trim()).map((p, i) => ({ id: `custom-pkg-${i + 1}`, label: p.name.trim(), price: Math.max(1, Number(p.price) || _ckPrice || 1), regularPrice: p.oldPrice && Number(p.oldPrice) > 0 ? Number(p.oldPrice) : undefined, badge: p.tag?.trim() || undefined })) : [];

  const [secondsLeft, setSecondsLeft] = useState(5 * 3600 + 42 * 60 + 18);
  const [nozzleId, setNozzleId] = useState<'round' | 'flat' | 'bullet' | 'fork'>('round');
  const [activeSpeed, setActiveSpeed] = useState<number>(3);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const selectedNozzle = NOZZLE_HEADS.find((n) => n.id === nozzleId) ?? NOZZLE_HEADS[0];
  const selectedRpm = RPM_LEVELS.find((r) => r.speed === activeSpeed) ?? RPM_LEVELS[2];

  const scrollToOrder = () => {
    document.getElementById('order-form-22')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#111827] text-white font-hind pb-20 md:pb-0">
      {/* ১. লাইভ অফার কাউন্টডাউন স্ট্রিপ */}
      <div className="bg-[#ea580c] text-white py-2.5 px-4 text-center text-xs sm:text-sm font-bold relative">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="sm:absolute sm:left-4 sm:top-1/2 sm:-translate-y-1/2 block mb-1 sm:mb-0 text-xs font-semibold text-white/90 hover:text-white cursor-pointer"
          >
            ← ফিরে যান
          </button>
        )}
        <span className="inline-flex items-center gap-2 flex-wrap justify-center">
          <Clock className="w-4 h-4 shrink-0" />
          <span>আজকের ডিসকাউন্ট অফার শেষ হতে বাকি:</span>
          <span className="bg-[#111827] text-[#fed7aa] px-2.5 py-0.5 rounded tabular-nums">
            {hrs}:{mins}:{secs}
          </span>
        </span>
      </div>

      {/* ২. স্প্লিট এনার্জি হিরো */}
      <section className="max-w-5xl mx-auto px-4 pt-10 pb-12">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#fb923c] mb-2">
              <Zap className="w-4 h-4" />
              <span>হাই-টর্ক ব্রাশলেস মোটর • ৪টি হেড</span>
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold leading-tight text-balance mb-4">{_ckCustomTitle || (<>
              হাত-পা ও পিঠের পেশীর ব্যথা দূর করুন বাসায় বসেই—মিনিটে ৩,২০০ স্ট্রোক!
            </>)}</h1>
            <p className="text-base text-[#cbd5e1] leading-relaxed mb-6">
              ক্লান্তিকর অফিস ডেস্ক, জিম বা বয়স্কদের নিয়মিত মাসল স্টিফনেসের জন্য পোর্টেবল রিচার্জেবল ডিপ-টিস্যু ফ্যাসিয়া গান। একবার চার্জে চলে ২ থেকে ৩ ঘণ্টা।
            </p>

            <div className="flex flex-wrap items-baseline gap-4 mb-6">
              <span className="font-headline text-3xl sm:text-4xl font-bold text-[#fb923c] tabular-nums">
                ১,১২০৳
              </span>
              <span className="text-lg text-[#64748b] line-through tabular-nums">১,৮৫০৳</span>
            </div>

            <div className="flex flex-nowrap items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={scrollToOrder}
                className="font-headline bg-[#ea580c] hover:bg-[#c2410c] text-white font-bold px-4 sm:px-7 py-3.5 rounded-none text-xs sm:text-base cursor-pointer transition whitespace-nowrap"
              >
                অর্ডার করুন — ১,১২০৳
              </button>
              <a
                href={_ckTelHref}
                className="border border-white/20 hover:bg-white/10 text-white font-semibold px-3.5 sm:px-5 py-3.5 rounded-none text-xs sm:text-sm inline-flex items-center gap-1.5 transition whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#fb923c] shrink-0" />
                <span className="tabular-nums">01700-000000</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <img
              src={_ckImg0 || GUN_HERO}
              alt="৬-স্পিড ৪-হেড ডিপ টিস্যু ম্যাসাজ গান"
              className="w-full rounded-2xl border border-white/15 object-cover shadow-lg"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* ৩. ইন্টারঅ্যাক্টিভ ৪-হেড নজল ম্যাপ */}
      <section className="max-w-5xl mx-auto px-4 py-12 border-t border-white/10">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <img
              src={_ckImg1 || _ckImg0 || GUN_HEADS}
              alt="ম্যাসাজ গানের ৪টি আলাদা হেড ও কেবল"
              className="w-full rounded-2xl border border-white/15 object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-balance">
              কোন অ্যাটাচমেন্ট শরীরের কোন অংশের জন্য?
            </h2>
            <p className="text-sm text-[#94a3b8] mb-5">নজল নির্বাচন করে ব্যবহারবিধি দেখুন</p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
              {NOZZLE_HEADS.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => setNozzleId(n.id)}
                  className={`px-3 py-2.5 rounded-none text-xs sm:text-sm font-bold cursor-pointer transition ${
                    n.id === nozzleId
                      ? 'bg-[#ea580c] text-white'
                      : 'bg-white/8 text-[#e2e8f0] hover:bg-white/15'
                  }`}
                >
                  {n.label}
                </button>
              ))}
            </div>

            <div className="bg-white/6 border border-white/15 rounded-2xl p-6">
              <p className="text-xs font-bold text-[#fb923c] uppercase mb-1">
                উপযোগী অংশ: {selectedNozzle.target}
              </p>
              <h3 className="text-xl font-bold mb-2">{selectedNozzle.label}</h3>
              <p className="text-sm sm:text-base text-[#cbd5e1] leading-relaxed">
                {selectedNozzle.desc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ৪. ইন্টারঅ্যাক্টিভ ৬-স্পিড RPM সিলেক্টর */}
      <section className="max-w-4xl mx-auto px-4 py-10 border-t border-white/10">
        <div className="text-center mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">
            ৬ ধাপের গতি নিয়ন্ত্রণ (১,২০০ – ৩,২০০ RPM)
          </h2>
          <p className="text-sm text-[#94a3b8]">যেকোনো স্পিড লেভেলে ট্যাপ করুন</p>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-5">
          {RPM_LEVELS.map((lvl) => (
            <button
              key={lvl.speed}
              type="button"
              onClick={() => setActiveSpeed(lvl.speed)}
              className={`py-3 rounded-none font-bold text-sm cursor-pointer transition tabular-nums ${
                lvl.speed === activeSpeed
                  ? 'bg-[#ea580c] text-white'
                  : 'bg-white/8 text-[#e2e8f0] hover:bg-white/15'
              }`}
            >
              Speed {lvl.speed}
            </button>
          ))}
        </div>

        <div className="border border-[#fb923c]/40 bg-[#1e293b] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Gauge className="w-8 h-8 text-[#fb923c] shrink-0" />
            <div>
              <p className="font-bold text-lg text-white">{selectedRpm.label}</p>
              <p className="text-sm text-[#cbd5e1]">{selectedRpm.note}</p>
            </div>
          </div>
          <span className="font-headline text-2xl font-bold text-[#fb923c] tabular-nums shrink-0">
            {selectedRpm.rpm} RPM
          </span>
        </div>
      </section>

      {/* ৫. ডার্ক ৩-কলাম ওয়ারেন্টি ও ডেলিভারি স্ট্রিপ */}
      <section className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-4 border-t border-white/10 pt-8 text-sm">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#fb923c] shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-white">চেক করে নেওয়ার সুবিধা</p>
              <p className="text-[#94a3b8]">ডেলিভারি ম্যানের সামনে চালিয়ে দেখে নিন</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Zap className="w-5 h-5 text-[#fb923c] shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-white">টাইপ-সি চার্জিং</p>
              <p className="text-[#94a3b8]">অতিরিক্ত অ্যাডাপ্টার ছাড়া ফোনের চার্জারেই চলে</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Truck className="w-5 h-5 text-[#fb923c] shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-white">৪৮–৭২ ঘণ্টায় ডেলিভারি</p>
              <p className="text-[#94a3b8]">সারাদেশে ক্যাশ অন ডেলিভারি সুবিধা</p>
            </div>
          </div>
        </div>
      </section>

      {/* ৬. নিরাপদ ব্যবহারবিধি ও ক্রেতাদের অভিজ্ঞতা */}
      <section className="max-w-5xl mx-auto px-4 py-10 border-t border-white/10">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white/5 border border-white/15 rounded-[4px] p-6">
            <h3 className="text-lg font-bold text-[#fb923c] mb-3">
              ম্যাসাজ গান ব্যবহারের সঠিক নিয়ম
            </h3>
            <ul className="space-y-2 text-sm text-[#cbd5e1]">
              <li>• প্রতি পেশীতে একটানা ৩০–৬০ সেকেন্ড হালকা থেকে মাঝারি স্পিডে চালান</li>
              <li>• সরাসরি হাড় বা গিঁটের পরিবর্তে মাংসপেশীতে নজল ব্যবহার করুন</li>
              <li>• ১০ মিনিট একটানা চললে নিরাপত্তার জন্য অটো শাট-অফ ফিচার কাজ করে</li>
            </ul>
          </div>
          <div className="bg-white/5 border border-white/15 rounded-[4px] p-6 space-y-3 text-sm text-[#cbd5e1]">
            <h3 className="text-lg font-bold text-[#fb923c]">ক্রেতাদের অভিজ্ঞতা</h3>
            <p className="italic">
              “জিমে লেগ ডে করার পর আর বাসায় মায়ের হাঁটু ও পিঠের পেশীতে দারুণ কাজ দেয়। শব্দও খুব কম।” — <strong className="not-italic text-white">তৌহিদুল ইসলাম, মিরপুর</strong>
            </p>
            <p className="italic border-t border-white/10 pt-3">
              “চাপ দিলে মোটর থামে না, বেশ শক্তিশালী থ্রাস্ট। দাম অনুযায়ী মান অসাধারণ।” — <strong className="not-italic text-white">রাকিব হাসান, চট্টগ্রাম</strong>
            </p>
          </div>
        </div>
      </section>

      {/* ৭. অর্ডার ফর্ম (OrderFormThree - techOrange) */}
      <OrderFormThree
        sectionId="order-form-22"
        variant="techOrange"
        productName={_ckCustomTitle || "৬-স্পিড ৪-হেড ডিপ টিস্যু ম্যাসাজ গান"}
        productPrice={_ckPrice || 1120}
        productImage={_ckImg0 || GUN_HERO}
        headerTitle={data?.checkoutHeading?.trim() || "ম্যাসাজ গান অর্ডার করতে নিচের ফর্মটি পূরণ করুন"}
            insideDhakaCharge={data?.insideDhakaCharge}
            outsideDhakaCharge={data?.outsideDhakaCharge}
            paymentPhone={data?.whatsappNumber}
            onPlaceOrder={onPlaceOrder}
          />

      <LandingStickyBar
        priceText={_ckPrice ? `৳${_ckPrice}` : "১,১২০৳ (৪-হেড সেট)"}
        subText={_ckCustomTitle || "৬-স্পিড ডিপ টিস্যু ম্যাসাজ গান"}
        bgClass="bg-[#1f2937]"
        btnClass="bg-[#ea580c] text-white"
        onOrderClick={scrollToOrder}
          phone={data?.whatsappNumber}
        />
    </div>
  );
}
