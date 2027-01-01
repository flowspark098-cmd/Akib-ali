import { CheckCircle2, Leaf } from 'lucide-react';
import OrderFormThree from './OrderFormThree';
import { OptionalReviewsSection, OptionalPackagesSection } from './OptionalSections';
import { DynamicTemplateProps, resolveTemplateContent } from './templateTypes';

const MORINGA_IMAGE = '/assets/templates8/images/moringa_powder_bowl_1798433204149.jpg';

export default function LandingPageFour({ data, onPlaceOrder }: DynamicTemplateProps) {
  const c = resolveTemplateContent(data, [MORINGA_IMAGE], {
    productTitle: 'সজনে পাতার গুড়া (মরিঙ্গা)',
    brandName: 'ন্যাচারাল কেয়ার',
    benefitsHeading: 'সজনে পাতার উপকারিতা',
    benefitsIntro:
      'একটি সুস্বাদু, পুষ্টিগুণে ভরপুর ও প্রাকৃতিক পণ্য। এটি আপনার স্বাস্থ্য, রোগপ্রতিরোধ ও শরীরে দীর্ঘ সময় শক্তি জোগাতে সাহায্য করে।',
    benefits: [
      'শিশুদের অপুষ্টি দূর করে',
      'রোগপ্রতিরোধ ক্ষমতা বাড়াতে সাহায্য করে',
      'বদহজম প্রতিরোধে সহায়তা করে',
      'চর্বি হ্রাস করে',
      'ভিটামিন ও মিনারেলে ভরপুর',
      'কোলেস্টেরল নিয়ন্ত্রণে রাখে',
      'ত্বকের কালো দাগ ও ব্রণ দূর করে',
    ],
    whyChooseHeading: 'কেন আমাদের থেকে পণ্য নেবেন?',
    whyChoose: [
      'সম্পূর্ণ প্রাকৃতিক ও স্বাস্থ্যসম্মত উপায়ে তৈরি',
      'কম দামে সেরা মানের পরিবেশ বান্ধব প্যাকেজিং',
      'সারা দেশে ক্যাশ অন ডেলিভারিতে অর্ডারের সুবিধা',
      'অর্ডার করার আগে প্রতিনিধির সাথে কথা বলার সুযোগ',
      'হাতে পেয়ে পণ্য যাচাই করে মূল্য পরিশোধের সুবিধা',
      'প্রয়োজনে পণ্য রিটার্ন ও এক্সচেঞ্জ করার সহজ সুবিধা',
    ],
    ctaText: 'অর্ডার করতে চাই',
    regularPrice: 750,
    offerPrice: 550,
    unitLabel: 'জার',
  });

  const scrollToOrderForm = () => {
    const el = document.getElementById('order-form-4');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-white text-[#1f2426] flex flex-col">
      <section className="relative w-full overflow-hidden py-10 sm:py-14 px-4 text-center text-white">
        <img
          src={c.primaryImage}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0b6623]/82 via-[#0d6229]/78 to-[#084d1b]/88"
        />

        <div className="relative z-10 max-w-[780px] mx-auto">
          <h1 className="text-[24px] sm:text-[34px] md:text-[38px] font-bold leading-[1.35] text-balance">
            {c.productTitle}
          </h1>
          <p className="mt-1.5 text-[24px] sm:text-[32px] font-bold text-[#a3e635]">
            “{c.badgeTag}”
          </p>
          <p className="mt-3 max-w-[650px] mx-auto text-[12.5px] sm:text-[14.5px] leading-[1.7] text-white/95">
            {c.benefitsIntroText}
          </p>
          <div className="mt-6">
            <button
              type="button"
              onClick={scrollToOrderForm}
              className="font-headline bg-white hover:bg-gray-100 active:scale-[0.98] text-[#0b6623] font-bold text-sm sm:text-[15px] px-8 py-2.5 rounded-none shadow-sm transition-all cursor-pointer min-h-[42px] whitespace-nowrap"
            >
              {c.ctaText}
            </button>
          </div>
        </div>
      </section>

      <main className="flex-1 w-full bg-white">
        <section className="max-w-[880px] mx-auto px-4 py-10 sm:py-14">
          <div className="grid grid-cols-1 md:grid-cols-[0.98fr_1.02fr] gap-7 sm:gap-10 items-center">
            <div className="overflow-hidden rounded-[2px] shadow-[0_6px_18px_rgba(0,0,0,0.12)] bg-[#f4f6f3]">
              <img
                src={c.primaryImage}
                alt={c.productTitle}
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover block"
              />
            </div>

            <div>
              <h2 className="text-[22px] sm:text-[26px] font-bold text-[#6fa829] mb-3.5">
                {c.benefitsHeading}
              </h2>
              <ul className="divide-y divide-gray-100">
                {c.benefitsList.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2.5 py-2 text-[13.5px] sm:text-[14.5px] text-[#22282a]">
                    <Leaf className="w-4 h-4 text-[#6fa829] shrink-0" strokeWidth={2} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={scrollToOrderForm}
                className="font-headline mt-5 bg-[#76b82a] hover:bg-[#629c20] active:scale-[0.98] text-white font-bold text-sm px-7 py-2.5 rounded-none shadow-xs transition-all cursor-pointer min-h-[40px] whitespace-nowrap"
              >
                {c.ctaText}
              </button>
            </div>
          </div>
        </section>

        <section className="w-full bg-[#0b6b28] py-10 sm:py-14 px-4">
          <div className="max-w-[880px] mx-auto">
            <div className="bg-white text-[#6fa829] text-center py-2.5 sm:py-3 px-4 rounded-[2px] shadow-xs">
              <h2 className="text-xl sm:text-[26px] font-bold">{c.whyChooseHeading}</h2>
            </div>

            <div className="mt-7 grid grid-cols-1 md:grid-cols-[1.06fr_0.94fr] gap-7 sm:gap-8 items-center">
              <div>
                <ul className="space-y-2">
                  {c.whyChooseList.map((step, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-white text-[#1f2426] rounded-[2px] px-3.5 py-2 text-[12.5px] sm:text-[13.5px] font-medium shadow-xs">
                      <CheckCircle2 className="w-4 h-4 text-[#0b6b28] shrink-0" strokeWidth={2.2} />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={scrollToOrderForm}
                  className="font-headline mt-5 bg-white hover:bg-gray-100 active:scale-[0.98] text-[#0b6b28] font-bold text-sm px-7 py-2.5 rounded-none shadow-xs transition-all cursor-pointer min-h-[40px] whitespace-nowrap"
                >
                  {c.ctaText}
                </button>
              </div>

              <div className="overflow-hidden rounded-[2px] shadow-[0_8px_22px_rgba(0,0,0,0.22)] bg-[#084d1b]">
                <img
                  src={c.secondaryImage}
                  alt={c.productTitle}
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[4/3] object-cover block"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-[880px] mx-auto px-4 py-10 sm:py-14 text-center">
          <div className="border border-dashed border-gray-300 py-2.5 sm:py-3 px-4 rounded-[2px]">
            <h2 className="text-lg sm:text-[22px] font-bold text-[#4d7c0f]">
              {c.packageSummaryText}
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {c.whyChooseList.slice(0, 6).map((cardText, idx) => (
              <div
                key={idx}
                className="border border-[#2f4836]/45 rounded-[4px] bg-white px-4 py-5 flex items-center justify-center text-center text-[13px] sm:text-[14px] font-medium text-[#22282a] leading-relaxed min-h-[96px]"
              >
                {cardText}
              </div>
            ))}
          </div>

          <div className="mt-7">
            <button
              type="button"
              onClick={scrollToOrderForm}
              className="font-headline bg-[#0b6b28] hover:bg-[#08541f] active:scale-[0.98] text-white font-bold text-sm sm:text-[15px] px-8 py-2.5 rounded-none shadow-xs transition-all cursor-pointer min-h-[42px] whitespace-nowrap"
            >
              {c.ctaText}
            </button>
          </div>
        </section>

        <OptionalReviewsSection c={c} accentColor="#0b6b28" />
        <OptionalPackagesSection c={c} accentColor="#0b6b28" ctaColor="#5161db" bgTint="#f3f7f3" onOrderClick={scrollToOrderForm} />

        {c.showCheckout && (
          <OrderFormThree
            productName={c.productTitle}
            productPrice={c.unitPrice}
            productImage={c.primaryImage}
            variant="blue"
            sectionId="order-form-4"
            showHeader={false}
            insideDhakaCharge={c.insideDhakaCharge}
            outsideDhakaCharge={c.outsideDhakaCharge}
            paymentPhone={c.whatsappNumber}
            onPlaceOrder={onPlaceOrder}
          />
        )}
      </main>
    </div>
  );
}
