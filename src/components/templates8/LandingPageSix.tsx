import { CheckCircle2, Phone } from 'lucide-react';
import OrderFormThree from './OrderFormThree';
import { DynamicTemplateProps, resolveTemplateContent } from './templateTypes';
import { OptionalPackagesSection, OptionalReviewsSection } from './OptionalSections';

const DEFAULT_PATALI_HERO = '/assets/templates8/images/patali_gur_hero_1798435082261.jpg';
const DEFAULT_PATALI_BROKEN = '/assets/templates8/images/patali_gur_broken_1798435082278.jpg';

const DEFAULT_HOW_TO_IDENTIFY = [
  'খাঁটি পাটালির রঙ হয় প্রাকৃতিক বাদামি, হালকা সোনালি।',
  'মুখে নিলেই গলে যাবে ও চমৎকার খেজুর রসের মিষ্টি ঘ্রাণ পাওয়া যাবে।',
  'খাঁটি পাটালির স্বাদ হয় মৃদু ও তৃপ্তিদায়ক।',
  'অতিরিক্ত শক্ত হলে বুঝবেন চিনি মেশানো।',
];

const DEFAULT_WHY_BUY = [
  '১০০% প্রাকৃতিক ও চিনিমুক্ত খেজুরের রসের খাঁটি পাটালি গুড়।',
  'যশোর ও ফরিদপুরের নিজস্ব গাছি দ্বারা সংগ্রহীত রস থেকে স্বাস্থ্যসম্মত উপায়ে তৈরি।',
  'চিনি, ফিটকিরি বা কোনো ক্ষতিকর কেমিক্যাল ও কৃত্রিম রঙ ব্যবহার করা হয় না।',
  'নিজস্ব তত্ত্বাবধানে পরিষ্কার-পরিচ্ছন্ন পরিবেশে প্যাকিং ও সারা বাংলাদেশে ডেলিভারি।',
  'প্রতিটি অর্ডারের আগে গুণগত মান ও তাজা ঘ্রাণ নিশ্চিত করে পাঠানো হয়।',
  'হাতে পেয়ে যাচাই করে মূল্য পরিশোধ করার শতভাগ নিরাপদ সুবিধা।',
  'সন্তুষ্ট না হলে সহজ রিটার্ন পলিসি ও দ্রুত কাস্টমার সাপোর্ট।',
];

function OrangeOrderBtn({
  label,
  onClick,
  fullWidth = false,
}: {
  label: string;
  onClick: () => void;
  fullWidth?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`font-headline ${
        fullWidth ? 'w-full' : 'px-8'
      } bg-[#ff5a00] hover:bg-[#e64f00] active:scale-[0.99] text-white font-bold text-sm sm:text-[15px] py-2.5 rounded-none shadow-xs transition-all cursor-pointer min-h-[42px] whitespace-nowrap`}
    >
      {label}
    </button>
  );
}

function ZigzagDivider({ color = '#54b41e' }: { color?: string }) {
  return (
    <svg
      viewBox="0 0 120 10"
      fill="none"
      aria-hidden="true"
      className="w-28 h-2.5 mx-auto mt-1.5"
    >
      <path
        d="M0 5 L10 1 L20 9 L30 1 L40 9 L50 1 L60 9 L70 1 L80 9 L90 1 L100 9 L110 1 L120 5"
        stroke={color}
        strokeWidth="1.6"
      />
    </svg>
  );
}

export default function LandingPageSix({ data, onPlaceOrder }: DynamicTemplateProps) {
  const c = resolveTemplateContent(data, [DEFAULT_PATALI_HERO, DEFAULT_PATALI_BROKEN], {
    productTitle: 'শীতের ঐতিহ্য খেজুরের গুড় ও পাটালি',
    brandName: 'CDB Food',
    benefitsHeading: 'অরিজিনাল পণ্য চেনার উপায়',
    benefits: DEFAULT_HOW_TO_IDENTIFY,
    whyChooseHeading: 'আমাদের থেকে কেন কিনবেন ?',
    whyChoose: DEFAULT_WHY_BUY,
    regularPrice: 1500,
    offerPrice: 1400,
    unitLabel: 'কেজি',
  });

  const scrollToOrderForm = () => {
    const el = document.getElementById('order-form-6');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#1f2426] flex flex-col">
      {/* Curved Fresh-Green Header Band */}
      <section className="relative w-full bg-[#54b41e] text-white pt-8 pb-16 sm:pb-20 px-4 text-center overflow-hidden">
        <div className="relative z-10 max-w-[780px] mx-auto">
          <div className="w-12 h-12 mx-auto bg-white rounded-[4px] shadow-sm flex items-center justify-center mb-3 p-1 overflow-hidden">
            <img
              src={c.primaryImage}
              alt={c.brandName}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover rounded-[2px]"
            />
          </div>

          <h1 className="text-[24px] sm:text-[34px] md:text-[38px] font-bold leading-snug text-[#1a2e0d]">
            {c.productTitle}
          </h1>
          <p className="mt-2 max-w-[600px] mx-auto text-[12.5px] sm:text-[14px] leading-relaxed text-white/95">
            {c.benefitsIntroText}
          </p>

          <div className="mt-5">
            <OrangeOrderBtn label={c.ctaText} onClick={scrollToOrderForm} />
          </div>
        </div>

        {/* Smooth Convex White Curve Bottom */}
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 w-full h-10 sm:h-16 block"
        >
          <path d="M0,0 Q720,120 1440,0 L1440,80 L0,80 Z" fill="#ffffff" />
        </svg>
      </section>

      <main className="flex-1 w-full bg-white">
        {/* Hero Product Photo & Full-Width CTA */}
        <section className="max-w-[760px] mx-auto px-4 pt-2 pb-10 text-center">
          <div className="max-w-[540px] mx-auto rounded-[4px] overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.14)] bg-white">
            <img
              src={c.primaryImage}
              alt={c.productTitle}
              referrerPolicy="no-referrer"
              className="w-full aspect-[4/3] object-cover block"
            />
          </div>

          <h2 className="mt-6 text-[17px] sm:text-[21px] font-bold text-[#224212] leading-snug max-w-[640px] mx-auto">
            {c.packageSummaryText}
          </h2>

          <div className="mt-5">
            <OrangeOrderBtn label={c.ctaText} onClick={scrollToOrderForm} fullWidth />
          </div>
        </section>

        {/* How to Identify / Benefits */}
        <section className="w-full bg-[#fafafa] py-10 sm:py-12 px-4">
          <div className="max-w-[820px] mx-auto">
            <h2 className="text-center text-xl sm:text-[26px] font-bold text-[#4da81a]">
              {c.benefitsHeading}
            </h2>
            <ZigzagDivider color="#54b41e" />

            <div className="mt-7 grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] gap-7 items-center">
              <div className="rounded-[4px] overflow-hidden shadow-md bg-white">
                <img
                  src={c.secondaryImage}
                  alt={c.productTitle}
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[4/3] object-cover block"
                />
              </div>

              <div>
                <ul className="space-y-3 text-[13.5px] sm:text-[14.5px] text-[#22282a]">
                  {c.benefitsList.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-[#54b41e] shrink-0 mt-0.5"
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <OrangeOrderBtn label={c.ctaText} onClick={scrollToOrderForm} fullWidth />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Full-Width Fresh Green Why Buy Band */}
        <section className="w-full bg-[#54b41e] text-white py-10 sm:py-14 px-4">
          <div className="max-w-[780px] mx-auto">
            <h2 className="text-center text-xl sm:text-[26px] font-bold">
              {c.whyChooseHeading}
            </h2>
            <ZigzagDivider color="#ffffff" />

            <ul className="mt-6 divide-y divide-white/25 text-[13.5px] sm:text-[14.5px] leading-relaxed">
              {c.whyChooseList.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5 py-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-white shrink-0 mt-0.5"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <OrangeOrderBtn label={c.ctaText} onClick={scrollToOrderForm} fullWidth />
            </div>
          </div>
        </section>

        <OptionalReviewsSection c={c} accentColor="#54b41e" />
        <OptionalPackagesSection
          c={c}
          accentColor="#54b41e"
          ctaColor="#ff5a00"
          bgTint="#f4fbee"
          onOrderClick={scrollToOrderForm}
        />

        {/* Price Callout Box */}
        <section className="max-w-[780px] mx-auto px-4 py-9">
          <div className="border border-[#e64f00]/55 rounded-[4px] py-4 px-5 text-center bg-white shadow-xs tabular-nums">
            <p className="text-lg sm:text-[23px] font-bold text-[#4da81a]">
              {c.productTitle}{' '}
              {c.applyOffer && c.regularPrice > c.offerPrice && (
                <span className="text-[#e64f00] line-through decoration-2 mr-1">
                  {c.regularPrice}/=
                </span>
              )}
              {c.unitPrice}/= টাকা
            </p>
            <p className="mt-1 text-xs sm:text-sm font-semibold text-[#e64f00]">
              ঢাকার ভিতরে ৳{c.insideDhakaCharge} · ঢাকার বাইরে ৳{c.outsideDhakaCharge}
            </p>
          </div>
        </section>

        {/* Green Hotline Strip */}
        <section className="w-full bg-[#54b41e] text-white py-8 px-4 text-center">
          <h2 className="text-lg sm:text-[22px] font-bold mb-3.5">
            ফোনে অর্ডার করুন অথবা প্রয়োজনে কল করুন
          </h2>
          <a
            href={c.telHref}
            className="inline-flex items-center justify-center gap-2 bg-[#ff5a00] hover:bg-[#e64f00] text-white font-bold text-sm px-6 py-2.5 rounded-[3px] shadow-xs transition-colors min-h-[40px]"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="tabular-nums">{c.whatsappNumber}</span>
          </a>
        </section>

        {c.showCheckout && (
          <OrderFormThree
            productName={c.productTitle}
            productPrice={c.unitPrice}
            productImage={c.primaryImage}
            variant="freshGreen"
            sectionId="order-form-6"
            showHeader={true}
            headerTitle={c.checkoutHeading}
            insideDhakaCharge={c.insideDhakaCharge}
            outsideDhakaCharge={c.outsideDhakaCharge}
            paymentPhone={c.whatsappNumber}
            onPlaceOrder={onPlaceOrder}
          />
        )}
      </main>

      <footer className="w-full bg-black text-gray-300 text-center py-4 px-4 text-[11.5px]">
        Copyright © 2026 <strong className="text-white">{c.brandName}</strong>. All Rights Reserved.
      </footer>
    </div>
  );
}
