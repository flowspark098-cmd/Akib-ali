import { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Clock,
  Maximize2,
  Pause,
  Play,
  Settings,
  Share2,
  ThumbsUp,
  Volume2,
} from 'lucide-react';
import OrderFormThree from './OrderFormThree';
import { OptionalReviewsSection, OptionalPackagesSection } from './OptionalSections';
import { DynamicTemplateProps, resolveTemplateContent } from './templateTypes';

const FARMER_VIDEO_IMAGE = '/assets/templates8/images/red_rice_farmer_drying_1798431787729.jpg';
const RED_RICE_PRODUCT_IMAGE = '/assets/templates8/images/red_rice_product_bowl_1798431789018.jpg';

export default function LandingPageTwo({ data, onPlaceOrder }: DynamicTemplateProps) {
  const c = resolveTemplateContent(data, [FARMER_VIDEO_IMAGE, RED_RICE_PRODUCT_IMAGE], {
    productTitle: 'আমন ধানের লাল চাল',
    brandName: 'গ্রামীণ কৃষি',
    benefitsHeading: 'লাল চালের উপকারিতা',
    benefitsIntro:
      'সম্পূর্ণ কেমিক্যাল, রং ও ক্লোরিন মুক্ত। মূল গ্রামীণ পদ্ধতিতে প্রস্তুত স্বাস্থ্যকর ও পুষ্টিকর পণ্য—আপনার পরিবারের প্রতিদিনের সেরা পছন্দ।',
    benefits: [
      'শরীরের অতিরিক্ত ওজন হ্রাস',
      'ডায়াবেটিস নিয়ন্ত্রণে কার্যকরী ভূমিকা রাখে',
      'হৃদরোগের ঝুঁকি কমাতে ভূমিকা রাখে',
      'শরীরের ইম্যুনিটি শক্তিশালী করে',
      'হজমশক্তি বাড়ায় ও কোষ্ঠকাঠিন্য দূর করে',
      'ম্যাগনেসিয়াম ও ফাইবারের উৎকৃষ্ট উৎস',
    ],
    whyChooseHeading: 'আমাদের থেকে কেন নিবেন',
    whyChoose: [
      'আমরা সরাসরি বিশ্বস্ত উৎস থেকে সংগ্রহ করে থাকি।',
      'ন্যায্য মূল্যে বিক্রি করি।',
      'কড়া মান নিয়ন্ত্রণ শেষে প্যাকেজিং করা হয়।',
      'কোনো ক্ষতিকর কেমিক্যাল বা কৃত্রিম রঙ ব্যবহার করা হয় না।',
    ],
    ctaText: 'অর্ডার করতে চাই',
    regularPrice: 200,
    offerPrice: 150,
    unitLabel: 'কেজি',
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [videoImgError, setVideoImgError] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 300);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const scrollToOrderForm = () => {
    const el = document.getElementById('order-form-2');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const mid = Math.ceil(c.benefitsList.length / 2);
  const leftBenefits = c.benefitsList.slice(0, mid);
  const rightBenefits = c.benefitsList.slice(mid);

  const elapsedSeconds = Math.floor((progress / 100) * 116);
  const mins = Math.floor(elapsedSeconds / 60);
  const secs = String(elapsedSeconds % 60).padStart(2, '0');

  const RedOrderButton = () => (
    <button
      type="button"
      onClick={scrollToOrderForm}
      className="font-headline bg-[#e60012] hover:bg-[#c80010] active:scale-[0.98] text-white font-bold text-sm sm:text-base px-8 py-2.5 rounded-none shadow-xs transition-all cursor-pointer whitespace-nowrap min-h-[42px]"
    >
      {c.ctaText}
    </button>
  );

  return (
    <div className="min-h-screen bg-white text-[#1f2426] flex flex-col">
      <section className="relative w-full bg-gradient-to-b from-[#eff3ef] to-[#e9eee9] pt-8 sm:pt-11 pb-16 sm:pb-20 px-4">
        <div className="max-w-[820px] mx-auto text-center">
          <h1 className="text-[24px] sm:text-[34px] md:text-[38px] font-bold text-[#0c6b0c] leading-[1.4] tracking-tight text-balance">
            {c.badgeTag} —{' '}
            <span className="relative inline-block px-2.5 py-0.5 text-[#c80010] whitespace-nowrap">
              <span className="relative z-10">{c.productTitle}</span>
              <svg
                viewBox="0 0 140 58"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-2 -inset-y-1.5 w-[calc(100%+16px)] h-[calc(100%+12px)]"
              >
                <ellipse
                  cx="70"
                  cy="29"
                  rx="64"
                  ry="23"
                  stroke="#dc2626"
                  strokeWidth="3.2"
                  transform="rotate(-2 70 29)"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-4 max-w-[650px] mx-auto text-[12.5px] sm:text-[14px] leading-[1.7] text-[#3a413b]">
            {c.benefitsIntroText}
          </p>

          <div className="mt-6 max-w-[660px] mx-auto rounded-[2px] overflow-hidden shadow-[0_6px_22px_rgba(0,0,0,0.16)] bg-black relative aspect-[16/9]">
            {!videoImgError ? (
              <img
                src={c.primaryImage}
                alt={c.productTitle}
                referrerPolicy="no-referrer"
                onError={() => setVideoImgError(true)}
                className={`w-full h-full object-cover transition-transform duration-500 ${
                  isPlaying ? 'scale-[1.03]' : 'scale-100'
                }`}
              />
            ) : (
              <div className="w-full h-full bg-[#364236] flex items-center justify-center text-white/80 text-sm">
                {c.productTitle}
              </div>
            )}

            <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/70 to-transparent px-3.5 py-2.5 flex items-center justify-between text-white text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-6 h-6 rounded-full bg-[#4f46e5] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                  {c.brandName.slice(0, 1)}
                </span>
                <span className="truncate font-medium">{c.brandName}</span>
              </div>
              <div className="flex items-center gap-3 shrink-0 text-[11px] opacity-90">
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Watch later</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Share</span>
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="absolute inset-0 flex items-center justify-center cursor-pointer group"
            >
              {!isPlaying && (
                <span className="w-14 h-10 bg-black/75 group-hover:bg-[#dc2626] rounded-lg flex items-center justify-center transition-colors shadow-lg">
                  <Play className="w-6 h-6 text-white fill-white ml-0.5" aria-hidden="true" />
                </span>
              )}
            </button>

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent pt-4 pb-2 px-3">
              <div className="w-full h-[3px] bg-white/30 mb-2 overflow-hidden">
                <div className="h-full bg-[#dc2626] transition-[width] duration-300" style={{ width: `${progress}%` }} />
              </div>
              <div className="flex items-center justify-between text-white text-[11px]">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    className="cursor-pointer hover:text-[#ffc400]"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5 fill-white" /> : <Play className="w-3.5 h-3.5 fill-white" />}
                  </button>
                  <Volume2 className="w-3.5 h-3.5 opacity-90" />
                  <span className="tabular-nums opacity-95">{mins}:{secs} / 1:56</span>
                </div>
                <div className="flex items-center gap-2.5 opacity-90">
                  <Settings className="w-3.5 h-3.5" />
                  <span className="font-bold tracking-tight text-[11px]">YouTube</span>
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5">
            <RedOrderButton />
          </div>
        </div>

        <svg
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 w-full h-10 sm:h-14 block"
        >
          <path d="M0,28 C260,68 480,-10 760,32 C1040,74 1260,8 1440,34 L1440,70 L0,70 Z" fill="#ffffff" />
        </svg>
      </section>

      <main className="flex-1 w-full bg-white">
        <section className="max-w-[820px] mx-auto px-4 pt-6 sm:pt-8 pb-8">
          <div className="w-full bg-[#007a00] text-white text-center py-2.5 sm:py-3 px-4 rounded-[2px]">
            <h2 className="text-xl sm:text-[26px] font-bold tracking-tight">{c.benefitsHeading}</h2>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-x-10">
            <ul className="divide-y divide-gray-200 border-b border-gray-200 md:border-b-0">
              {leftBenefits.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 py-2.5 text-[13.5px] sm:text-[14.5px] font-medium text-[#22282a]">
                  <CheckCircle2 className="w-4 h-4 text-[#c80010] shrink-0 mt-0.5 fill-[#c80010]/10" strokeWidth={2.2} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <ul className="divide-y divide-gray-200">
              {rightBenefits.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 py-2.5 text-[13.5px] sm:text-[14.5px] font-medium text-[#22282a]">
                  <CheckCircle2 className="w-4 h-4 text-[#c80010] shrink-0 mt-0.5 fill-[#c80010]/10" strokeWidth={2.2} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="max-w-[820px] mx-auto px-4 pt-4 pb-10 text-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="w-full py-2.5 px-4 rounded-[2px] font-bold text-base sm:text-[19px] bg-[#007a00] text-white">
              {c.productTitle}
            </div>
            <div className="w-full py-2.5 px-4 rounded-[2px] font-bold text-base sm:text-[19px] bg-[#0a6b0a] text-white">
              {c.packageSummaryText}
            </div>
          </div>

          <p className="mt-6 max-w-[740px] mx-auto text-[14px] sm:text-[16px] leading-[1.75] text-[#22282a]">
            {c.benefitsIntroText}
          </p>

          <div className="mt-6">
            <RedOrderButton />
          </div>
        </section>

        <section className="max-w-[820px] mx-auto px-4 pt-2 pb-10">
          <div className="w-full bg-[#007a00] text-white text-center py-2.5 sm:py-3 px-4 rounded-[2px]">
            <h2 className="text-xl sm:text-[26px] font-bold tracking-tight">{c.whyChooseHeading}</h2>
          </div>

          <ul className="mt-5 max-w-[700px] mx-auto divide-y divide-gray-200">
            {c.whyChooseList.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2.5 py-3 text-[13.5px] sm:text-[15px] text-[#22282a]">
                <ThumbsUp className="w-4 h-4 text-[#dc2626] shrink-0 mt-1" strokeWidth={2} />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        <OptionalReviewsSection c={c} accentColor="#007a00" />
        <OptionalPackagesSection c={c} accentColor="#007a00" ctaColor="#e60012" bgTint="#f4f8f4" onOrderClick={scrollToOrderForm} />

        {c.showCheckout && (
          <OrderFormThree
            productName={c.productTitle}
            productPrice={c.unitPrice}
            productImage={c.secondaryImage}
            variant="green"
            sectionId="order-form-2"
            headerTitle={c.checkoutHeading}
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
