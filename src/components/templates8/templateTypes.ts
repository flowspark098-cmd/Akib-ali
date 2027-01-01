import type { LandingPageData, ReviewItem, PackageOption, OrderFormConfig } from '../GeneratedEcommerceLandingPage';
import type { OrderRecord } from '../LandingPageAdminPanel';

export interface DynamicTemplateProps {
  data: LandingPageData;
  onPlaceOrder?: (order: OrderRecord) => void;
  isMobilePreview?: boolean;
}

export interface ResolvedTemplateContent {
  productTitle: string;
  brandName: string;
  category: string;
  badgeTag: string;
  unitLabel: string;
  regularPrice: number;
  offerPrice: number;
  applyOffer: boolean;
  unitPrice: number;
  discountPercent: number;
  insideDhakaCharge: number;
  outsideDhakaCharge: number;
  countdownDays: number;
  countdownHours: number;
  whatsappNumber: string;
  waHref: string;
  telHref: string;
  ctaText: string;
  packageSummaryText: string;
  benefitsHeading: string;
  benefitsIntroText: string;
  benefitsList: string[];
  whyChooseHeading: string;
  whyChooseList: string[];
  checkoutHeading: string;
  showReviews: boolean;
  showPackages: boolean;
  showCheckout: boolean;
  reviewsHeading: string;
  reviewsList: ReviewItem[];
  packagesHeading: string;
  packagesList: PackageOption[];
  orderFormConfig: OrderFormConfig;
  paymentMethods: { bkash: boolean; nagad: boolean; cod: boolean };
  images: string[];
  primaryImage: string;
  secondaryImage: string;
  tertiaryImage: string;
}

export function resolveTemplateContent(
  data: LandingPageData,
  fallbackImages: string[],
  defaults?: {
    productTitle?: string;
    brandName?: string;
    benefitsHeading?: string;
    benefitsIntro?: string;
    benefits?: string[];
    whyChooseHeading?: string;
    whyChoose?: string[];
    ctaText?: string;
    regularPrice?: number;
    offerPrice?: number;
    unitLabel?: string;
  }
): ResolvedTemplateContent {
  const productTitle = (data?.productTitle || '').trim() || defaults?.productTitle || 'আপনার পণ্য';
  const brandName = (data?.brandName || '').trim() || defaults?.brandName || 'OFFICIAL BD STORE';
  const category = (data?.productCategory || '').trim() || 'অনলাইন স্টোর';
  const badgeTag = (data?.heroBadgeTag || '').trim() || category;
  const unitLabel = (data?.unitLabel || '').trim() || defaults?.unitLabel || 'পিস';

  const regularPrice = Math.max(
    1,
    Number(data?.regularPrice) || defaults?.regularPrice || 1200
  );
  const rawOffer = Number(data?.offerPrice) || defaults?.offerPrice || regularPrice;
  const applyOffer = data?.applyOffer ?? true;
  const offerPrice = applyOffer ? Math.max(1, rawOffer) : regularPrice;
  const unitPrice = offerPrice;
  const discountPercent =
    applyOffer && regularPrice > offerPrice
      ? Math.round(((regularPrice - offerPrice) / regularPrice) * 100)
      : 0;

  const insideDhakaCharge = Math.max(0, Number(data?.insideDhakaCharge ?? 70));
  const outsideDhakaCharge = Math.max(0, Number(data?.outsideDhakaCharge ?? 120));
  const countdownDays = Math.max(0, Number(data?.countdownDays ?? 0));
  const countdownHours = Math.max(0, Number(data?.countdownHours ?? 11));

  const whatsappNumber = (data?.whatsappNumber || '').trim() || '01869721691';
  const cleanDigits = whatsappNumber.replace(/\D/g, '');
  const waDigits = cleanDigits.startsWith('88')
    ? cleanDigits
    : cleanDigits.startsWith('0')
    ? `88${cleanDigits}`
    : cleanDigits;
  const waHref = `https://wa.me/${waDigits || '8801869721691'}`;
  const telHref = `tel:${cleanDigits || '01869721691'}`;

  const parsedBenefits = (data?.keyBenefits || '')
    .split('\n')
    .map((l) => l.replace(/^[•\-*]\s*/, '').trim())
    .filter(Boolean);
  const benefitsList =
    parsedBenefits.length > 0
      ? parsedBenefits
      : defaults?.benefits || [
          `${productTitle} ১০০% অরিজিনাল ও মানসম্মত।`,
          'সারা বাংলাদেশে ক্যাশ অন ডেলিভারিতে অর্ডার করতে পারবেন।',
          'প্রিমিয়াম প্যাকেজিং ও দ্রুত হোম ডেলিভারি।',
          'হাতে পেয়ে চেক করে মূল্য পরিশোধের সুবিধা।',
        ];

  const parsedWhy = (data?.whyChoosePoints || '')
    .split('\n')
    .map((l) => l.replace(/^[•\-*]\s*/, '').trim())
    .filter(Boolean);
  const whyChooseList =
    parsedWhy.length > 0
      ? parsedWhy
      : defaults?.whyChoose || [
          '১০০% অরিজিনাল ও বাছাইকৃত পণ্য।',
          'কোনো অগ্রিম টাকা ছাড়াই ক্যাশ অন ডেলিভারি।',
          'সারা বাংলাদেশে ২৪–৭২ ঘণ্টার মধ্যে দ্রুত ডেলিভারি।',
          'পছন্দ না হলে সহজ রিটার্ন ও এক্সচেঞ্জ সুবিধা।',
        ];

  const rawImgs = (Array.isArray(data?.productImages) ? data.productImages : []).filter(
    (s): s is string => typeof s === 'string' && s.trim().length > 0
  );
  const safeFallbacks = fallbackImages.length > 0 ? fallbackImages : ['/assets/templates8/images/kalojira_honey_jars_1798420579624.jpg'];
  const images = rawImgs.length > 0 ? rawImgs : safeFallbacks;
  const primaryImage = images[0];
  const secondaryImage = images[1] || safeFallbacks[1] || primaryImage;
  const tertiaryImage = images[2] || safeFallbacks[2] || secondaryImage;

  const defaultReviews: ReviewItem[] = [
    {
      name: 'মাহমুদুল হাসান',
      city: 'ঢাকা',
      tag: 'ভেরিফায়েড ক্রেতা',
      quote: `${productTitle} ব্যবহার করে দারুণ অভিজ্ঞতা পেয়েছি। প্যাকেজিং বেশ প্রিমিয়াম ও ডেলিভারি ফাস্ট ছিল।`,
    },
    {
      name: 'নুসরাত জাহান',
      city: 'চট্টগ্রাম',
      tag: 'ক্যাশ অন ডেলিভারি',
      quote: 'একদম আসল পণ্য পেয়েছি। হাতে পেয়ে দেখে তারপর টাকা পরিশোধ করেছি।',
    },
    {
      name: 'রফিকুল ইসলাম',
      city: 'সিলেট',
      tag: 'রিপিট কাস্টমার',
      quote: `${brandName}-এর সার্ভিস খুবই ভালো। পরিবারের জন্য আবারও অর্ডার করেছি।`,
    },
  ];
  const validCustomReviews = (Array.isArray(data?.customReviews) ? data.customReviews : []).filter(
    (r) => r && typeof r.quote === 'string' && r.quote.trim()
  );

  const defaultPackages: PackageOption[] = [
    {
      qty: 1,
      name: `১ ${unitLabel} স্ট্যান্ডার্ড প্যাক`,
      tag: 'রেগুলার অফার',
      desc: `১ ${unitLabel} ${productTitle}`,
      price: unitPrice,
      oldPrice: regularPrice,
      popular: false,
    },
    {
      qty: 2,
      name: `২ ${unitLabel} জনপ্রিয় কম্বো`,
      tag: 'সবচেয়ে বেশি বিক্রিত',
      desc: `২ ${unitLabel} ${productTitle} + দ্রুত ডেলিভারি`,
      price: unitPrice * 2,
      oldPrice: regularPrice * 2,
      popular: true,
    },
    {
      qty: 3,
      name: `৩ ${unitLabel} ফ্যামিলি প্যাক`,
      tag: 'সর্বোচ্চ সাশ্রয়ী',
      desc: `৩ ${unitLabel} ${productTitle} + সুরক্ষিত বক্স`,
      price: unitPrice * 3,
      oldPrice: regularPrice * 3,
      popular: false,
    },
  ];
  const validCustomPackages = (Array.isArray(data?.customPackages) ? data.customPackages : []).filter(
    (p) => p && typeof p.name === 'string' && p.name.trim()
  );

  return {
    productTitle,
    brandName,
    category,
    badgeTag,
    unitLabel,
    regularPrice,
    offerPrice,
    applyOffer,
    unitPrice,
    discountPercent,
    insideDhakaCharge,
    outsideDhakaCharge,
    countdownDays,
    countdownHours,
    whatsappNumber,
    waHref,
    telHref,
    ctaText: (data?.ctaButtonText || '').trim() || defaults?.ctaText || 'অর্ডার করতে চাই',
    packageSummaryText:
      (data?.packageSummaryText || '').trim() ||
      `১ ${unitLabel} ${productTitle} — মাত্র ৳${unitPrice} টাকা`,
    benefitsHeading:
      (data?.benefitsHeading || '').trim() ||
      defaults?.benefitsHeading ||
      `${productTitle} কেন নেবেন?`,
    benefitsIntroText:
      (data?.benefitsIntroText || '').trim() ||
      defaults?.benefitsIntro ||
      `${productTitle} সর্বোচ্চ মান ও যত্নে প্রস্তুত করে সারা বাংলাদেশে দ্রুত পৌঁছে দেওয়া হয়।`,
    benefitsList,
    whyChooseHeading:
      (data?.whyChooseHeading || '').trim() ||
      defaults?.whyChooseHeading ||
      `আমাদের থেকে কেন ${productTitle} নিবেন?`,
    whyChooseList,
    checkoutHeading:
      (data?.checkoutHeading || '').trim() || 'অর্ডার করতে নিচের ফর্মটি পূরণ করুন',
    showReviews: data?.sections?.showReviews ?? false,
    showPackages: data?.sections?.showPackages ?? false,
    showCheckout: data?.sections?.showCheckout ?? true,
    reviewsHeading:
      (data?.reviewsHeading || '').trim() || 'সম্মানিত কাস্টমার রিভিউ ও অভিজ্ঞতা',
    reviewsList: validCustomReviews.length > 0 ? validCustomReviews : defaultReviews,
    packagesHeading:
      (data?.packagesHeading || '').trim() || 'আপনার পছন্দের প্যাকেজটি বেছে নিন',
    packagesList: validCustomPackages.length > 0 ? validCustomPackages : defaultPackages,
    orderFormConfig: data?.orderFormConfig || {},
    paymentMethods: data?.paymentMethods || { bkash: true, nagad: true, cod: true },
    images,
    primaryImage,
    secondaryImage,
    tertiaryImage,
  };
}

export function buildOrderRecord(input: {
  orderNumber: string;
  productTitle: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  quantity: number;
  subtotal: number;
  deliveryCharge: number;
  deliveryArea: 'inside' | 'outside';
  paymentMethod: 'cod' | 'bkash' | 'nagad';
  totalAmount: number;
  notes?: string;
}): OrderRecord {
  return {
    id: input.orderNumber,
    customerName: input.customerName,
    customerPhone: input.customerPhone,
    customerAddress: input.customerAddress,
    packageTitle: input.productTitle,
    packagePrice: input.quantity > 0 ? Math.round(input.subtotal / input.quantity) : input.subtotal,
    quantity: input.quantity,
    deliveryFee: input.deliveryCharge,
    deliveryArea: input.deliveryArea,
    paymentMethod: input.paymentMethod,
    grandTotal: input.totalAmount,
    status: 'pending',
    createdAt: new Date().toISOString(),
    notes: input.notes,
  };
}

export interface NewTemplateOverrides {
  hotline: string;
  telHref: string;
  productName: string;
  customTitle: string | null;
  price: number;
  hasCustomPrice: boolean;
  heroImage: string;
  secondaryImage: string;
  tertiaryImage: string;
  headerTitle: string;
  packages?: Array<{
    id: string;
    label: string;
    price: number;
    regularPrice?: number;
    badge?: string;
  }>;
}

export function resolveNewTemplateOverrides(
  data: LandingPageData | undefined,
  defaults: {
    productName: string;
    price: number;
    headerTitle: string;
    heroImage: string;
    secondaryImage?: string;
    tertiaryImage?: string;
    packages?: Array<{
      id: string;
      label: string;
      price: number;
      regularPrice?: number;
      badge?: string;
    }>;
  }
): NewTemplateOverrides {
  const rawPhone = (data?.whatsappNumber || '').trim();
  const hotline = rawPhone || '01804983626';
  const cleanDigits = hotline.replace(/[^\d+]/g, '') || '01804983626';

  const rawTitle = (data?.productTitle || '').trim();
  const customTitle = rawTitle && rawTitle !== 'আপনার পণ্য' ? rawTitle : null;

  const hasCustomPrice = Boolean(
    data &&
      ((data.applyOffer !== false && Number(data.offerPrice) > 0) ||
        (data.applyOffer === false && Number(data.regularPrice) > 0))
  );
  const price = hasCustomPrice
    ? Math.max(
        1,
        data?.applyOffer !== false
          ? Number(data?.offerPrice) || defaults.price
          : Number(data?.regularPrice) || defaults.price
      )
    : defaults.price;

  const imgs = Array.isArray(data?.productImages)
    ? data.productImages.filter((u): u is string => typeof u === 'string' && u.trim().length > 0)
    : [];

  const validCustomPkgs = Array.isArray(data?.customPackages)
    ? data.customPackages.filter((p) => p && typeof p.name === 'string' && p.name.trim().length > 0)
    : [];

  const mappedPkgs =
    validCustomPkgs.length > 0
      ? validCustomPkgs.map((p, idx) => ({
          id: `custom-pkg-${idx + 1}`,
          label: p.name.trim(),
          price: Math.max(1, Number(p.price) || price),
          regularPrice: p.oldPrice && Number(p.oldPrice) > 0 ? Number(p.oldPrice) : undefined,
          badge: p.tag?.trim() || undefined,
        }))
      : defaults.packages;

  return {
    hotline,
    telHref: `tel:${cleanDigits}`,
    productName: customTitle || defaults.productName,
    customTitle,
    price,
    hasCustomPrice,
    heroImage: imgs[0] || defaults.heroImage,
    secondaryImage: imgs[1] || defaults.secondaryImage || imgs[0] || defaults.heroImage,
    tertiaryImage: imgs[2] || defaults.tertiaryImage || imgs[1] || defaults.heroImage,
    headerTitle: (data?.checkoutHeading || '').trim() || defaults.headerTitle,
    packages: mappedPkgs,
  };
}

