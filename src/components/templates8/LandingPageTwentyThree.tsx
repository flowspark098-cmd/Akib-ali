import { useState } from 'react';
import type { DynamicTemplateProps } from './templateTypes';
import { Award, Flame, Phone, ShieldCheck } from 'lucide-react';
import OrderFormOne from './OrderFormOne';
import LandingStickyBar from './LandingStickyBar';

const WALLET_HERO = '/assets/templates8/images/wallet_hero_leather_1798817136396.jpg';
const WALLET_CRAFT = '/assets/templates8/images/wallet_flatlay_craft_1798817136951.jpg';

const LEATHER_CRAFTS = [
  {
    num: '01.',
    title: 'হাজারীবাগের বাছাইকৃত টপ-গ্রেইন চামড়া',
    detail:
      'কৃত্রিম রেক্সিন বা পিইউ লেদার নয়—সম্পূর্ণ আসল গরুর চামড়ায় তৈরি, যা নিয়মিত ব্যবহারে খোসা ওঠে না বা ফেটে যায় না।',
  },
  {
    num: '02.',
    title: 'RFID ব্লকিং স্মার্ট সুরক্ষা স্তর',
    detail:
      'ব্যাংক কার্ড বা অফিস আইডি কার্ডের ডিজিটাল তথ্য চুরি থেকে সুরক্ষিত রাখতে ভেতরে বিশেষ প্রোটেক্টিভ শিল্ড রয়েছে।',
  },
  {
    num: '03.',
    title: 'স্লিম ডিজাইনে ৬+ কার্ড ও নগদ টাকার পকেট',
    detail:
      'প্যান্টের পেছনের পকেটে রাখলেও মোটা হয়ে ফুলে থাকে না। সাথে রয়েছে আলাদা কয়েন ও গোপন জিপার পকেট।',
  },
  {
    num: '04.',
    title: 'উপহারের উপযোগী প্রিমিয়াম বক্স',
    detail:
      'জন্মদিন, বিয়েবার্ষিকী বা ঈদে প্রিয় মানুষকে উপহার দেওয়ার জন্য প্রতিটি ওয়ালেট আসে অভিজাত ম্যাট বক্সে।',
  },
];

export default function LandingPageTwentyThree({ onBack, data, onPlaceOrder }: Partial<DynamicTemplateProps> & { onBack?: () => void }) {
  const _ckPhone = (data?.whatsappNumber || "").trim() || "01804983626";
  const _ckTelHref = `tel:${_ckPhone.replace(/[^\d+]/g, "") || "01804983626"}`;
  const _ckCustomTitle = (data?.productTitle || "").trim() && (data?.productTitle || "").trim() !== "আপনার পণ্য" ? (data?.productTitle || "").trim() : "";
  const _ckHasCustomPrice = Boolean(data && ((data.applyOffer !== false && Number(data.offerPrice) > 0) || (data.applyOffer === false && Number(data.regularPrice) > 0)));
  const _ckPrice = _ckHasCustomPrice ? Math.max(1, data?.applyOffer !== false ? Number(data?.offerPrice) : Number(data?.regularPrice)) : 0;
  const _ckImg0 = data?.productImages?.[0]?.trim() || "";
  const _ckImg1 = data?.productImages?.[1]?.trim() || "";
  const _ckImg2 = data?.productImages?.[2]?.trim() || "";
  const _ckCustomPkgs = Array.isArray(data?.customPackages) ? data!.customPackages.filter((p) => p && typeof p.name === "string" && p.name.trim()).map((p, i) => ({ id: `custom-pkg-${i + 1}`, label: p.name.trim(), price: Math.max(1, Number(p.price) || _ckPrice || 1), regularPrice: p.oldPrice && Number(p.oldPrice) > 0 ? Number(p.oldPrice) : undefined, badge: p.tag?.trim() || undefined })) : [];

  const [shade, setShade] = useState<'espresso' | 'chestnut'>('espresso');

  const scrollToOrder = () => {
    document.getElementById('order-form-23')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#3b1506] text-white font-hind pb-20 md:pb-0">
      {onBack && (
        <div className="max-w-4xl mx-auto px-4 pt-4">
          <button
            type="button"
            onClick={onBack}
            className="text-xs font-semibold text-[#fbbf24] hover:text-white cursor-pointer py-1"
          >
            ← ফিরে যান
          </button>
        </div>
      )}
      {/* ১. ডিপ স্যাডল এসপ্রেসো ক্যানভাস — ছবি সবার আগে + কালার শেড সুইচার */}
      <section className="max-w-4xl mx-auto px-4 pt-8 pb-10 text-center">
        <div className="max-w-xl mx-auto mb-5">
          <img
            src={shade === 'espresso' ? WALLET_HERO : WALLET_CRAFT}
            alt="খাঁটি ফুল-গ্রেইন চামড়ার ওয়ালেট"
            className="w-full h-72 sm:h-96 object-cover rounded-2xl border border-[#d97706]/40 shadow-lg"
            referrerPolicy="no-referrer"
          />
          <div className="inline-flex mt-3 bg-[#240b03] border border-[#d97706]/40 rounded-[4px] p-1 gap-1">
            <button
              type="button"
              onClick={() => setShade('espresso')}
              className={`px-4 py-1.5 rounded-none text-xs font-bold cursor-pointer transition ${
                shade === 'espresso'
                  ? 'bg-[#d97706] text-[#240b03]'
                  : 'text-[#fde68a] hover:bg-white/5'
              }`}
            >
              ডার্ক এসপ্রেসো ভিউ
            </button>
            <button
              type="button"
              onClick={() => setShade('chestnut')}
              className={`px-4 py-1.5 rounded-none text-xs font-bold cursor-pointer transition ${
                shade === 'chestnut'
                  ? 'bg-[#d97706] text-[#240b03]'
                  : 'text-[#fde68a] hover:bg-white/5'
              }`}
            >
              ফ্ল্যাটলে ও স্টিচিং ভিউ
            </button>
          </div>
        </div>

        <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#fbbf24] mb-2">
          <Award className="w-4 h-4" />
          <span>১০০% খাঁটি গরুর চামড়া • গ্যারান্টেড কোয়ালিটি</span>
        </p>
        <h1 className="text-3xl sm:text-5xl font-bold leading-tight text-balance mb-4">{_ckCustomTitle || (<>
          যুগ পেরোলেও খোসা উঠবে না—শতভাগ খাঁটি ফুল-গ্রেইন চামড়ার প্রিমিয়াম ওয়ালেট
        </>)}</h1>
        <p className="text-base sm:text-lg text-[#fed7aa] max-w-2xl mx-auto leading-relaxed mb-7">
          রেক্সিনের ওয়ালেট কিনে কয়েক মাসেই ফেটে যাওয়ার দিন শেষ। আমাদের ঐতিহ্যবাহী কারিগরদের হাতে ডাবল স্টিচিংয়ে তৈরি ওয়ালেট প্রতিদিন ব্যবহারে আরও উজ্জ্বল ও নরম হয়।
        </p>

        <div className="flex flex-nowrap justify-center items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={scrollToOrder}
            className="font-headline bg-[#f59e0b] hover:bg-[#d97706] text-[#240b03] font-bold px-4 sm:px-7 py-3.5 rounded-none text-xs sm:text-base cursor-pointer transition whitespace-nowrap"
          >
            অর্ডার করুন — ৮৯০৳
          </button>
          <a
            href={_ckTelHref}
            className="border border-[#d97706]/50 hover:bg-white/10 text-white font-semibold px-3.5 sm:px-5 py-3.5 rounded-none text-xs sm:text-sm inline-flex items-center gap-1.5 transition whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-[#fbbf24] shrink-0" />
            <span className="tabular-nums">01700-000000</span>
          </a>
        </div>
      </section>

      {/* ২. ০১–০৪ হাজারীবাগ ক্র্যাফট ও ডিটেইল ছবি */}
      <section className="max-w-5xl mx-auto px-4 py-12 border-t border-[#d97706]/25">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <img
              src={_ckImg1 || _ckImg0 || WALLET_CRAFT}
              alt="ওয়ালেটের সেলাই ও চামড়ার সূক্ষ্ম কাজ"
              className="w-full rounded-2xl border border-[#d97706]/35 object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="lg:col-span-7 divide-y divide-[#d97706]/25">
            {LEATHER_CRAFTS.map((item) => (
              <div key={item.num} className="py-4 flex items-start gap-4">
                <span className="text-xl font-bold text-[#fbbf24] tabular-nums shrink-0">
                  {item.num}
                </span>
                <div>
                  <h2 className="text-lg font-bold text-white mb-1">{item.title}</h2>
                  <p className="text-sm text-[#fed7aa]/90 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ৩. অরিজিনালিটি ও ফায়ার-টেস্ট চ্যালেঞ্জ ব্যানার */}
      <section className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white text-[#3b1506] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <span className="w-11 h-11 rounded-full bg-[#fef3c7] text-[#b45309] flex items-center justify-center shrink-0">
              <Flame className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-xl font-bold mb-1">ফায়ার-টেস্ট ও ২ বছরের চামড়া গ্যারান্টি</h2>
              <p className="text-sm text-[#78350f] leading-relaxed">
                হাতে পেয়ে চামড়া আসল কিনা পরীক্ষা করে নিন। কৃত্রিম প্রমাণিত হলে ১ পয়সাও দিতে হবে না!
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#15803d] bg-[#dcfce7] px-3.5 py-2 rounded-[4px] shrink-0">
            <ShieldCheck className="w-4 h-4" />
            <span>১০০% ক্যাশ অন ডেলিভারি</span>
          </div>
        </div>
      </section>

      {/* ৪. পকেট কাঠামো ও উপহারের জন্য সেরা কেন */}
      <section className="max-w-5xl mx-auto px-4 py-10 border-t border-[#d97706]/25">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="border border-[#d97706]/35 bg-[#240b03]/70 rounded-[4px] p-6">
            <h3 className="text-lg font-bold text-[#fbbf24] mb-4">
              ভেতরের পকেট ও মাপের নিখুঁত হিসাব
            </h3>
            <div className="space-y-2.5 text-sm text-[#fed7aa]">
              <p className="flex justify-between border-b border-[#d97706]/20 pb-2">
                <span>দৈর্ঘ্য ও প্রস্থ</span>
                <strong className="text-white tabular-nums">৪.৫ × ৩.৫ ইঞ্চি</strong>
              </p>
              <p className="flex justify-between border-b border-[#d97706]/20 pb-2">
                <span>কার্ড হোল্ডার পকেট</span>
                <strong className="text-white">৬টি + ১টি স্বচ্ছ NID স্লট</strong>
              </p>
              <p className="flex justify-between border-b border-[#d97706]/20 pb-2">
                <span>টাকা রাখার চেম্বার</span>
                <strong className="text-white">২টি বড় + ১টি গোপন চেইন পকেট</strong>
              </p>
            </div>
          </div>

          <div className="border border-[#d97706]/35 bg-[#240b03]/70 rounded-[4px] p-6 space-y-3 text-sm text-[#fed7aa]">
            <h3 className="text-lg font-bold text-[#fbbf24]">ক্রেতাদের সরাসরি মন্তব্য</h3>
            <p className="italic leading-relaxed">
              “ভাইকে জন্মদিনে ওয়ালেট আর বেল্টের কম্বোটা গিফট করেছিলাম। চামড়ার ঘ্রাণ আর স্টিচিং দেখেই বোঝা যায় আসল হাজারীবাগের মাল।” — <strong className="not-italic text-white">তানহা তাসনিম, বনানী</strong>
            </p>
            <p className="italic leading-relaxed border-t border-[#d97706]/20 pt-3">
              “১ বছর হলো ব্যবহার করছি, উল্টো আরও সুন্দর গ্লোসি হয়েছে।” — <strong className="not-italic text-white">ইমরান হোসাইন, রাজশাহী</strong>
            </p>
          </div>
        </div>
      </section>

      {/* ৫. অর্ডার ফর্ম (OrderFormOne - brassGold, ১টি ওয়ালেট বনাম ওয়ালেট+বেল্ট কম্বো) */}
      <OrderFormOne
        sectionId="order-form-23"
        variant="brassGold"
        productName={_ckCustomTitle || "খাঁটি ফুল-গ্রেইন চামড়ার ওয়ালেট"}
        productPrice={_ckPrice || 890}
        productImage={_ckImg0 || WALLET_HERO}
        headerTitle={data?.checkoutHeading?.trim() || "লেদার ওয়ালেট অর্ডার করতে নিচের ফর্মটি পূরণ করুন"}
        packages={_ckCustomPkgs.length > 0 ? _ckCustomPkgs : [
          { id: '1-wallet', label: '১টি খাঁটি চামড়ার ওয়ালেট (বক্সসহ)', price: 890, regularPrice: 1350 },
          {
            id: 'wallet-belt-combo',
            label: 'ওয়ালেট + ম্যাচিং লেদার বেল্ট গিফট কম্বো',
            price: 1590,
            regularPrice: 2450,
            badge: 'সেরা গিফট সেট',
          },
        ]}
            onPlaceOrder={onPlaceOrder}
          />

      <LandingStickyBar
        priceText={_ckPrice ? `৳${_ckPrice}` : "৮৯০৳ (খাঁটি চামড়া)"}
        subText={_ckCustomTitle || "ফুল-গ্রেইন লেদার ওয়ালেট"}
        bgClass="bg-[#240b03]"
        btnClass="bg-[#f59e0b] text-[#240b03]"
        onOrderClick={scrollToOrder}
          phone={data?.whatsappNumber}
        />
    </div>
  );
}
