import { CheckCircle2 } from 'lucide-react';
import { HoneyImage } from './HoneyImage';
import OrderFormOne from './OrderFormOne';
import { OptionalReviewsSection, OptionalPackagesSection } from './OptionalSections';
import { DynamicTemplateProps, resolveTemplateContent } from './templateTypes';

const DEFAULT_IMG = '/assets/templates8/images/kalojira_honey_jars_1798420579624.jpg';

const DEFAULT_BENEFITS = [
  'কালোজিরা মধু সুস্বাদু এবং মহৌষধ! শুধুই একাকী বা চা কিংবা গরম পানিতে মিশিয়ে পান করতে পারেন।',
  'হজম সহায়কঃ সহজেই হজম হয় এবং তাৎক্ষণিকভাবে শক্তি যোগায়।',
  'শরীরে পুষ্টি যোগায়ঃ ভিটামিন, খনিজ, এনজাইম এবং অ্যান্টিঅক্সিডেন্ট সমৃদ্ধ।',
  'পাকস্থলীর সুস্থতায়ঃ হজমের গোলযোগ, অরুচি ও বুকজ্বালা দূর করতে সহায়ক।',
  'ওজন কমাতেঃ এতে নেই কোনো চর্বি। পেট পরিষ্কার রাখতে সাহায্য করে।',
  'কাশি এবং গলা ব্যথা প্রশমিত করতে সহায়তা করে।',
  'রোগ প্রতিরোধ ও জ্বর উপশমে নিয়মিত সেবন উপকারী।',
];

export default function LandingPageOne({ data, onPlaceOrder }: DynamicTemplateProps) {
  const c = resolveTemplateContent(data, [DEFAULT_IMG], {
    productTitle: 'কালোজিরা ফুলের মধু',
    brandName: 'খাঁটি বাংলা শপ',
    benefitsHeading: 'কালোজিরা মধু খাওয়ার উপকারিতা',
    benefitsIntro:
      'প্রতিদিন ১ চা-চামচ কালোজিরা মধু ভোরবেলা পান করলে কোষ্ঠকাঠিন্য এবং অম্লত্ব দূর হয়। এতে থাকে প্রচুর পরিমাণে কপার, লৌহ ও ম্যাগনেসিয়াম যা শরীরের রোগ প্রতিরোধ ক্ষমতা বাড়াতে সহায়ক।',
    benefits: DEFAULT_BENEFITS,
    ctaText: 'অর্ডার করতে চাই',
    regularPrice: 1200,
    offerPrice: 960,
    unitLabel: 'কেজি',
  });

  const scrollToOrderForm = () => {
    const el = document.getElementById('order-form-1');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const CtaBtn = () => (
    <button
      type="button"
      onClick={scrollToOrderForm}
      className="font-headline bg-[#ffc400] hover:bg-[#eab308] active:scale-[0.98] text-[#1a1a1a] font-bold text-base sm:text-[17px] px-10 py-3 rounded-none shadow-xs transition-all cursor-pointer whitespace-nowrap min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#374144]"
    >
      {c.ctaText}
    </button>
  );

  return (
    <div className="min-h-screen bg-[#f7f7f7] text-[#1f2426] flex flex-col">
      <header className="w-full pt-5 pb-3 text-center relative px-4">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-logo text-2xl sm:text-[26px] font-bold tracking-tight text-[#111111] whitespace-nowrap inline-block"
        >
          {c.brandName}
        </a>
      </header>

      <main className="flex-1 w-full">
        <section className="max-w-[820px] mx-auto px-4 pt-4 pb-6 text-center">
          <h1 className="text-[28px] sm:text-[38px] md:text-[42px] font-semibold text-[#1a1f22] leading-[1.25] tracking-tight text-balance">
            {c.badgeTag}
          </h1>
          <p className="mt-2.5 text-sm sm:text-base font-medium text-[#2c3336]">
            {c.packageSummaryText}
          </p>
          <p className="mt-3 text-[30px] sm:text-[38px] font-bold text-[#dc2626] leading-tight">
            {c.productTitle}
          </p>
          <div className="mt-4">
            <CtaBtn />
          </div>
        </section>

        <section className="max-w-[820px] mx-auto px-4 pb-5">
          <div className="rounded-md overflow-hidden shadow-[0_6px_22px_rgba(0,0,0,0.16)] bg-white">
            <HoneyImage
              src={c.primaryImage}
              alt={c.productTitle}
              className="w-full aspect-[4/3] object-cover block"
            />
          </div>
        </section>

        <section className="max-w-[820px] mx-auto px-4 pt-2 pb-9 text-center">
          <p className="text-[15px] sm:text-[17px] leading-[1.7] text-[#22282a] max-w-[760px] mx-auto">
            {c.benefitsIntroText}
          </p>
          <div className="mt-6">
            <CtaBtn />
          </div>
        </section>

        <section className="w-full bg-[#374144] text-white py-6 sm:py-8 px-4">
          <p className="max-w-[860px] mx-auto text-center text-[14px] sm:text-[16px] leading-[1.75] font-medium">
            {c.whyChooseList.join(' · ')}
          </p>
        </section>

        <section className="max-w-[820px] mx-auto px-4 pt-9 pb-9 text-center">
          <div className="rounded-md overflow-hidden shadow-[0_6px_22px_rgba(0,0,0,0.16)] bg-white">
            <HoneyImage
              src={c.secondaryImage}
              alt={c.productTitle}
              className="w-full aspect-[4/3] object-cover block"
            />
          </div>
          <div className="mt-7">
            <CtaBtn />
          </div>
        </section>

        <section className="w-full bg-[#374144] text-white py-4 sm:py-5 px-4 text-center">
          <h2 className="text-2xl sm:text-[32px] font-bold leading-snug tracking-tight">
            {c.benefitsHeading}
          </h2>
        </section>

        <section className="max-w-[820px] mx-auto px-4 py-6 sm:py-8">
          <ul className="divide-y divide-black/10">
            {c.benefitsList.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 py-3.5 text-[14.5px] sm:text-[16px] leading-[1.65] text-[#22282a]"
              >
                <CheckCircle2
                  className="w-5 h-5 text-[#29a3e3] shrink-0 mt-1"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <OptionalReviewsSection c={c} accentColor="#374144" />
        <OptionalPackagesSection c={c} accentColor="#374144" ctaColor="#eab308" bgTint="#f0f2f3" onOrderClick={scrollToOrderForm} />

        {c.showCheckout && (
          <OrderFormOne
            productName={c.productTitle}
            productPrice={c.unitPrice}
            productImage={c.primaryImage}
            sectionId="order-form-1"
            headerTitle={c.checkoutHeading}
            onPlaceOrder={onPlaceOrder}
          />
        )}
      </main>

      <footer className="w-full bg-[#374144] text-gray-200 text-center py-5 px-4 text-xs sm:text-sm">
        Copyright © 2026 <strong className="text-white font-logo">{c.brandName}</strong> · সর্বস্বত্ব সংরক্ষিত
      </footer>
    </div>
  );
}
