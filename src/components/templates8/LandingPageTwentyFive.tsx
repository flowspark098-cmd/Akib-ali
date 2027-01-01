import { useState } from 'react';
import type { DynamicTemplateProps } from './templateTypes';
import { ChevronDown, Crown, Droplets, Gift, Phone, ShieldCheck, Watch } from 'lucide-react';
import OrderFormOne from './OrderFormOne';
import LandingStickyBar from './LandingStickyBar';

const WATCH_HERO = '/assets/templates8/images/watch_hero_chronograph_1798817136196.jpg';
const WATCH_GIFTBOX = '/assets/templates8/images/watch_box_gift_1798817139215.jpg';

const HOROLOGY_SPECS = [
  {
    icon: ShieldCheck,
    title: 'স্যাফায়ার-কোটেড স্ক্র্যাচ-প্রুফ গ্লাস',
    detail: 'চাবি বা শক্ত কিছুর ঘর্ষণেও কাঁচ সহজে দাগ পড়ে না—দীর্ঘদিন থাকে নতুনের মতো ঝকঝকে।',
  },
  {
    icon: Watch,
    title: 'জাপানিজ কোয়ার্টজ মুভমেন্ট',
    detail: 'সক্রিয় ক্রোনোগ্রাফ সাব-ডায়াল ও ডেট উইন্ডোসহ নিখুঁত সময় গণনার নিশ্চয়তা।',
  },
  {
    icon: Droplets,
    title: '৩ এ.টি.এম ওয়াটার রেজিস্ট্যান্ট',
    detail: 'অজু, হাত ধোয়া বা হঠাৎ বৃষ্টির পানিতে ঘড়ি নষ্ট হওয়ার কোনো দুশ্চিন্তা নেই।',
  },
];

const WATCH_FAQS = [
  {
    q: 'ভেতরের ছোট ডায়াল ও বাটনগুলো কি সত্যিই কাজ করে?',
    a: 'হ্যাঁ, প্রতিটি রিস্টওয়াচে সক্রিয় ক্রোনোগ্রাফ স্টপওয়াচ এবং তারিখ দেখার ডায়াল রয়েছে।',
  },
  {
    q: 'ব্রেসলেটের সাইজ বড় হলে কি ছোট করা যাবে?',
    a: 'অবশ্যই, যেকোনো ঘড়ির দোকানে বা সাথে থাকা পিন দিয়ে আপনার কব্জির মাপ অনুযায়ী লিংক খুলে ছোট করা যায়। ডুয়াল-স্ট্র্যাপ এডিশনে ফ্রি চামড়ার বেল্টও থাকছে।',
  },
  {
    q: 'রঙ কি ঘামে বা পানিতে উঠে যায়?',
    a: '৩১৬-গ্রেড স্টেইনলেস স্টিলের ওপর আইপি ভ্যাকুয়াম কোটিং ব্যবহার করা হয়েছে, তাই সাধারণ ব্যবহারে রঙ নষ্ট হয় না।',
  },
];

export default function LandingPageTwentyFive({ onBack, data, onPlaceOrder }: Partial<DynamicTemplateProps> & { onBack?: () => void }) {
  const _ckPhone = (data?.whatsappNumber || "").trim() || "01804983626";
  const _ckTelHref = `tel:${_ckPhone.replace(/[^\d+]/g, "") || "01804983626"}`;
  const _ckCustomTitle = (data?.productTitle || "").trim() && (data?.productTitle || "").trim() !== "আপনার পণ্য" ? (data?.productTitle || "").trim() : "";
  const _ckHasCustomPrice = Boolean(data && ((data.applyOffer !== false && Number(data.offerPrice) > 0) || (data.applyOffer === false && Number(data.regularPrice) > 0)));
  const _ckPrice = _ckHasCustomPrice ? Math.max(1, data?.applyOffer !== false ? Number(data?.offerPrice) : Number(data?.regularPrice)) : 0;
  const _ckImg0 = data?.productImages?.[0]?.trim() || "";
  const _ckImg1 = data?.productImages?.[1]?.trim() || "";
  const _ckImg2 = data?.productImages?.[2]?.trim() || "";
  const _ckCustomPkgs = Array.isArray(data?.customPackages) ? data!.customPackages.filter((p) => p && typeof p.name === "string" && p.name.trim()).map((p, i) => ({ id: `custom-pkg-${i + 1}`, label: p.name.trim(), price: Math.max(1, Number(p.price) || _ckPrice || 1), regularPrice: p.oldPrice && Number(p.oldPrice) > 0 ? Number(p.oldPrice) : undefined, badge: p.tag?.trim() || undefined })) : [];

  const [boxTab, setBoxTab] = useState<'giftbox' | 'dualstrap'>('giftbox');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const scrollToOrder = () => {
    document.getElementById('order-form-25')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0c1427] text-white font-hind pb-20 md:pb-0">
      {onBack && (
        <div className="max-w-5xl mx-auto px-4 pt-4">
          <button
            type="button"
            onClick={onBack}
            className="text-xs font-semibold text-[#facc15] hover:text-white cursor-pointer py-1"
          >
            ← ফিরে যান
          </button>
        </div>
      )}
      {/* ১. ড্রামাটিক লাক্সারি স্যাফায়ার স্প্লিট হিরো */}
      <section className="max-w-5xl mx-auto px-4 pt-10 pb-12">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <img
              src={_ckImg0 || WATCH_HERO}
              alt="রয়্যাল স্যাফায়ার ক্রোনোগ্রাফ রিস্টওয়াচ"
              className="w-full rounded-2xl border border-[#eab308]/35 shadow-xl object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#facc15] mb-3">
              <Crown className="w-4 h-4" />
              <span>লাক্সারি টাইমপিস • ভেলভেট গিফট বক্সসহ</span>
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold leading-tight text-balance mb-4">{_ckCustomTitle || (<>
              কব্জিতে আভিজাত্যের ছোঁয়া—রয়্যাল স্যাফায়ার ক্রোনোগ্রাফ রিস্টওয়াচ
            </>)}</h1>
            <p className="text-base text-[#cbd5e1] leading-relaxed mb-6">
              অফিস মিটিং, বিয়ের অনুষ্ঠান কিংবা প্রিয়জনকে স্মরণীয় উপহার—৩১৬ স্টেইনলেস স্টিল বডি ও সূক্ষ্ম ক্রোনোগ্রাফ ডায়াল আপনার ব্যক্তিত্বে যোগ করবে অনন্য আভিজাত্য।
            </p>

            <div className="flex flex-wrap items-baseline gap-4 mb-6">
              <span className="font-headline text-3xl sm:text-4xl font-bold text-[#facc15] tabular-nums">
                ১,৮৯০৳
              </span>
              <span className="text-lg text-[#64748b] line-through tabular-nums">২,৯৫০৳</span>
            </div>

            <div className="flex flex-nowrap items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={scrollToOrder}
                className="font-headline bg-[#eab308] hover:bg-[#ca8a04] text-[#0c1427] font-bold px-4 sm:px-7 py-3.5 rounded-none text-xs sm:text-base cursor-pointer transition whitespace-nowrap"
              >
                অর্ডার করুন — ১,৮৯০৳
              </button>
              <a
                href={_ckTelHref}
                className="border border-white/20 hover:bg-white/10 text-white font-semibold px-3.5 sm:px-5 py-3.5 rounded-none text-xs sm:text-sm inline-flex items-center gap-1.5 transition whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#facc15] shrink-0" />
                <span className="tabular-nums">01700-000000</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ২. ওভারসাইজড ভেলভেট গিফট বক্স ও এক্সট্রা লেদার স্ট্র্যাপ শোকেস */}
      <section className="max-w-5xl mx-auto px-4 py-12 border-t border-white/10">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <img
              src={_ckImg1 || _ckImg0 || WATCH_GIFTBOX}
              alt="ভেলভেট গিফট বক্স ও অতিরিক্ত লেদার স্ট্র্যাপ"
              className="w-full h-72 sm:h-96 object-cover rounded-2xl border border-[#eab308]/30"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-[#facc15] mb-2">
              <Gift className="w-4 h-4" />
              <span>বক্সের ভেতরে যা যা পাচ্ছেন</span>
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-balance">
              উপহারের জন্য প্রস্তুত ভেলভেট প্রোটেক্টিভ বক্স
            </h2>

            <div className="flex gap-2 mb-5">
              <button
                type="button"
                onClick={() => setBoxTab('giftbox')}
                className={`px-4 py-2 rounded-none text-xs font-bold cursor-pointer transition ${
                  boxTab === 'giftbox'
                    ? 'bg-[#eab308] text-[#0c1427]'
                    : 'bg-white/10 text-white hover:bg-white/15'
                }`}
              >
                স্ট্যান্ডার্ড বক্স
              </button>
              <button
                type="button"
                onClick={() => setBoxTab('dualstrap')}
                className={`px-4 py-2 rounded-none text-xs font-bold cursor-pointer transition ${
                  boxTab === 'dualstrap'
                    ? 'bg-[#eab308] text-[#0c1427]'
                    : 'bg-white/10 text-white hover:bg-white/15'
                }`}
              >
                ডুয়াল-স্ট্র্যাপ এডিশন
              </button>
            </div>

            {boxTab === 'giftbox' ? (
              <div className="bg-white/6 border border-white/15 rounded-xl p-5 text-sm text-[#e2e8f0] leading-relaxed">
                <p className="font-bold text-white mb-2">১টি স্টিল ব্রেসলেট রিস্টওয়াচ — ১,৮৯০৳</p>
                <p>
                  পাচ্ছেন নরম কুশনসহ প্রিমিয়াম ভেলভেট গিফট বক্স, মাইক্রোফাইবার ক্লিনিং ক্লথ এবং অফিসিয়াল ওয়ারেন্টি কার্ড।
                </p>
              </div>
            ) : (
              <div className="bg-white/6 border border-[#eab308]/40 rounded-xl p-5 text-sm text-[#fef08a] leading-relaxed">
                <p className="font-bold text-white mb-2">
                  স্টিল + অতিরিক্ত লেদার স্ট্র্যাপ কম্বো — ২,২৯০৳
                </p>
                <p className="text-[#e2e8f0]">
                  ফরমাল পোশাকে স্টিল চেইন ও ক্যাজুয়াল পোশাকে চামড়ার বেল্ট—মাত্র ১ মিনিটেই স্ট্র্যাপ বদলে ২টি ঘড়ির লুক উপভোগ করুন!
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ৩. ৩-কলাম হরোলজি স্পেক কার্ড */}
      <section className="max-w-5xl mx-auto px-4 py-10">
        <div className="grid md:grid-cols-3 gap-5">
          {HOROLOGY_SPECS.map((spec) => {
            const Icon = spec.icon;
            return (
              <div
                key={spec.title}
                className="border border-white/15 bg-white/5 rounded-2xl p-6"
              >
                <Icon className="w-7 h-7 text-[#facc15] mb-3" />
                <h3 className="text-lg font-bold text-white mb-2">{spec.title}</h3>
                <p className="text-sm text-[#cbd5e1] leading-relaxed">{spec.detail}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ৪. কোন পোশাকে ও আয়োজনে মানাবে + ক্রেতা মন্তব্য */}
      <section className="max-w-5xl mx-auto px-4 py-10 border-t border-white/10">
        <h2 className="text-2xl font-bold text-center mb-6">পোশাক ও আয়োজনে মানানসই</h2>
        <div className="grid sm:grid-cols-4 gap-4 mb-8 text-sm">
          {[
            { t: 'অফিস ও ব্লেজার', d: 'নীল ডায়াল ও স্টিল চেইন আনে কর্পোরেট গাম্ভীর্য' },
            { t: 'পাঞ্জাবি ও উৎসব', d: 'বিয়ে, ঈদ বা জুমাতে কব্জিতে আলাদা আভিজাত্য' },
            { t: 'ক্যাজুয়াল ও ডিনার', d: 'ডুয়াল লেদার স্ট্র্যাপে বদলে নিন একদম নতুন লুক' },
            { t: 'অবিস্মরণীয় উপহার', d: 'বর, বাবা বা প্রিয়জনের জন্য ভেলভেট গিফট বক্স' },
          ].map((occ) => (
            <div key={occ.t} className="bg-white/5 border border-white/15 rounded-[4px] p-4">
              <h3 className="font-bold text-[#facc15] mb-1">{occ.t}</h3>
              <p className="text-xs text-[#cbd5e1] leading-relaxed">{occ.d}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-5 border-t border-white/10 pt-6 text-sm text-[#e2e8f0]">
          <blockquote className="italic">
            “বিয়ের উপহার হিসেবে ডুয়াল-স্ট্র্যাপ এডিশনটা নিয়েছিলাম। ভেলভেট বক্স আর ডায়ালের ফিনিশিং আসলেই অসাধারণ।” — <strong className="not-italic text-[#facc15]">সৌরভ মজুমদার, ধানমন্ডি</strong>
          </blockquote>
          <blockquote className="italic">
            “ওজন ও হাতের গ্রিপটা খুব প্রিমিয়াম লাগে, অজুর পানিতে ভিজলেও ভেতরে বাষ্প জমে না।” — <strong className="not-italic text-[#facc15]">নাজমুল করিম, সিলেট</strong>
          </blockquote>
        </div>
      </section>

      {/* ৫. হেয়ারলাইন FAQ */}
      <section className="max-w-3xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold text-center mb-6">ক্রেতাদের সাধারণ জিজ্ঞাসা</h2>
        <div className="divide-y divide-white/15 border-y border-white/15">
          {WATCH_FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full py-4 flex items-center justify-between gap-4 text-left font-semibold text-base cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-[#facc15] transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="pb-4 text-sm text-[#cbd5e1] leading-relaxed">{item.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ৫. অর্ডার ফর্ম (OrderFormOne - charcoal, ডুয়াল-স্ট্র্যাপ এডিশন প্যাকেজসহ) */}
      <OrderFormOne
        sectionId="order-form-25"
        variant="charcoal"
        productName={_ckCustomTitle || "রয়্যাল স্যাফায়ার ক্রোনোগ্রাফ রিস্টওয়াচ"}
        productPrice={_ckPrice || 1890}
        productImage={_ckImg0 || WATCH_HERO}
        headerTitle={data?.checkoutHeading?.trim() || "ঘড়িটি অর্ডার করতে নিচের ফর্মটি পূরণ করুন"}
        packages={_ckCustomPkgs.length > 0 ? _ckCustomPkgs : [
          { id: 'steel-watch', label: 'স্টিল ব্রেসলেট ওয়াচ + ভেলভেট বক্স', price: 1890, regularPrice: 2950 },
          {
            id: 'dual-strap-gift',
            label: 'ডুয়াল-স্ট্র্যাপ গিফট এডিশন (স্টিল + লেদার স্ট্র্যাপ)',
            price: 2290,
            regularPrice: 3600,
            badge: 'সেরা গিফট',
          },
        ]}
            onPlaceOrder={onPlaceOrder}
          />

      <LandingStickyBar
        priceText={_ckPrice ? `৳${_ckPrice}` : "১,৮৯০৳ (ভেলভেট বক্স)"}
        subText={_ckCustomTitle || "রয়্যাল স্যাফায়ার ক্রোনোগ্রাফ ওয়াচ"}
        bgClass="bg-[#09101f]"
        btnClass="bg-[#eab308] text-[#0c1427]"
        onOrderClick={scrollToOrder}
          phone={data?.whatsappNumber}
        />
    </div>
  );
}
