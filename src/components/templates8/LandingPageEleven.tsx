import { useEffect, useState } from 'react';
import type { DynamicTemplateProps } from './templateTypes';
import {
  BatteryCharging,
  Bell,
  CheckCircle2,
  HeartPulse,
  Maximize2,
  Package,
  Pause,
  Phone,
  PhoneCall,
  Play,
  Volume2,
  X,
} from 'lucide-react';
import OrderFormThree from './OrderFormThree';

interface LandingPageElevenProps extends Partial<DynamicTemplateProps> {
  onBack?: () => void;
}

const WATCH_HERO = '/assets/templates8/images/smartwatch_amoled_hero_1798792681573.jpg';
const WATCH_COMBO = '/assets/templates8/images/smartwatch_combo_straps_1798792682301.jpg';

const FINISH_OPTIONS = [
  { id: 'silver', label: 'টাইটানিয়াম সিলভার', img: WATCH_HERO },
  { id: 'black', label: 'ম্যাট জেট ব্ল্যাক', img: WATCH_COMBO },
] as const;

const CHAT_PROOFS = [
  {
    sender: 'তানভীর শাকিল',
    time: '০৯:৪০ PM',
    messages: [
      { from: 'customer', text: 'ভাই ঘড়িটা আজ হাতে পেয়েছি, AMOLED স্ক্রিনটা অসাধারণ!' },
      { from: 'shop', text: 'ধন্যবাদ ভাই! কলিং সাউন্ড আর ব্যাটারি ব্যাকআপ কেমন পাচ্ছেন?' },
      { from: 'customer', text: 'বাইকে বসে পরিষ্কার কথা বলা যায়, ২টা বেল্টই দারুণ মানের।' },
    ],
  },
  {
    sender: 'রাকিবুল হক',
    time: '০৪:১৫ PM',
    messages: [
      { from: 'customer', text: 'iPhone আর Android দুইটাতেই কি কানেক্ট হবে?' },
      { from: 'shop', text: 'জি ভাই, যেকোনো Android ও iPhone দুইটাতেই অ্যাপ দিয়ে কানেক্ট হবে।' },
      { from: 'customer', text: 'চেক করেই নিয়েছি, আলহামদুলিল্লাহ একদম অরিজিনাল।' },
    ],
  },
  {
    sender: 'মেহেদী হাসান',
    time: '০১:১০ PM',
    messages: [
      { from: 'customer', text: 'আগের দিন অর্ডার করেছিলাম, পরদিনই চিটাগাং পৌঁছে গেছে!' },
      { from: 'shop', text: 'শুনে ভালো লাগলো ভাই, প্রয়োজনে যেকোনো সময় নক দেবেন।' },
      { from: 'customer', text: 'জি ইনশাআল্লাহ, বন্ধুর জন্য আরেকটা অর্ডার করবো।' },
    ],
  },
];

export default function LandingPageEleven({ onBack, data, onPlaceOrder }: LandingPageElevenProps) {
  const _ckPhone = (data?.whatsappNumber || "").trim() || "01804983626";
  const _ckTelHref = `tel:${_ckPhone.replace(/[^\d+]/g, "") || "01804983626"}`;
  const _ckCustomTitle = (data?.productTitle || "").trim() && (data?.productTitle || "").trim() !== "আপনার পণ্য" ? (data?.productTitle || "").trim() : "";
  const _ckHasCustomPrice = Boolean(data && ((data.applyOffer !== false && Number(data.offerPrice) > 0) || (data.applyOffer === false && Number(data.regularPrice) > 0)));
  const _ckPrice = _ckHasCustomPrice ? Math.max(1, data?.applyOffer !== false ? Number(data?.offerPrice) : Number(data?.regularPrice)) : 0;
  const _ckImg0 = data?.productImages?.[0]?.trim() || "";
  const _ckImg1 = data?.productImages?.[1]?.trim() || "";
  const _ckImg2 = data?.productImages?.[2]?.trim() || "";
  const _ckCustomPkgs = Array.isArray(data?.customPackages) ? data!.customPackages.filter((p) => p && typeof p.name === "string" && p.name.trim()).map((p, i) => ({ id: `custom-pkg-${i + 1}`, label: p.name.trim(), price: Math.max(1, Number(p.price) || _ckPrice || 1), regularPrice: p.oldPrice && Number(p.oldPrice) > 0 ? Number(p.oldPrice) : undefined, badge: p.tag?.trim() || undefined })) : [];

  const [selectedFinish, setSelectedFinish] =
    useState<(typeof FINISH_OPTIONS)[number]>(FINISH_OPTIONS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  useEffect(() => {
    if (!isPlaying) return;
    const t = window.setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + 2));
    }, 250);
    return () => window.clearInterval(t);
  }, [isPlaying]);

  const scrollToOrder = () => {
    document.getElementById('order-form-11')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#f1f5f9] text-[#0f172a] flex flex-col">
      {/* Slim Cool Tech Top Bar */}
      <header className={`max-w-[1000px] w-full mx-auto px-4 pt-4 pb-3 flex items-center ${onBack ? 'justify-between' : 'justify-center'} border-b border-slate-300`}>
        {onBack && (
          <button
          type="button"
          onClick={onBack}
          className="text-xs font-semibold text-slate-600 hover:text-[#1d4ed8] cursor-pointer py-1 whitespace-nowrap"
          aria-label="Back to landing page list"
        >
          ← ফিরে যান
        </button>
        )}
        <span className="text-[11px] sm:text-xs font-bold text-[#1d4ed8]">
          ২টি স্ট্র্যাপ + চার্জার একসাথে · ১ বছর ওয়ারেন্টি
        </span>
      </header>

      <main className="flex-1 w-full">
        {/* 1. Crisp 2-Col Split Tech Hero */}
        <section className="max-w-[1000px] mx-auto px-4 py-9 sm:py-12 grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-8 items-center">
          <div className="space-y-4 text-center lg:text-left">
            <h1 className="text-[28px] sm:text-[40px] font-bold leading-[1.24] text-[#0f172a] text-balance">{_ckCustomTitle || (<>
              হাতের স্মার্টওয়াচেই{' '}
              <span className="text-[#1d4ed8]">HD ব্লুটুথ কলিং ও AMOLED ডিসপ্লে!</span>
            </>)}</h1>
            <p className="text-[15px] sm:text-[17px] leading-[1.75] text-slate-600 max-w-[540px] mx-auto lg:mx-0">
              পকেট থেকে ফোন না বের করেই কল ধরুন, বাইক চালানোর সময় কথা বলুন এবং
              হার্ট রেট, স্টেপ ও নোটিফিকেশন দেখুন রোদের মধ্যেও ঝকঝকে স্ক্রিনে।
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-2.5 pt-1">
              {FINISH_OPTIONS.map((f) => {
                const active = selectedFinish.id === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setSelectedFinish(f)}
                    className={`px-4 py-2 rounded-none border text-xs sm:text-sm font-bold cursor-pointer transition-all ${
                      active
                        ? 'bg-[#1d4ed8] text-white border-[#1d4ed8]'
                        : 'bg-white text-slate-700 border-slate-300 hover:border-[#1d4ed8]'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>

            <div className="pt-2 flex flex-nowrap items-center justify-center lg:justify-start gap-2 sm:gap-3">
              <button
                type="button"
                onClick={scrollToOrder}
                className="font-headline bg-[#1d4ed8] hover:bg-[#1e40af] text-white font-bold text-xs sm:text-base px-4 sm:px-7 py-3 rounded-none shadow-sm transition-colors cursor-pointer whitespace-nowrap min-h-[46px]"
              >
                অর্ডার করুন — ১,৬৫০৳
              </button>
              <a
                href={_ckTelHref}
                className="border border-[#1d4ed8]/40 bg-white hover:bg-blue-50 text-[#1d4ed8] font-bold text-xs sm:text-sm px-3.5 sm:px-5 py-3 rounded-none inline-flex items-center gap-1.5 whitespace-nowrap min-h-[46px] transition-colors"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span className="tabular-nums">01700-000000</span>
              </a>
            </div>
            <p className="text-xs text-slate-500 tabular-nums">
              পূর্বের মূল্য: <span className="line-through">২,৯৯০৳</span> · ২টি স্ট্র্যাপ ও চার্জারসহ
            </p>
          </div>

          <button
            type="button"
            onClick={() => setLightboxImg(selectedFinish.img)}
            className="group relative max-w-[420px] w-full mx-auto block rounded-[6px] overflow-hidden border border-slate-300 bg-white shadow-md cursor-pointer"
          >
            <img
              src={_ckImg0 || selectedFinish.img}
              alt={`আল্ট্রা AMOLED স্মার্টওয়াচ - ${selectedFinish.label}`}
              referrerPolicy="no-referrer"
              className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-300 block"
            />
            <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-[4px] bg-white/90 text-[#1d4ed8] flex items-center justify-center shadow">
              <Maximize2 className="w-4 h-4" />
            </span>
          </button>
        </section>

        {/* 2. 4-Metric Flat Tech Spec Matrix */}
        <section className="max-w-[960px] mx-auto px-4 py-7 border-y border-slate-300">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center tabular-nums">
            {[
              { lbl: 'স্ক্রিন সাইজ', val: '2.04" AMOLED' },
              { lbl: 'ব্যাটারি লাইফ', val: '৫–৭ দিন ব্যাকআপ' },
              { lbl: 'পানি প্রতিরোধী', val: 'IP68 ওয়াটারপ্রুফ' },
              { lbl: 'ফোন সাপোর্ট', val: 'Android ও iPhone' },
            ].map((spec) => (
              <div key={spec.lbl} className="bg-white border border-slate-200 rounded-[4px] py-3.5 px-3">
                <span className="block text-[11px] font-medium text-slate-500">{spec.lbl}</span>
                <span className="block text-sm sm:text-base font-bold text-[#1d4ed8] mt-1">{spec.val}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Simulated Hands-On Video Preview Block (LP2-Inspired) */}
        <section className="max-w-[780px] mx-auto px-4 py-10 text-center">
          <h2 className="text-xl sm:text-[26px] font-bold text-[#0f172a] mb-5">
            প্লে বাটনে ক্লিক করে দেখে নিন ঘড়ি ও এক্সট্রা স্ট্র্যাপ সেটআপ
          </h2>

          <div className="rounded-[4px] overflow-hidden shadow-lg bg-black relative aspect-[16/9]">
            <img
              src={_ckImg1 || _ckImg0 || WATCH_COMBO}
              alt="স্মার্টওয়াচ ও ২টি এক্সট্রা স্ট্র্যাপ বক্স"
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover transition-transform duration-500 ${
                isPlaying ? 'scale-[1.03]' : 'scale-100'
              }`}
            />
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? 'Pause video preview' : 'Play video preview'}
              className="absolute inset-0 flex items-center justify-center cursor-pointer group"
            >
              {!isPlaying && (
                <span className="w-14 h-10 bg-black/75 group-hover:bg-[#dc2626] rounded-[4px] flex items-center justify-center transition-colors shadow-lg">
                  <Play className="w-6 h-6 text-white fill-white ml-0.5" />
                </span>
              )}
            </button>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent pt-4 pb-2 px-3">
              <div className="w-full h-[3px] bg-white/30 mb-2 overflow-hidden">
                <div className="h-full bg-[#dc2626] transition-[width]" style={{ width: `${progress}%` }} />
              </div>
              <div className="flex items-center justify-between text-white text-[11px]">
                <span className="inline-flex items-center gap-2">
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{isPlaying ? 'লাইভ ডেমো চলছে...' : 'ভিডিও দেখুন (১:১৫)'}</span>
                </span>
                <span className="font-bold">HD Demo</span>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Messenger Chat Reviews (LP5-Inspired) */}
        <section className="max-w-[960px] mx-auto px-4 py-10 border-t border-slate-300">
          <h2 className="text-center text-xl sm:text-[26px] font-bold text-[#0f172a] mb-6">
            আমাদের কাস্টমারদের মেসেঞ্জার ফিডব্যাক
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {CHAT_PROOFS.map((chat) => (
              <div
                key={chat.sender}
                className="bg-white border border-slate-200 rounded-[6px] overflow-hidden shadow-xs flex flex-col"
              >
                <div className="bg-slate-50 border-b border-slate-200 px-3 py-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#1877f2] text-white text-[10px] font-bold flex items-center justify-center">
                      {chat.sender.slice(0, 1)}
                    </span>
                    <div>
                      <p className="text-[11px] font-bold text-slate-900">{chat.sender}</p>
                      <p className="text-[9px] text-slate-500">{chat.time}</p>
                    </div>
                  </div>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1877f2]" />
                </div>

                <div className="p-3 space-y-2 text-[11.5px]">
                  {chat.messages.map((m, idx) => (
                    <div key={idx} className={`flex ${m.from === 'shop' ? 'justify-end' : 'justify-start'}`}>
                      <p
                        className={`px-2.5 py-1.5 rounded-xl max-w-[88%] ${
                          m.from === 'shop' ? 'bg-[#0084ff] text-white' : 'bg-slate-100 text-slate-800'
                        }`}
                      >
                        {m.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. 4 Smart Features Grid */}
        <section className="max-w-[960px] mx-auto px-4 py-10 border-t border-slate-300">
          <h2 className="text-center text-xl sm:text-[26px] font-bold text-[#0f172a] mb-6">
            দৈনন্দিন জীবনে যে ৪টি স্মার্ট সুবিধা পাবেন
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: PhoneCall, t: 'স্পষ্ট ব্লুটুথ কলিং', d: 'হাঁটা বা ড্রাইভিং অবস্থায় ঘড়ি থেকেই সরাসরি কল রিসিভ ও কথা বলুন' },
              { icon: HeartPulse, t: 'হেলথ ও স্লিপ ট্র্যাকিং', d: 'হার্ট রেট, ব্লাড অক্সিজেন এবং প্রতিদিনের স্টেপ কাউন্ট দেখুন' },
              { icon: Bell, t: 'বাংলা-ইংরেজি নোটিফিকেশন', d: 'হোয়াটসঅ্যাপ, মেসেঞ্জার ও ফোনের সব মেসেজ স্ক্রিনে পড়ুন' },
              { icon: BatteryCharging, t: 'দীর্ঘ ব্যাটারি ব্যাকআপ', d: 'একবার ম্যাগনেটিক চার্জে টানা ৫–৭ দিন নিশ্চিন্ত ব্যবহার' },
            ].map((feat) => {
              const Icon = feat.icon;
              return (
                <div key={feat.t} className="bg-white border border-slate-200 rounded-[4px] p-5">
                  <Icon className="w-6 h-6 text-[#1d4ed8] mb-3" />
                  <h3 className="text-base font-bold text-[#0f172a] mb-1">{feat.t}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{feat.d}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 6. Box Package Breakdown + Quick Tech FAQ */}
        <section className="max-w-[960px] mx-auto px-4 py-10 border-t border-slate-300">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200 rounded-[4px] p-5">
              <p className="inline-flex items-center gap-2 text-sm font-bold text-[#1d4ed8] mb-3">
                <Package className="w-4 h-4" />
                <span>অর্ডার করলে বক্সে যা যা থাকছে</span>
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#1d4ed8] shrink-0" /> ১টি আল্ট্রা AMOLED স্মার্টওয়াচ বডি</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#1d4ed8] shrink-0" /> ১টি কমলা অ্যালপাইন লুপ স্ট্র্যাপ + ১টি কালো সিলিকন স্ট্র্যাপ</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#1d4ed8] shrink-0" /> ১টি ওয়্যারলেস ম্যাগনেটিক চার্জার কেবল ও ইউজার গাইড</li>
              </ul>
            </div>

            <div className="bg-white border border-slate-200 rounded-[4px] p-5 space-y-3 text-xs sm:text-sm">
              <h3 className="font-bold text-[#0f172a] text-sm">সাধারণ জিজ্ঞাসা:</h3>
              <div>
                <p className="font-bold text-[#1d4ed8]">নিজের ছবি কি ঘড়ির ওয়ালপেপারে দেয়া যায়?</p>
                <p className="text-slate-600">জি, ফোনের অ্যাপ থেকে নিজের ছবি বা পছন্দের ১০০+ ওয়াচ ফেস সেট করা যায়।</p>
              </div>
              <div>
                <p className="font-bold text-[#1d4ed8]">বৃষ্টি বা অজুতে কি ঘড়ি নষ্ট হবে?</p>
                <p className="text-slate-600">IP68 স্প্ল্যাশ-প্রুফ রেটিং থাকায় হাত ধোয়া বা হালকা বৃষ্টির পানিতে কোনো সমস্যা হয় না।</p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Order Form 3 (Blue Theme) */}
        <OrderFormThree
          productName={_ckCustomTitle ? `${_ckCustomTitle}` : `আল্ট্রা AMOLED কলিং স্মার্টওয়াচ — ${selectedFinish.label} (+ ২টি স্ট্র্যাপ ও চার্জার)`}
          productPrice={_ckPrice || 1650}
          productImage={_ckImg0 || selectedFinish.img}
          variant="blue"
          sectionId="order-form-11"
          showHeader={true}
          headerTitle={data?.checkoutHeading?.trim() || "কালার নিশ্চিত করে অর্ডার ফর্মটি পূরণ করুন"}
            insideDhakaCharge={data?.insideDhakaCharge}
            outsideDhakaCharge={data?.outsideDhakaCharge}
            paymentPhone={data?.whatsappNumber}
            onPlaceOrder={onPlaceOrder}
          />
      </main>

      <footer className="w-full bg-[#f1f5f9] border-t border-slate-300 text-slate-600 text-center py-5 px-4 text-xs">
        Copyright © 2026 <strong className="text-[#1d4ed8]">সময় গিয়ার বিডি</strong> · ঢাকা
      </footer>

      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxImg(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxImg(null)}
            aria-label="Close preview"
            className="absolute top-4 right-4 w-9 h-9 rounded-none bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightboxImg}
            alt="আল্ট্রা AMOLED স্মার্টওয়াচ"
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-[90vw] rounded object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
