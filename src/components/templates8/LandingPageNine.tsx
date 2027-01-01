import { useState } from 'react';
import type { DynamicTemplateProps } from './templateTypes';
import { Check, Maximize2, Phone, Ruler, ShieldCheck, Sparkles, Truck, X } from 'lucide-react';
import OrderFormOne from './OrderFormOne';

interface LandingPageNineProps extends Partial<DynamicTemplateProps> {
  onBack?: () => void;
}

const PANJABI_HERO = '/assets/templates8/images/panjabi_navy_hero_1798790474392.jpg';
const PANJABI_TRIO = '/assets/templates8/images/panjabi_folded_trio_1798790476247.jpg';
const PANJABI_DETAIL = '/assets/templates8/images/panjabi_collar_detail_1798790476629.jpg';

const COLOR_SWATCHES = [
  { id: 'navy', label: 'মিডনাইট নেভি', hex: '#172554', img: PANJABI_HERO },
  { id: 'olive', label: 'অলিভ গ্রিন', hex: '#3f6212', img: PANJABI_TRIO },
  { id: 'ash', label: 'অ্যাশ গ্রে', hex: '#64748b', img: PANJABI_DETAIL },
] as const;

const SIZE_SPECS = [
  { size: 'M (38)', chest: '৩৮ ইঞ্চি', length: '৪০ ইঞ্চি', shoulder: '১৭ ইঞ্চি', fit: 'মাঝারি গড়ন (৫৫–৬৫ কেজি)' },
  { size: 'L (40)', chest: '৪০ ইঞ্চি', length: '৪২ ইঞ্চি', shoulder: '১৮ ইঞ্চি', fit: 'স্বাভাবিক গড়ন (৬৬–৭৬ কেজি)' },
  { size: 'XL (42)', chest: '৪২ ইঞ্চি', length: '৪৪ ইঞ্চি', shoulder: '১৯ ইঞ্চি', fit: 'স্বাস্থ্যবান গড়ন (৭৭–৮৮ কেজি)' },
  { size: 'XXL (44)', chest: '৪৪ ইঞ্চি', length: '৪৫ ইঞ্চি', shoulder: '২০ ইঞ্চি', fit: 'বড় গড়ন (৮৯–১০০ কেজি)' },
] as const;

export default function LandingPageNine({ onBack, data, onPlaceOrder }: LandingPageNineProps) {
  const _ckPhone = (data?.whatsappNumber || "").trim() || "01804983626";
  const _ckTelHref = `tel:${_ckPhone.replace(/[^\d+]/g, "") || "01804983626"}`;
  const _ckCustomTitle = (data?.productTitle || "").trim() && (data?.productTitle || "").trim() !== "আপনার পণ্য" ? (data?.productTitle || "").trim() : "";
  const _ckHasCustomPrice = Boolean(data && ((data.applyOffer !== false && Number(data.offerPrice) > 0) || (data.applyOffer === false && Number(data.regularPrice) > 0)));
  const _ckPrice = _ckHasCustomPrice ? Math.max(1, data?.applyOffer !== false ? Number(data?.offerPrice) : Number(data?.regularPrice)) : 0;
  const _ckImg0 = data?.productImages?.[0]?.trim() || "";
  const _ckImg1 = data?.productImages?.[1]?.trim() || "";
  const _ckImg2 = data?.productImages?.[2]?.trim() || "";
  const _ckCustomPkgs = Array.isArray(data?.customPackages) ? data!.customPackages.filter((p) => p && typeof p.name === "string" && p.name.trim()).map((p, i) => ({ id: `custom-pkg-${i + 1}`, label: p.name.trim(), price: Math.max(1, Number(p.price) || _ckPrice || 1), regularPrice: p.oldPrice && Number(p.oldPrice) > 0 ? Number(p.oldPrice) : undefined, badge: p.tag?.trim() || undefined })) : [];

  const [selectedColor, setSelectedColor] =
    useState<(typeof COLOR_SWATCHES)[number]>(COLOR_SWATCHES[0]);
  const [selectedSize, setSelectedSize] = useState<(typeof SIZE_SPECS)[number]['size']>('L (40)');
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  const currentSize = SIZE_SPECS.find((s) => s.size === selectedSize) ?? SIZE_SPECS[1];

  const scrollToOrder = () => {
    document.getElementById('order-form-9')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#1c1917] flex flex-col">
      {/* Minimal Editorial Heritage Masthead */}
      <header className="w-full max-w-[920px] mx-auto px-4 pt-5 pb-3 flex items-center justify-between border-b border-[#d6cfc2]">
        {onBack && (
          <button
          type="button"
          onClick={onBack}
          className="text-xs font-semibold text-[#57534e] hover:text-[#065f46] cursor-pointer py-1 whitespace-nowrap"
          aria-label="Back to landing page list"
        >
          ← ফিরে যান
        </button>
        )}
        <span className="text-sm sm:text-base font-bold tracking-wide text-[#065f46]">
          নকশী তাঁত বুনন
        </span>
        <span className="text-[11px] font-medium text-[#78716c] hidden sm:inline">
          সারা দেশে ক্যাশ অন ডেলিভারি
        </span>
      </header>

      <main className="flex-1 w-full">
        {/* 1. Editorial Photo-First Showcase */}
        <section className="max-w-[780px] mx-auto px-4 pt-7 pb-10 text-center">
          <button
            type="button"
            onClick={() => setLightboxImg(selectedColor.img)}
            className="group relative max-w-[380px] w-full mx-auto block rounded-[4px] overflow-hidden border border-[#d6cfc2] bg-white shadow-sm cursor-pointer"
          >
            <img
              src={_ckImg0 || selectedColor.img}
              alt={`ইজিপশিয়ান কটন পাঞ্জাবি - ${selectedColor.label}`}
              referrerPolicy="no-referrer"
              className="w-full aspect-[3/4] object-cover object-top group-hover:scale-[1.03] transition-transform duration-300 block"
            />
            <span className="absolute bottom-3 right-3 w-8 h-8 rounded-[4px] bg-white/90 text-[#065f46] flex items-center justify-center shadow">
              <Maximize2 className="w-4 h-4" />
            </span>
          </button>

          {/* Compact Swatch Selector */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            {COLOR_SWATCHES.map((c) => {
              const active = selectedColor.id === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedColor(c)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-none border text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#065f46] text-white border-[#065f46]'
                      : 'bg-white text-[#1c1917] border-[#d6cfc2] hover:border-[#065f46]'
                  }`}
                >
                  <span
                    className="w-3 h-3 rounded-full border border-black/20 shrink-0"
                    style={{ backgroundColor: c.hex }}
                    aria-hidden="true"
                  />
                  <span>{c.label}</span>
                </button>
              );
            })}
          </div>

          <h1 className="mt-6 text-[28px] sm:text-[40px] font-bold leading-[1.28] text-[#1c1917] text-balance">{_ckCustomTitle || (<>
            সারাদিনের আরামের জন্য খাঁটি{' '}
            <span className="text-[#065f46]">ইজিপশিয়ান কটন পাঞ্জাবি</span>
          </>)}</h1>
          <p className="mt-3 text-[15px] sm:text-[17px] leading-[1.75] text-[#44403c] max-w-[600px] mx-auto">
            শ্যামলী ও পুরান ঢাকার নিজস্ব কারিগরের হাতে বোনা প্রি-শ্রাঙ্ক কটন কাপড়,
            কলার ও বাটন প্লেটে জরি-সিল্ক এম্ব্রয়ডারি — শোরুমের চেয়ে অর্ধেক দামে সরাসরি
            আপনার ঠিকানায়।
          </p>

          <div className="mt-5 flex flex-nowrap items-center justify-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={scrollToOrder}
              className="font-headline bg-[#065f46] hover:bg-[#044e39] text-white font-bold text-xs sm:text-base px-4 sm:px-8 py-3 rounded-none shadow-sm transition-colors cursor-pointer whitespace-nowrap min-h-[46px]"
            >
              অর্ডার করুন — ১,২৯০৳
            </button>
            <a
              href={_ckTelHref}
              className="border border-[#065f46]/40 bg-white hover:bg-[#f0fdf4] text-[#065f46] font-bold text-xs sm:text-sm px-3.5 sm:px-5 py-3 rounded-none inline-flex items-center gap-1.5 whitespace-nowrap min-h-[46px] transition-colors"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span className="tabular-nums">01700-000000</span>
            </a>
          </div>
          <p className="mt-2.5 text-xs font-semibold text-[#78716c] tabular-nums">
            পূর্বের মূল্য: <span className="line-through">১,৯৫০৳</span> · সারাদেশে ক্যাশ অন ডেলিভারি
          </p>
        </section>

        {/* 2. Long-Form Bengali Fabric Prose + 3-Photo Lookbook */}
        <section className="max-w-[880px] mx-auto px-4 py-10 border-t border-[#e5dfd3]">
          <p className="text-[15px] sm:text-[16.5px] leading-[1.9] text-[#292524] max-w-[760px] mx-auto text-center">
            অতিরিক্ত গরমে বা সারাদিন অফিস ও ঈদ-জুমা'র নামাজে সিনথেটিক পাঞ্জাবি পরে
            ঘেমে যাওয়া থেকে মুক্তি দিবে আমাদের এই ১০০% ব্রেথেবল ইজিপশিয়ান কটন।
            কাপড় ধোয়ার পর ছোট হয়ে যাবে না (প্রি-শ্রাঙ্ক ফিনিশ) এবং কলারের বক্রম
            অনেকবার ইস্ত্রি করার পরও নরম হয়ে বাঁকা হয় না।
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { src: PANJABI_HERO, caption: 'স্লিম ফিট কাটিং ও কলার লুক' },
              { src: PANJABI_TRIO, caption: '৩টি প্রিমিয়াম কালার কালেকশন' },
              { src: PANJABI_DETAIL, caption: 'সূক্ষ্ম জরি ও বাটন প্লেট কাজ' },
            ].map((item) => (
              <button
                key={item.caption}
                type="button"
                onClick={() => setLightboxImg(item.src)}
                className="group text-left cursor-pointer"
              >
                <div className="rounded-[4px] overflow-hidden border border-[#d6cfc2] bg-white">
                  <img
                    src={item.src}
                    alt={item.caption}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                </div>
                <p className="mt-2 text-xs sm:text-sm font-semibold text-[#44403c] text-center">
                  {item.caption}
                </p>
              </button>
            ))}
          </div>
        </section>

        {/* 3. Interactive Tailoring & Size Measurement Matrix */}
        <section className="max-w-[780px] mx-auto px-4 py-10 border-t border-[#e5dfd3]">
          <div className="flex items-center justify-center gap-2 text-[#065f46] mb-4">
            <Ruler className="w-5 h-5" />
            <h2 className="text-xl sm:text-[26px] font-bold">
              আপনার সঠিক সাইজ ও মাপ দেখে নিন
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-5">
            {SIZE_SPECS.map((s) => {
              const active = selectedSize === s.size;
              return (
                <button
                  key={s.size}
                  type="button"
                  onClick={() => setSelectedSize(s.size)}
                  className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-none border cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#065f46] text-white border-[#065f46]'
                      : 'bg-white text-[#1c1917] border-[#d6cfc2] hover:border-[#065f46]'
                  }`}
                >
                  {s.size}
                </button>
              );
            })}
          </div>

          <div className="bg-white border border-[#d6cfc2] rounded-[4px] p-5 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center tabular-nums">
            <div>
              <span className="block text-xs text-[#78716c]">বুক (Chest)</span>
              <span className="block text-base sm:text-lg font-bold text-[#065f46] mt-0.5">{currentSize.chest}</span>
            </div>
            <div>
              <span className="block text-xs text-[#78716c]">লম্বা (Length)</span>
              <span className="block text-base sm:text-lg font-bold text-[#065f46] mt-0.5">{currentSize.length}</span>
            </div>
            <div>
              <span className="block text-xs text-[#78716c]">কাঁধ (Shoulder)</span>
              <span className="block text-base sm:text-lg font-bold text-[#065f46] mt-0.5">{currentSize.shoulder}</span>
            </div>
            <div>
              <span className="block text-xs text-[#78716c]">সুপারিশকৃত ওজন</span>
              <span className="block text-xs sm:text-sm font-bold text-[#b45309] mt-1">{currentSize.fit}</span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm font-medium text-[#44403c]">
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-4 h-4 text-[#065f46]" /> হাতে খুলে কাপড় দেখে পেমেন্ট
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-[#065f46]" /> ৭ দিনে সাইজ বদলের সুবিধা
            </span>
          </div>
        </section>

        {/* 4. Occasion Styling Grid */}
        <section className="max-w-[880px] mx-auto px-4 py-10 border-t border-[#e5dfd3]">
          <h2 className="text-xl sm:text-[26px] font-bold text-[#1c1917] text-center mb-6">
            কোন কোন আয়োজনে পরবেন আমাদের এই পাঞ্জাবি?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            {[
              { t: 'জুমার নামাজ ও ঈদ', d: 'হালকা সুতি কাপড় গরমে নামাজের সময় আরামদায়ক থাকে' },
              { t: 'বিয়ে ও গায়ে হলুদ', d: 'কলার ও বুকের জরি এম্ব্রয়ডারি আনে রাজকীয় ছোঁয়া' },
              { t: 'অফিস ও পারিবারিক দাওয়াত', d: 'ফরমাল বা সেমি-ফরমাল লুকে মানায় সহজেই' },
              { t: 'প্রিয়জনকে উপহার', d: 'বাবা, ভাই বা বরের জন্য রুচিশীল ভাঁজ করা প্যাকিং' },
            ].map((occ) => (
              <div key={occ.t} className="border-t-2 border-[#065f46] pt-3 bg-white/70 p-3.5 rounded-[4px]">
                <h3 className="text-sm font-bold text-[#065f46] mb-1">{occ.t}</h3>
                <p className="text-xs text-[#44403c] leading-relaxed">{occ.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Fabric Care & Craftsmanship Guarantee */}
        <section className="max-w-[820px] mx-auto px-4 py-10 border-t border-[#e5dfd3]">
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="bg-white border border-[#d6cfc2] rounded-[4px] p-5">
              <p className="inline-flex items-center gap-1.5 text-sm font-bold text-[#065f46] mb-3">
                <Sparkles className="w-4 h-4" />
                <span>দীর্ঘদিন ভালো রাখার সহজ যত্ন</span>
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-[#44403c]">
                <li>• সাধারণ ঠান্ডা পানি ও হালকা ডিটারজেন্টে হাতে ধোয়া ভালো</li>
                <li>• কড়া রোদের বদলে ছায়ায় শুকালে রঙ বছরের পর বছর অটুট থাকে</li>
                <li>• মধ্যম তাপে আয়রন করলে কলার ও বাটন প্লেট থাকে একদম টানটান</li>
              </ul>
            </div>
            <div className="bg-white border border-[#d6cfc2] rounded-[4px] p-5">
              <p className="inline-flex items-center gap-1.5 text-sm font-bold text-[#065f46] mb-3">
                <ShieldCheck className="w-4 h-4" />
                <span>ক্রেতাদের সরাসরি মতামত</span>
              </p>
              <div className="space-y-3 text-xs sm:text-sm text-[#44403c]">
                <p className="italic">
                  “নেভি ব্লু কালারটা নিয়েছিলাম, কাপড় সত্যিই অনেক ঠান্ডা আর সেলাই খুব নিখুঁত।” — <strong className="not-italic text-[#1c1917]">হাসিবুল ইসলাম, মিরপুর</strong>
                </p>
                <p className="italic">
                  “আব্বুর জন্য ২ পিস কম্বো নিয়েছি, L আর XL দুইটাই একদম মাপমতো হয়েছে।” — <strong className="not-italic text-[#1c1917]">তানভীর আহমেদ, চট্টগ্রাম</strong>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Order Form 1 (Emerald Theme + Integrated Combo Option) */}
        <OrderFormOne
          productName={_ckCustomTitle ? `${_ckCustomTitle}` : `ইজিপশিয়ান কটন পাঞ্জাবি (${selectedColor.label}, ${selectedSize})`}
          productPrice={_ckPrice || 1290}
          productImage={_ckImg0 || selectedColor.img}
          variant="emerald"
          sectionId="order-form-9"
          headerTitle={data?.checkoutHeading?.trim() || "সাইজ ও রঙ নিশ্চিত করে অর্ডার ফর্ম পূরণ করুন"}
          packages={_ckCustomPkgs.length > 0 ? _ckCustomPkgs : [
            {
              id: 'single',
              label: `১ পিস পাঞ্জাবি (${selectedColor.label} · ${selectedSize})`,
              price: 1290,
              regularPrice: 1950,
            },
            {
              id: 'combo-2',
              label: '২ পিস ফ্যামিলি কম্বো (যেকোনো ২টি রঙ)',
              price: 2390,
              regularPrice: 3900,
              badge: 'ফ্রি হোম ডেলিভারি ও সাশ্রয়!',
            },
          ]}
            onPlaceOrder={onPlaceOrder}
          />
      </main>

      <footer className="w-full bg-[#faf7f2] border-t border-[#d6cfc2] text-[#57534e] text-center py-5 px-4 text-xs">
        Copyright © 2026 <strong className="text-[#065f46]">নকশী তাঁত বুনন</strong> · ঢাকা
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
            alt="ইজিপশিয়ান কটন পাঞ্জাবি"
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-[90vw] rounded object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
