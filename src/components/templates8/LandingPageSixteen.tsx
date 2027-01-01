import { useState } from 'react';
import type { DynamicTemplateProps } from './templateTypes';
import { ChevronDown, Moon, Sparkles, Phone } from 'lucide-react';
import OrderFormThree from './OrderFormThree';
import LandingStickyBar from './LandingStickyBar';

const CREAM_HERO = '/assets/templates8/images/night_cream_hero_1798801110199.jpg';
const CREAM_TEXTURE = '/assets/templates8/images/night_cream_texture_1798801110369.jpg';

const SKIN_CONCERNS = [
  {
    id: 'mesta',
    label: 'মেস্তা ও রোদে পোড়া দাগ',
    headline: 'রাতের গভীরে মেলানিনের অতিরিক্ত জমে থাকা কমায়',
    advice:
      'জাফরান ও আরবুটিনের ভেষজ নির্যাস ঘুমন্ত অবস্থায় ত্বকের পুরোনো মেস্তা ও কালচে ছোপ ধীরে ধীরে হালকা করে, কোনো র‍্যাশ ছাড়াই।',
  },
  {
    id: 'dark',
    label: 'চোখের নিচের কালো দাগ',
    headline: 'ক্লান্ত চোখের চারপাশে সতেজতা ফিরিয়ে আনে',
    advice:
      'হালকা বাদাম তেল ও ভিটামিন-ই সমৃদ্ধ ক্রিমটি চোখের নিচে মৃদু হাতে লাগালে ফোলাভাব ও কালচে দাগ দ্রুত কমতে শুরু করে।',
  },
  {
    id: 'dry',
    label: 'রুক্ষ ও প্রাণহীন ত্বক',
    headline: 'সকালে ঘুম থেকে উঠেই অনুভব করুন নরম কোমল ত্বক',
    advice:
      'অ্যালোভেরা ও শিয়া বাটার সারারাত ত্বকের আর্দ্রতা ধরে রাখে, ফলে সকালে ত্বক দেখায় সতেজ ও টানটান।',
  },
] as const;

const NIGHT_RITUAL = [
  {
    step: 'ধাপ ১',
    title: 'মুখ পরিষ্কার করুন',
    detail: 'রাতে ঘুমানোর আগে মৃদু ফেসওয়াশ দিয়ে মুখ ধুয়ে নরম তোয়ালে দিয়ে মুছে নিন।',
  },
  {
    step: 'ধাপ ২',
    title: 'অল্প পরিমাণ ক্রিম লাগান',
    detail: 'মটরদানার সমান ক্রিম নিয়ে পুরো মুখে ও গলায় আলতো করে উপরে দিকে মালিশ করুন।',
  },
  {
    step: 'ধাপ ৩',
    title: 'সারারাত কাজ করতে দিন',
    detail: 'ক্রিমটি চিটচিটে নয়—দ্রুত ত্বকে মিশে গিয়ে ৬ থেকে ৮ ঘণ্টা মেরামতের কাজ করে।',
  },
];

const FAQS = [
  {
    q: 'এই নাইট ক্রিমে কি কোনো ব্লিচ বা ক্ষতিকর মার্কারি আছে?',
    a: 'একদমই না। এটি জাফরান, যষ্টিমধু, বাদাম তেল ও ভিটামিন-ই দিয়ে তৈরি স্কিন-সেফ হার্বাল ক্রিম। ব্যবহার বন্ধ করলেও ত্বক কালো হয় না।',
  },
  {
    q: 'কত দিন ব্যবহার করলে ফল বোঝা যায়?',
    a: 'প্রথম ২ সপ্তাহের মধ্যেই ত্বকের রুক্ষতা কমে কোমল ভাব আসে এবং নিয়মিত ৩–৪ সপ্তাহ ব্যবহারে দাগ ও কালচে ভাব পরিষ্কারভাবে হালকা হতে থাকে।',
  },
  {
    q: 'তৈলাক্ত ত্বকে কি ব্রণ ওঠার ভয় আছে?',
    a: 'না, এর নন-গ্রেসি বাটার-হুইপড টেক্সচার মুখের লোমকূপ বন্ধ করে না।',
  },
];

export default function LandingPageSixteen({ onBack, data, onPlaceOrder }: Partial<DynamicTemplateProps> & { onBack?: () => void }) {
  const _ckPhone = (data?.whatsappNumber || "").trim() || "01804983626";
  const _ckTelHref = `tel:${_ckPhone.replace(/[^\d+]/g, "") || "01804983626"}`;
  const _ckCustomTitle = (data?.productTitle || "").trim() && (data?.productTitle || "").trim() !== "আপনার পণ্য" ? (data?.productTitle || "").trim() : "";
  const _ckHasCustomPrice = Boolean(data && ((data.applyOffer !== false && Number(data.offerPrice) > 0) || (data.applyOffer === false && Number(data.regularPrice) > 0)));
  const _ckPrice = _ckHasCustomPrice ? Math.max(1, data?.applyOffer !== false ? Number(data?.offerPrice) : Number(data?.regularPrice)) : 0;
  const _ckImg0 = data?.productImages?.[0]?.trim() || "";
  const _ckImg1 = data?.productImages?.[1]?.trim() || "";
  const _ckImg2 = data?.productImages?.[2]?.trim() || "";
  const _ckCustomPkgs = Array.isArray(data?.customPackages) ? data!.customPackages.filter((p) => p && typeof p.name === "string" && p.name.trim()).map((p, i) => ({ id: `custom-pkg-${i + 1}`, label: p.name.trim(), price: Math.max(1, Number(p.price) || _ckPrice || 1), regularPrice: p.oldPrice && Number(p.oldPrice) > 0 ? Number(p.oldPrice) : undefined, badge: p.tag?.trim() || undefined })) : [];

  const [showTexture, setShowTexture] = useState(false);
  const [concernId, setConcernId] = useState<'mesta' | 'dark' | 'dry'>('mesta');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const selectedConcern = SKIN_CONCERNS.find((c) => c.id === concernId) ?? SKIN_CONCERNS[0];

  const scrollToOrder = () => {
    document.getElementById('order-form-16')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#2e1065] text-white font-hind pb-20 md:pb-0">
      {onBack && (
        <div className="max-w-4xl mx-auto px-4 pt-4">
          <button
            type="button"
            onClick={onBack}
            className="text-xs font-semibold text-[#e9d5ff]/80 hover:text-white cursor-pointer py-1"
          >
            ← ফিরে যান
          </button>
        </div>
      )}
      {/* ১. ছবি সবার আগে + টেক্সচার প্রিভিউ বাটন */}
      <section className="max-w-4xl mx-auto px-4 pt-8 pb-10">
        <div className="max-w-xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#1e0b42]">
            <img
              src={showTexture ? CREAM_TEXTURE : CREAM_HERO}
              alt="স্কিন-সেফ হার্বাল নাইট রিপেয়ার ক্রিম"
              className="w-full h-72 sm:h-96 object-cover"
              referrerPolicy="no-referrer"
            />
            <button
              type="button"
              onClick={() => setShowTexture((prev) => !prev)}
              className="absolute bottom-3 right-3 bg-[#1e0b42]/85 hover:bg-[#1e0b42] border border-white/25 text-white text-xs font-semibold px-3.5 py-2 rounded-none cursor-pointer transition"
            >
              {showTexture ? 'জার ছবি দেখুন' : 'ক্রিমের টেক্সচার দেখুন'}
            </button>
          </div>
        </div>

        <div className="text-center max-w-2xl mx-auto mt-7">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#e9d5ff] mb-2">
            <Moon className="w-3.5 h-3.5" />
            <span>রাতের নিবিড় ত্বক পরিচর্যা • ৫০ গ্রাম জার</span>
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight text-balance mb-3">{_ckCustomTitle || (<>
            ঘুমন্ত অবস্থায় ত্বক মেরামত করে—সকালে দেয় সতেজ ও উজ্জ্বল আভা
          </>)}</h1>
          <p className="text-base text-[#ddd6fe] leading-relaxed mb-6">
            কোনো কেমিক্যাল ব্লিচ নয়; জাফরান, আরবুটিন ও যষ্টিমধুর প্রাকৃতিক মিশ্রণে তৈরি স্কিন-সেফ হার্বাল নাইট রিপেয়ার ক্রিম।
          </p>
          <div className="flex flex-nowrap justify-center items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={scrollToOrder}
              className="font-headline bg-[#f5d0fe] hover:bg-white text-[#2e1065] font-bold px-4 sm:px-7 py-3.5 rounded-none text-xs sm:text-base cursor-pointer transition whitespace-nowrap"
            >
              অর্ডার করুন — ৭৯০৳
            </button>
            <a
              href={_ckTelHref}
              className="border border-white/25 hover:bg-white/10 text-white font-semibold px-3.5 sm:px-5 py-3.5 rounded-none text-xs sm:text-sm inline-flex items-center gap-1.5 transition whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#f5d0fe] shrink-0" />
              <span className="tabular-nums">01700-000000</span>
            </a>
          </div>
        </div>
      </section>

      {/* ২. ইন্টারঅ্যাক্টিভ স্কিন কনসার্ন ফিল্টার চিপস */}
      <section className="max-w-4xl mx-auto px-4 py-10 border-t border-white/10">
        <h2 className="text-2xl font-bold text-center mb-5 text-balance">
          আপনার ত্বকের মূল সমস্যা কোনটি? ক্লিক করে জানুন
        </h2>
        <div className="flex flex-wrap justify-center gap-2.5 mb-6">
          {SKIN_CONCERNS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setConcernId(c.id)}
              className={`px-4 py-2.5 rounded-none text-sm font-semibold cursor-pointer transition ${
                c.id === concernId
                  ? 'bg-[#f5d0fe] text-[#2e1065]'
                  : 'bg-white/10 text-[#ede9fe] hover:bg-white/15'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="bg-white/8 border border-white/15 rounded-2xl p-6 sm:p-8 text-center max-w-2xl mx-auto">
          <Sparkles className="w-6 h-6 text-[#f5d0fe] mx-auto mb-2" />
          <h3 className="text-xl font-bold text-white mb-2">{selectedConcern.headline}</h3>
          <p className="text-sm sm:text-base text-[#e9d5ff] leading-relaxed">
            {selectedConcern.advice}
          </p>
        </div>
      </section>

      {/* ৩. রাতের ৩-ধাপ ব্যবহার বিধি (ক্লিন হরাইজন্টাল স্ট্রিপ) */}
      <section className="max-w-4xl mx-auto px-4 py-10 border-t border-white/10">
        <h2 className="text-2xl font-bold text-center mb-8">সঠিক ব্যবহারের সহজ ৩ ধাপ</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {NIGHT_RITUAL.map((r) => (
            <div key={r.step} className="border-t-2 border-[#c084fc] pt-4">
              <p className="text-xs font-bold text-[#f0abfc] uppercase mb-1">{r.step}</p>
              <h3 className="text-lg font-bold mb-1.5">{r.title}</h3>
              <p className="text-sm text-[#ddd6fe] leading-relaxed">{r.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ৪. ৪টি মূল ভেষজ উপাদান + সাধারণ ব্লিচ ক্রিমের সাথে পার্থক্য */}
      <section className="max-w-4xl mx-auto px-4 py-10 border-t border-white/10">
        <h2 className="text-2xl font-bold text-center mb-6">ভেতরের মূল ৪ ভেষজ উপাদান</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { name: 'কাশ্মীরি জাফরান', role: 'প্রাকৃতিক উজ্জ্বলতা ফিরিয়ে আনে' },
            { name: 'যষ্টিমধু নির্যাস', role: 'পুরোনো মেস্তা ও রোদে পোড়া দাগ কমায়' },
            { name: 'বাদাম ও ভিটামিন-ই', role: 'বলিরেখা প্রতিরোধ ও গভীর পুষ্টি জোগায়' },
            { name: 'অ্যালোভেরা ও শিয়া বাটার', role: 'সারারাত ত্বক রাখে কোমল ও প্রাণবন্ত' },
          ].map((ing) => (
            <div key={ing.name} className="bg-white/6 border border-white/15 rounded-[4px] p-4">
              <h3 className="font-bold text-[#f5d0fe] text-base mb-1">{ing.name}</h3>
              <p className="text-xs sm:text-sm text-[#e9d5ff]">{ing.role}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-4 bg-[#1e0b42] border border-white/15 rounded-[4px] p-5 text-sm">
          <div>
            <p className="font-bold text-[#f5d0fe] mb-2">আমাদের স্কিন-সেফ হার্বাল ক্রিম:</p>
            <p className="text-[#e9d5ff] leading-relaxed">
              ধীরে ধীরে ভেতর থেকে ত্বক সুস্থ করে, ব্যবহার বন্ধ করলেও ত্বক পাতলা বা কালো হয় না।
            </p>
          </div>
          <div className="border-t md:border-t-0 md:border-l border-white/15 pt-3 md:pt-0 md:pl-4">
            <p className="font-bold text-rose-300 mb-2">বাজারের স্টেরয়েড ও ব্লিচ ক্রিম:</p>
            <p className="text-[#cbd5e1] leading-relaxed">
              সাময়িক সাদা দেখালেও ত্বকের চামড়া পাতলা করে লালচে র‍্যাশ ও স্থায়ী ক্ষতি করে।
            </p>
          </div>
        </div>
      </section>

      {/* ৫. হেয়ারলাইন FAQ অ্যাকর্ডিয়ন সরাসরি ডিপ ইন্ডিগো ক্যানভাসে */}
      <section className="max-w-3xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold text-center mb-6">সাধারণ প্রশ্ন ও উত্তর</h2>
        <div className="divide-y divide-white/15 border-y border-white/15">
          {FAQS.map((item, idx) => {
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
                    className={`w-5 h-5 shrink-0 text-[#f0abfc] transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="pb-4 text-sm text-[#e9d5ff] leading-relaxed">{item.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ৫. অর্ডার ফর্ম (OrderFormThree - royalViolet) */}
      <OrderFormThree
        sectionId="order-form-16"
        variant="royalViolet"
        productName={_ckCustomTitle || "স্কিন-সেফ হার্বাল নাইট রিপেয়ার ক্রিম (৫০ গ্রাম)"}
        productPrice={_ckPrice || 790}
        productImage={_ckImg0 || CREAM_HERO}
        headerTitle={data?.checkoutHeading?.trim() || "নাইট ক্রিম অর্ডার করতে নিচের ফর্মটি পূরণ করুন"}
            insideDhakaCharge={data?.insideDhakaCharge}
            outsideDhakaCharge={data?.outsideDhakaCharge}
            paymentPhone={data?.whatsappNumber}
            onPlaceOrder={onPlaceOrder}
          />

      <LandingStickyBar
        priceText={_ckPrice ? `৳${_ckPrice}` : "৭৯০৳ (৫০ গ্রাম)"}
        subText={_ckCustomTitle || "হার্বাল নাইট রিপেয়ার ক্রিম"}
        bgClass="bg-[#1e0b42]"
        btnClass="bg-[#f5d0fe] text-[#2e1065]"
        onOrderClick={scrollToOrder}
          phone={data?.whatsappNumber}
        />
    </div>
  );
}
