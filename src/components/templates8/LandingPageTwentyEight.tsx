import { useState } from 'react';
import type { DynamicTemplateProps } from './templateTypes';
import {
  ChevronDown,
  MessageSquare,
  Phone,
  ShieldCheck,
  Sparkles,
  Sun,
} from 'lucide-react';
import OrderFormOne from './OrderFormOne';
import LandingStickyBar from './LandingStickyBar';

const HONEY_NUTS_HERO = '/assets/templates8/images/honey_nuts_hero_1798819342708.jpg';
const HONEY_NUTS_OVERHEAD = '/assets/templates8/images/honey_nuts_overhead_1798819341244.jpg';

const INGREDIENT_CHIPS = [
  {
    id: 'almond-cashew',
    label: 'কাঠবাদাম ও কাজুবাদাম',
    ratio: 'প্রধান ক্রাঞ্চ উপাদান',
    benefit:
      'ভালো কোলেস্টেরল বাড়ায়, মস্তিষ্কের কর্মক্ষমতা উন্নত করে এবং প্রতিদিনের কাজের ক্লান্তি দূর করতে প্রাকৃতিক প্রোটিন জোগায়।',
  },
  {
    id: 'pistachio-walnut',
    label: 'পেস্তা ও আখরোট',
    ratio: 'ওমেগা-৩ সমৃদ্ধ',
    benefit:
      'হৃৎপিণ্ড ও স্মৃতিশক্তির জন্য দারুণ উপকারী। শরীরের ভেতরের প্রদাহ কমিয়ে রোগ প্রতিরোধ ক্ষমতা মজবুত রাখে।',
  },
  {
    id: 'dates-raisin',
    label: 'আজুয়া খেজুর ও কিসমিস',
    ratio: 'দ্রুত এনার্জি সোর্স',
    benefit:
      'আয়রন, পটাশিয়াম ও প্রাকৃতিক গ্লুকোজে ভরপুর—রক্তশূন্যতা কমাতে ও দিনের শুরুতে তাৎক্ষণিক শক্তি দিতে অতুলনীয়।',
  },
  {
    id: 'raw-honey',
    label: 'সুন্দরবনের চাকের মধু',
    ratio: 'খাঁটি প্রাকৃতিক বেজ',
    benefit:
      'কোনো চিনি বা সিরাপ নয়—১০০% খাঁটি প্রাকৃতিক মধুতে সব বাদাম সংরক্ষিত থাকে, ফলে মাসের পর মাস থাকে মুচমুচে ও তাজা।',
  },
  {
    id: 'black-seed',
    label: 'কালোজিরা ও চিয়া সিড',
    ratio: 'ইমিউনিটি বুস্টার',
    benefit:
      'মৌসুমি সর্দি-কাশি থেকে সুরক্ষা দেয় এবং হজমশক্তি স্বাভাবিক রেখে দীর্ঘক্ষণ পেট ভরা অনুভূতি দেয়।',
  },
] as const;

const CHAT_PROOFS = [
  {
    name: 'ইমরান হোসেন · মিরপুর',
    msg: 'ভাই জারটা খুলে দেখি বাদামগুলো একদম আস্ত আর ফ্রেশ, ভাঙাচোরা বা বাসি গন্ধ নাই। সকালে ১ চামচ করে খাচ্ছি, বেশ এনার্জি পাচ্ছি।',
  },
  {
    name: 'নাসরিন সুলতানা · উত্তরা',
    msg: 'বাচ্চাদের স্কুলের আগে আর আমার হাজব্যান্ডকে অফিসে যাওয়ার আগে ১ চামচ দিই। ২য় বার ১ কেজির জার অর্ডার করলাম।',
  },
  {
    name: 'কামরুল হাসান · চট্টগ্রাম',
    msg: 'মধুটা একদম ঘন আর খাঁটি। অন্য জায়গায় কিনে আগে পাতলা চিনির সিরাপ পেয়েছিলাম, কিন্তু আপনাদেরটা সত্যিই ভালো।',
  },
];

const FAQS = [
  {
    q: 'মধুতে বাদাম ভিজিয়ে রাখলে কি বাদাম নরম হয়ে যায়?',
    a: 'না, খাঁটি ও ঘন মধুতে পানির পরিমাণ খুব কম থাকে বলে বাদামগুলো দীর্ঘদিন মুচমুচে ও সুস্বাদু থাকে।',
  },
  {
    q: 'ডায়াবেটিস রোগীরা কি খেতে পারবেন?',
    a: 'ডায়াবেটিস রোগীদের ক্ষেত্রে চিকিৎসকের পরামর্শ অনুযায়ী সীমিত পরিমাণে গ্রহণ করা ভালো।',
  },
  {
    q: 'ফ্রিজে রাখার প্রয়োজন আছে কি?',
    a: 'না, শুষ্ক ও পরিষ্কার চামচ ব্যবহার করে ঘরের স্বাভাবিক তাপমাত্রাতেই ৬ মাস পর্যন্ত সংরক্ষণ করা যায়।',
  },
];

export default function LandingPageTwentyEight({ onBack, data, onPlaceOrder }: Partial<DynamicTemplateProps> & { onBack?: () => void }) {
  const _ckPhone = (data?.whatsappNumber || "").trim() || "01804983626";
  const _ckTelHref = `tel:${_ckPhone.replace(/[^\d+]/g, "") || "01804983626"}`;
  const _ckCustomTitle = (data?.productTitle || "").trim() && (data?.productTitle || "").trim() !== "আপনার পণ্য" ? (data?.productTitle || "").trim() : "";
  const _ckHasCustomPrice = Boolean(data && ((data.applyOffer !== false && Number(data.offerPrice) > 0) || (data.applyOffer === false && Number(data.regularPrice) > 0)));
  const _ckPrice = _ckHasCustomPrice ? Math.max(1, data?.applyOffer !== false ? Number(data?.offerPrice) : Number(data?.regularPrice)) : 0;
  const _ckImg0 = data?.productImages?.[0]?.trim() || "";
  const _ckImg1 = data?.productImages?.[1]?.trim() || "";
  const _ckImg2 = data?.productImages?.[2]?.trim() || "";
  const _ckCustomPkgs = Array.isArray(data?.customPackages) ? data!.customPackages.filter((p) => p && typeof p.name === "string" && p.name.trim()).map((p, i) => ({ id: `custom-pkg-${i + 1}`, label: p.name.trim(), price: Math.max(1, Number(p.price) || _ckPrice || 1), regularPrice: p.oldPrice && Number(p.oldPrice) > 0 ? Number(p.oldPrice) : undefined, badge: p.tag?.trim() || undefined })) : [];

  const [chipId, setChipId] = useState<(typeof INGREDIENT_CHIPS)[number]['id']>('almond-cashew');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeChip =
    INGREDIENT_CHIPS.find((c) => c.id === chipId) ?? INGREDIENT_CHIPS[0];

  const scrollToOrder = () => {
    document.getElementById('order-form-28')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#2c1317] text-[#fffbeb] font-hind pb-20 md:pb-0">
      {onBack && (
        <div className="max-w-5xl mx-auto px-4 pt-4">
          <button
            type="button"
            onClick={onBack}
            className="text-xs font-semibold text-[#fbbf24] hover:text-white cursor-pointer py-1 rounded-none"
          >
            ← ফিরে যান
          </button>
        </div>
      )}

      {/* ১. ফুল-উইথ অ্যাপেটাইজিং ফটো-ফার্স্ট হিরো ব্যানার */}
      <section className="max-w-5xl mx-auto px-4 pt-5 pb-12">
        <div className="relative overflow-hidden border border-[#f59e0b]/40">
          <img
            src={_ckImg0 || HONEY_NUTS_HERO}
            alt="সুন্দরবনের মধু ও ১০+ বাদাম-খেজুর এনার্জি হানি নাটস"
            className="w-full h-72 sm:h-[420px] object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#2c1317] to-transparent" />
        </div>

        <div className="text-center max-w-3xl mx-auto mt-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#fbbf24] mb-2">
            সুন্দরবনের খাঁটি মধু · ১০+ প্রিমিয়াম বাদাম ও খেজুরের সংমিশ্রণ
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold leading-tight text-balance mb-4">{_ckCustomTitle || (<>
            প্রতিদিন সকালে মাত্র ১ চামচ—সারাদিনের{' '}
            <span className="text-[#fbbf24]">প্রাকৃতিক শক্তি ও রোগ প্রতিরোধ ক্ষমতা!</span>
          </>)}</h1>
          <p className="text-base sm:text-lg text-[#fde68a]/90 leading-relaxed mb-6">
            কোনো চিনি বা প্রিজারভেটিভ নেই। আস্ত কাঠবাদাম, কাজু, পেস্তা, আখরোট, আজুয়া খেজুর, কালোজিরা ও সুন্দরবনের খাঁটি মধুতে তৈরি প্রিমিয়াম হানি নাটস।
          </p>

          <div className="flex flex-wrap items-baseline justify-center gap-3 mb-5">
            <span className="font-headline text-3xl sm:text-4xl font-bold text-[#fbbf24] tabular-nums">
              ৮৯০৳
            </span>
            <span className="text-lg text-[#d6b296] line-through tabular-nums">১,৩৫০৳</span>
            <span className="text-xs text-[#fef3c7]">· ৫০০ গ্রাম কাঁচের জার</span>
          </div>

          <div className="flex flex-nowrap items-center justify-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={scrollToOrder}
              className="font-headline bg-[#f59e0b] hover:bg-[#d97706] text-[#2c1317] font-bold px-4 sm:px-8 py-3.5 rounded-none text-xs sm:text-base cursor-pointer transition whitespace-nowrap min-h-[46px]"
            >
              অর্ডার করুন — ৮৯০৳
            </button>
            <a
              href={_ckTelHref}
              className="border border-[#fbbf24]/60 bg-[#3d1b20] hover:bg-[#4e2229] text-[#fbbf24] font-bold px-3.5 sm:px-5 py-3.5 rounded-none text-xs sm:text-sm inline-flex items-center gap-1.5 transition whitespace-nowrap min-h-[46px]"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span className="tabular-nums">01700-000000</span>
            </a>
          </div>
        </div>
      </section>

      {/* ২. ইন্টারঅ্যাক্টিভ ইনগ্রিডিয়েন্ট বাউল এক্সপ্লোরার */}
      <section className="max-w-5xl mx-auto px-4 py-12 border-t border-white/15">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <img
              src={_ckImg1 || _ckImg0 || HONEY_NUTS_OVERHEAD}
              alt="কাঠবাদাম, কাজু, পেস্তা, আখরোট, খেজুর ও খাঁটি মধু"
              className="w-full h-72 sm:h-80 object-cover border border-[#f59e0b]/35"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="lg:col-span-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#fbbf24] mb-3 text-balance">
              ভেতরের প্রতিটি উপাদানের পুষ্টিগুণ দেখুন
            </h2>
            <p className="text-sm text-[#fde68a]/80 mb-4">উপাদানে ক্লিক করে জানুন</p>

            <div className="flex flex-wrap gap-2 mb-5">
              {INGREDIENT_CHIPS.map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => setChipId(chip.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-bold cursor-pointer rounded-none transition ${
                    chip.id === chipId
                      ? 'bg-[#f59e0b] text-[#2c1317]'
                      : 'bg-[#3d1b20] border border-white/20 text-[#fef3c7] hover:border-[#fbbf24]'
                  }`}
                >
                  {chip.label}
                </button>
              ))}
            </div>

            <div className="bg-[#3d1b20] border border-[#f59e0b]/40 p-5">
              <p className="text-xs font-bold uppercase text-[#fbbf24] mb-1">
                {activeChip.ratio}
              </p>
              <h3 className="text-lg font-bold text-white mb-2">{activeChip.label}</h3>
              <p className="text-sm sm:text-base text-[#fef3c7]/90 leading-relaxed">
                {activeChip.benefit}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ৩. দৈনিক খাওয়ার সঠিক সময় স্ট্রিপ */}
      <section className="max-w-5xl mx-auto px-4 py-10 border-t border-white/15">
        <div className="flex items-center justify-center gap-2 text-[#fbbf24] mb-6">
          <Sun className="w-5 h-5" />
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            কখন খাবেন আমাদের হানি নাটস?
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { t: 'সকালে খালি পেটে', d: '১ টেবিল চামচ বাদাম ও মধু খেলে সারাদিনের ক্লান্তি ও দুর্বলতা দূর হয়।' },
            { t: 'অফিস বা পড়ার মাঝে', d: 'বাইরের অস্বাস্থ্যকর ভাজাপোড়ার বদলে ১ চামচ স্বাস্থ্যকর ও সুস্বাদু নাস্তা।' },
            { t: 'ব্যায়াম বা ইফতারে', d: 'শরীরের ক্ষয় পূরণ ও দ্রুত শক্তি জোগাতে প্রাকৃতিক প্রোটিন ও গ্লুকোজ।' },
          ].map((s) => (
            <div key={s.t} className="border-t-2 border-[#f59e0b] pt-4">
              <h3 className="text-lg font-bold text-[#fbbf24] mb-1.5">{s.t}</h3>
              <p className="text-sm text-[#fde68a]/90 leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ৪. ৪-কলাম কাদের জন্য সেরা */}
      <section className="max-w-5xl mx-auto px-4 py-10 border-t border-white/15">
        <h2 className="text-2xl font-bold text-center text-[#fbbf24] mb-6">
          পরিবারের সবার জন্য উপকারী সুপারফুড
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { t: 'কর্মজীবী ও যুবক', d: 'দীর্ঘ পরিশ্রমের পর শারীরিক শক্তি ও উদ্যম ধরে রাখে' },
            { t: 'শিক্ষার্থী ও বাচ্চা', d: 'স্মৃতিশক্তি ও মনোযোগ বাড়াতে প্রতিদিনের আদর্শ পুষ্টি' },
            { t: 'নতুন ও প্রসূতি মা', d: 'প্রাকৃতিক আয়রন ও স্বাস্থ্যকর ফ্যাটে দুর্বলতা কমায়' },
            { t: 'বয়স্ক বাবা-মা', d: 'হজমে সহায়ক এবং হাড় ও হৃদপিণ্ডের সুরক্ষায় কার্যকর' },
          ].map((item) => (
            <div key={item.t} className="bg-[#3d1b20] border border-white/15 p-4">
              <h3 className="font-bold text-white text-base mb-1">{item.t}</h3>
              <p className="text-xs sm:text-sm text-[#fde68a]/85 leading-relaxed">{item.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ৫. ৩টি কাস্টমার ইনবক্স ফিডব্যাক */}
      <section className="max-w-5xl mx-auto px-4 py-10 border-t border-white/15">
        <h2 className="text-2xl font-bold text-center text-white mb-6">
          ক্রেতাদের সরাসরি ইনবক্স মতামত
        </h2>
        <div className="grid md:grid-cols-3 gap-5">
          {CHAT_PROOFS.map((c) => (
            <div key={c.name} className="bg-white text-[#1f2937] p-5 shadow-sm">
              <p className="font-bold text-sm text-[#9f1239] pb-2 mb-3 border-b border-gray-100 flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 shrink-0" />
                <span>{c.name}</span>
              </p>
              <p className="text-sm text-gray-700 leading-relaxed">{c.msg}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-6 text-xs sm:text-sm text-[#fde68a]">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#fbbf24]" />
            আস্ত ও ফ্রেশ বাছাইকৃত বাদাম
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#fbbf24]" />
            হাতে খুলে দেখে তারপর মূল্য পরিশোধ
          </span>
        </div>
      </section>

      {/* ৬. হেয়ারলাইন FAQ */}
      <section className="max-w-3xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold text-center text-white mb-6">সাধারণ প্রশ্ন ও উত্তর</h2>
        <div className="divide-y divide-white/15 border-y border-white/15">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full py-4 flex items-center justify-between gap-4 text-left font-bold text-base cursor-pointer rounded-none"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-[#fbbf24] transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="pb-4 text-sm text-[#fde68a]/90 leading-relaxed">{item.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ৭. অর্ডার ফর্ম (OrderFormOne - rosewood) */}
      <OrderFormOne
        sectionId="order-form-28"
        variant="rosewood"
        productName={_ckCustomTitle || "সুন্দরবনের মধু ও ১০+ বাদাম-খেজুর হানি নাটস"}
        productPrice={_ckPrice || 890}
        productImage={_ckImg0 || HONEY_NUTS_HERO}
        headerTitle={data?.checkoutHeading?.trim() || "হানি নাটস অর্ডার করতে নিচের ফর্মটি পূরণ করুন"}
        packages={_ckCustomPkgs.length > 0 ? _ckCustomPkgs : [
          { id: '500g', label: '৫০০ গ্রাম কাঁচের জার', price: 890, regularPrice: 1350 },
          {
            id: '1kg',
            label: '১ কেজি ফ্যামিলি জার',
            price: 1690,
            regularPrice: 2700,
            badge: '৯০৳ সাশ্রয় ও সেরা অফার',
          },
        ]}
            onPlaceOrder={onPlaceOrder}
          />

      <LandingStickyBar
        priceText={_ckPrice ? `৳${_ckPrice}` : "৮৯০৳ (৫০০ গ্রাম)"}
        subText={_ckCustomTitle || "সুন্দরবনের মধু ও হানি নাটস"}
        bgClass="bg-[#210d10]"
        btnClass="bg-[#f59e0b] text-[#2c1317]"
        onOrderClick={scrollToOrder}
          phone={data?.whatsappNumber}
        />
    </div>
  );
}
