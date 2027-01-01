import type { LandingTemplateId } from './landingTemplates';
import type { PackageOption } from '../components/GeneratedEcommerceLandingPage';

export interface TemplateFormFields {
  /** ব্র্যান্ড / শপের নাম */
  brand: boolean;
  /** হিরো ব্যাজ / ট্যাগ */
  badge: boolean;
  /** ক্যাটাগরি সিলেক্ট */
  category: boolean;
  /** সংক্ষিপ্ত বিবরণ / ইন্ট্রো */
  intro: boolean;
  /** CTA বাটনের লেখা */
  ctaText: boolean;
  /** উপকারিতা তালিকা (Benefits) */
  benefits: boolean;
  /** কেন আমাদের থেকে নেবেন (Why Choose) */
  whyChoose: boolean;
  /** অফার কাউন্টডাউন টাইমার */
  countdown: boolean;
  /** কম্বো / প্যাকেজ অপশন সরাসরি অর্ডার ফর্মে */
  packages: boolean;
  /** অপশনাল প্যাকেজ সেকশন টগল (টেমপ্লেট ১–৮) */
  optionalPackagesToggle: boolean;
  /** অপশনাল রিভিউ সেকশন (টেমপ্লেট ১–৮) */
  reviews: boolean;
  /** ঢাকার ভেতরে ও বাইরে ডেলিভারি চার্জ (OrderFormThree) */
  deliveryCharges: boolean;
  /** পেমেন্ট মাধ্যম (COD / bKash / Nagad) */
  paymentMethods: boolean;
  /** হটলাইন / WhatsApp / পেমেন্ট নম্বর */
  hotline: boolean;
  /** অর্ডার ফর্মের শিরোনাম */
  orderFormHeading: boolean;
  /** টেমপ্লেটে কয়টি মূল ছবি ব্যবহৃত হয় */
  imageSlots: number;
  /** রঙ / ভ্যারিয়েন্ট অপশন আছে কি */
  hasColorPicker: boolean;
  /** সাইজ অপশন আছে কি */
  hasSizePicker: boolean;
  /** ওজন সিলেক্টর আছে কি */
  hasWeightPicker: boolean;
}

export interface TemplateFormConfig {
  id: LandingTemplateId;
  formType: 'OrderFormOne' | 'OrderFormTwo' | 'OrderFormThree';
  /** ফর্মের উপরে এক লাইনের সংক্ষিপ্ত সারাংশ */
  summaryText: string;
  /** অর্ডার ফর্মের ডিফল্ট শিরোনাম */
  defaultCheckoutHeading: string;
  /** ডিফল্ট কম্বো প্যাকেজ (যে টেমপ্লেটে বিল্ট-ইন প্যাকেজ আছে) */
  defaultPackages?: PackageOption[];
  fields: TemplateFormFields;
}

const CLASSIC_BASE_FIELDS: TemplateFormFields = {
  brand: true,
  badge: true,
  category: true,
  intro: true,
  ctaText: true,
  benefits: true,
  whyChoose: true,
  countdown: false,
  packages: false,
  optionalPackagesToggle: true,
  reviews: true,
  deliveryCharges: false,
  paymentMethods: true,
  hotline: true,
  orderFormHeading: true,
  imageSlots: 3,
  hasColorPicker: false,
  hasSizePicker: false,
  hasWeightPicker: false,
};

const NEW_TEMPLATE_BASE_FIELDS: TemplateFormFields = {
  brand: false,
  badge: false,
  category: false,
  intro: false,
  ctaText: false,
  benefits: false,
  whyChoose: false,
  countdown: false,
  packages: false,
  optionalPackagesToggle: false,
  reviews: false,
  deliveryCharges: false,
  paymentMethods: false,
  hotline: true,
  orderFormHeading: true,
  imageSlots: 2,
  hasColorPicker: false,
  hasSizePicker: false,
  hasWeightPicker: false,
};

export const TEMPLATE_FORM_CONFIGS: Record<LandingTemplateId, TemplateFormConfig> = {
  'template-1': {
    id: 'template-1',
    formType: 'OrderFormOne',
    summaryText: 'ব্র্যান্ড, পণ্যের নাম, বিবরণ, উপকারিতা তালিকা, ছবি ও ক্যাশ অন ডেলিভারি ফর্ম',
    defaultCheckoutHeading: 'অর্ডার করতে নিচের ফর্মটি পূরণ করুন',
    fields: {
      ...CLASSIC_BASE_FIELDS,
      whyChoose: false,
      imageSlots: 1,
    },
  },
  'template-2': {
    id: 'template-2',
    formType: 'OrderFormTwo',
    summaryText: 'হেডার ব্যানার, ২-কলাম সুবিধা, কেন কিনবেন, ছবি ও OrderFormTwo চেকআউট',
    defaultCheckoutHeading: 'অর্ডার করতে নিচের ফর্মটি পূরণ করুন',
    fields: {
      ...CLASSIC_BASE_FIELDS,
      deliveryCharges: true,
      imageSlots: 2,
    },
  },
  'template-3': {
    id: 'template-3',
    formType: 'OrderFormOne',
    summaryText: '৫-ছবির গ্যালারি, বৈশিষ্ট্য, কেন নেবেন, WhatsApp কল ও অর্ডার ফর্ম',
    defaultCheckoutHeading: 'অর্ডার করতে নিচের ফর্মটি পূরণ করুন',
    fields: {
      ...CLASSIC_BASE_FIELDS,
      imageSlots: 5,
    },
  },
  'template-4': {
    id: 'template-4',
    formType: 'OrderFormThree',
    summaryText: 'উপকারিতা কার্ড, ৬-বক্স ট্রাস্ট পয়েন্ট, ডেলিভারি চার্জ ও বিকাশ/নগদ/COD ফর্ম',
    defaultCheckoutHeading: 'অর্ডার করতে নিচের ফর্মটি পূরণ করুন',
    fields: {
      ...CLASSIC_BASE_FIELDS,
      deliveryCharges: true,
      imageSlots: 3,
    },
  },
  'template-5': {
    id: 'template-5',
    formType: 'OrderFormOne',
    summaryText: 'ডার্ক হিরো, সুবিধা, রিভিউ কার্ড, অফার ব্যানার ও অর্ডার ফর্ম',
    defaultCheckoutHeading: 'অর্ডার করতে নিচের ফর্মটি পূরণ করুন',
    fields: {
      ...CLASSIC_BASE_FIELDS,
      imageSlots: 3,
    },
  },
  'template-6': {
    id: 'template-6',
    formType: 'OrderFormThree',
    summaryText: 'কার্ভড হিরো, চেকলিস্ট, হটলাইন নম্বর, ডেলিভারি চার্জ ও বিকাশ/নগদ/COD ফর্ম',
    defaultCheckoutHeading: 'অর্ডার করতে নিচের ফর্মটি পূরণ করুন',
    fields: {
      ...CLASSIC_BASE_FIELDS,
      deliveryCharges: true,
      imageSlots: 3,
    },
  },
  'template-7': {
    id: 'template-7',
    formType: 'OrderFormThree',
    summaryText: 'রয়্যাল মেরুন হিরো, তুলনা কার্ড, কল ব্যানার, ডেলিভারি চার্জ ও বিকাশ/নগদ/COD ফর্ম',
    defaultCheckoutHeading: 'অর্ডার করতে নিচের ফর্মটি পূরণ করুন',
    fields: {
      ...CLASSIC_BASE_FIELDS,
      deliveryCharges: true,
      imageSlots: 3,
    },
  },
  'template-8': {
    id: 'template-8',
    formType: 'OrderFormThree',
    summaryText: 'অফার কাউন্টডাউন টাইমার, উপকারিতা, রিভিউ, ডেলিভারি চার্জ ও বিকাশ/নগদ/COD ফর্ম',
    defaultCheckoutHeading: 'অর্ডার করতে নিচের ফর্মটি পূরণ করুন',
    fields: {
      ...CLASSIC_BASE_FIELDS,
      countdown: true,
      deliveryCharges: true,
      imageSlots: 3,
    },
  },

  // === New Templates 9–28 (Exact All-landing-Page- Designs) ===
  'template-9': {
    id: 'template-9',
    formType: 'OrderFormOne',
    summaryText: 'পাঞ্জাবি টেমপ্লেট: রঙ ও সাইজ সিলেক্টর, ৩টি ছবি, ২টি কম্বো প্যাক ও অর্ডার ফর্ম',
    defaultCheckoutHeading: 'সাইজ ও রঙ নিশ্চিত করে অর্ডার ফর্ম পূরণ করুন',
    defaultPackages: [
      { qty: 1, name: '১ পিস পাঞ্জাবি', tag: '', desc: '', price: 1290, oldPrice: 1950, popular: false },
      { qty: 2, name: '২ পিস ফ্যামিলি কম্বো (যেকোনো ২টি রঙ)', tag: 'ফ্রি হোম ডেলিভারি ও সাশ্রয়!', desc: '', price: 2390, oldPrice: 3900, popular: true },
    ],
    fields: {
      ...NEW_TEMPLATE_BASE_FIELDS,
      packages: true,
      imageSlots: 3,
      hasColorPicker: true,
      hasSizePicker: true,
    },
  },
  'template-10': {
    id: 'template-10',
    formType: 'OrderFormThree',
    summaryText: 'জামদানি শাড়ি টেমপ্লেট: রঙ বাছাই, ৩টি ছবি, ২টি কম্বো প্যাক, ডেলিভারি চার্জ ও বিকাশ/নগদ/COD ফর্ম',
    defaultCheckoutHeading: 'পছন্দের রঙ ও বক্স অপশন বেছে ফর্মটি পূরণ করুন',
    defaultPackages: [
      { qty: 1, name: '১ পিস ঢাকাই জামদানি + ম্যাচিং ব্লাউজ', tag: '', desc: '', price: 1950, oldPrice: 3200, popular: false },
      { qty: 2, name: 'উৎসব গিফট বক্স: ২টি শাড়ি + ফ্রি ডেলিভারি', tag: '২২০৳ সাশ্রয় ও ফ্রি ডেলিভারি!', desc: '', price: 3690, oldPrice: 6400, popular: true },
    ],
    fields: {
      ...NEW_TEMPLATE_BASE_FIELDS,
      packages: true,
      deliveryCharges: true,
      imageSlots: 3,
      hasColorPicker: true,
    },
  },
  'template-11': {
    id: 'template-11',
    formType: 'OrderFormThree',
    summaryText: 'স্মার্টওয়াচ টেমপ্লেট: কালার/ফিনিশ সিলেক্টর, ২টি ছবি, ডেলিভারি চার্জ ও বিকাশ/নগদ/COD ফর্ম',
    defaultCheckoutHeading: 'কালার নিশ্চিত করে অর্ডার ফর্মটি পূরণ করুন',
    fields: {
      ...NEW_TEMPLATE_BASE_FIELDS,
      deliveryCharges: true,
      imageSlots: 2,
      hasColorPicker: true,
    },
  },
  'template-12': {
    id: 'template-12',
    formType: 'OrderFormOne',
    summaryText: 'ট্রিমার টেমপ্লেট: ২টি ছবি, ২টি কম্বো প্যাক ও অর্ডার ফর্ম',
    defaultCheckoutHeading: 'অর্ডার করতে নিচের ফর্মটি পূরণ করুন',
    defaultPackages: [
      { qty: 1, name: '১ সেট ভিন্টেজ T9 ট্রিমার (+ ৪টি চিরুনি ও Type-C কেবল)', tag: '', desc: '', price: 890, oldPrice: 1650, popular: false },
      { qty: 2, name: '২ সেট কম্বো (নিজের + গিফটের জন্য)', tag: 'ফ্রি হোম ডেলিভারি ও সাশ্রয়!', desc: '', price: 1650, oldPrice: 3300, popular: true },
    ],
    fields: {
      ...NEW_TEMPLATE_BASE_FIELDS,
      packages: true,
      imageSlots: 2,
    },
  },
  'template-13': {
    id: 'template-13',
    formType: 'OrderFormOne',
    summaryText: 'সিকিউরিটি ক্যামেরা টেমপ্লেট: ২টি ছবি, স্টিকি কল বার ও অর্ডার ফর্ম',
    defaultCheckoutHeading: 'ক্যামেরাটি অর্ডার করতে নিচের তথ্য দিন',
    fields: {
      ...NEW_TEMPLATE_BASE_FIELDS,
      imageSlots: 2,
    },
  },
  'template-14': {
    id: 'template-14',
    formType: 'OrderFormOne',
    summaryText: 'হেয়ার অয়েল টেমপ্লেট: ২টি ছবি, ২টি কম্বো প্যাক, স্টিকি কল বার ও অর্ডার ফর্ম',
    defaultCheckoutHeading: 'হেয়ার অয়েল অর্ডার করতে নিচের ফর্মটি পূরণ করুন',
    defaultPackages: [
      { qty: 1, name: '১ বোতল (২০০ মিলি)', tag: '', desc: '', price: 590, oldPrice: 850, popular: false },
      { qty: 2, name: '২ বোতল ফ্যামিলি কম্বো (৪০০ মিলি)', tag: 'সেরা সাশ্রয়', desc: '', price: 1100, oldPrice: 1700, popular: true },
    ],
    fields: {
      ...NEW_TEMPLATE_BASE_FIELDS,
      packages: true,
      imageSlots: 2,
    },
  },
  'template-15': {
    id: 'template-15',
    formType: 'OrderFormOne',
    summaryText: 'ফেস সিরাম টেমপ্লেট: ২টি ছবি, স্টিকি কল বার ও অর্ডার ফর্ম',
    defaultCheckoutHeading: 'সিরামটি অর্ডার করতে নিচের ফর্মটি পূরণ করুন',
    fields: {
      ...NEW_TEMPLATE_BASE_FIELDS,
      imageSlots: 2,
    },
  },
  'template-16': {
    id: 'template-16',
    formType: 'OrderFormThree',
    summaryText: 'নাইট ক্রিম টেমপ্লেট: ২টি ছবি, ডেলিভারি চার্জ ও বিকাশ/নগদ/COD ফর্ম',
    defaultCheckoutHeading: 'ক্রিমটি অর্ডার করতে নিচের ফর্মটি পূরণ করুন',
    fields: {
      ...NEW_TEMPLATE_BASE_FIELDS,
      deliveryCharges: true,
      imageSlots: 2,
    },
  },
  'template-17': {
    id: 'template-17',
    formType: 'OrderFormOne',
    summaryText: 'জুসার ব্লেন্ডার টেমপ্লেট: ২টি ছবি, স্টিকি কল বার ও অর্ডার ফর্ম',
    defaultCheckoutHeading: 'জুসার ব্লেন্ডার অর্ডার করতে নিচের তথ্য দিন',
    fields: {
      ...NEW_TEMPLATE_BASE_FIELDS,
      imageSlots: 2,
    },
  },
  'template-18': {
    id: 'template-18',
    formType: 'OrderFormThree',
    summaryText: 'ভেজিটেবল চপার টেমপ্লেট: ২টি ছবি, ডেলিভারি চার্জ ও বিকাশ/নগদ/COD ফর্ম',
    defaultCheckoutHeading: 'চপার সেট অর্ডার করতে নিচের তথ্য দিন',
    fields: {
      ...NEW_TEMPLATE_BASE_FIELDS,
      deliveryCharges: true,
      imageSlots: 2,
    },
  },
  'template-19': {
    id: 'template-19',
    formType: 'OrderFormThree',
    summaryText: 'অর্থোপেডিক বালিশ টেমপ্লেট: ২টি ছবি, ডেলিভারি চার্জ ও বিকাশ/নগদ/COD ফর্ম',
    defaultCheckoutHeading: 'অর্থোপেডিক বালিশ অর্ডার করতে নিচের তথ্য দিন',
    fields: {
      ...NEW_TEMPLATE_BASE_FIELDS,
      deliveryCharges: true,
      imageSlots: 2,
    },
  },
  'template-20': {
    id: 'template-20',
    formType: 'OrderFormThree',
    summaryText: 'পশ্চার বেল্ট টেমপ্লেট: সাইজ সিলেক্টর, ২টি ছবি, ডেলিভারি চার্জ ও বিকাশ/নগদ/COD ফর্ম',
    defaultCheckoutHeading: 'সাইজ নিশ্চিত করে অর্ডার ফর্মটি পূরণ করুন',
    fields: {
      ...NEW_TEMPLATE_BASE_FIELDS,
      deliveryCharges: true,
      imageSlots: 2,
      hasSizePicker: true,
    },
  },
  'template-21': {
    id: 'template-21',
    formType: 'OrderFormOne',
    summaryText: 'হট ওয়াটার ব্যাগ টেমপ্লেট: ২টি ছবি, ২টি কম্বো প্যাক, স্টিকি কল বার ও অর্ডার ফর্ম',
    defaultCheckoutHeading: 'সেঁক ব্যাগ অর্ডার করতে নিচের তথ্য দিন',
    defaultPackages: [
      { qty: 1, name: '১ পিস সেঁক ব্যাগ (কেবলসহ)', tag: '', desc: '', price: 490, oldPrice: 750, popular: false },
      { qty: 2, name: '২ পিস ফ্যামিলি সেট (বাবা-মায়ের জন্য)', tag: 'সেরা সাশ্রয়', desc: '', price: 890, oldPrice: 1500, popular: true },
    ],
    fields: {
      ...NEW_TEMPLATE_BASE_FIELDS,
      packages: true,
      imageSlots: 2,
    },
  },
  'template-22': {
    id: 'template-22',
    formType: 'OrderFormThree',
    summaryText: 'ম্যাসাজ গান টেমপ্লেট: ২টি ছবি, ডেলিভারি চার্জ ও বিকাশ/নগদ/COD ফর্ম',
    defaultCheckoutHeading: 'ম্যাসাজ গান অর্ডার করতে নিচের তথ্য দিন',
    fields: {
      ...NEW_TEMPLATE_BASE_FIELDS,
      deliveryCharges: true,
      imageSlots: 2,
    },
  },
  'template-23': {
    id: 'template-23',
    formType: 'OrderFormOne',
    summaryText: 'লেদার ওয়ালেট টেমপ্লেট: ২টি ছবি, ২টি কম্বো প্যাক, স্টিকি কল বার ও অর্ডার ফর্ম',
    defaultCheckoutHeading: 'ওয়ালেট অর্ডার করতে নিচের তথ্য দিন',
    defaultPackages: [
      { qty: 1, name: '১টি খাঁটি চামড়ার ওয়ালেট (বক্সসহ)', tag: '', desc: '', price: 890, oldPrice: 1350, popular: false },
      { qty: 2, name: 'ওয়ালেট + ম্যাচিং লেদার বেল্ট গিফট কম্বো', tag: 'সেরা গিফট সেট', desc: '', price: 1590, oldPrice: 2450, popular: true },
    ],
    fields: {
      ...NEW_TEMPLATE_BASE_FIELDS,
      packages: true,
      imageSlots: 2,
    },
  },
  'template-24': {
    id: 'template-24',
    formType: 'OrderFormThree',
    summaryText: 'ব্যাকপ্যাক টেমপ্লেট: কালার সিলেক্টর, ২টি ছবি, ২টি কম্বো প্যাক, ডেলিভারি চার্জ ও বিকাশ/নগদ/COD ফর্ম',
    defaultCheckoutHeading: 'ব্যাকপ্যাক অর্ডার করতে নিচের তথ্য দিন',
    defaultPackages: [
      { qty: 1, name: '১টি অ্যান্টি-থেফট ব্যাকপ্যাক', tag: '', desc: '', price: 1490, oldPrice: 2200, popular: false },
      { qty: 2, name: 'ব্যাকপ্যাক + আলাদা ওয়াটারপ্রুফ রেইন কভার কম্বো', tag: 'ট্র্যাভেল কম্বো', desc: '', price: 1690, oldPrice: 2650, popular: true },
    ],
    fields: {
      ...NEW_TEMPLATE_BASE_FIELDS,
      packages: true,
      deliveryCharges: true,
      imageSlots: 2,
      hasColorPicker: true,
    },
  },
  'template-25': {
    id: 'template-25',
    formType: 'OrderFormOne',
    summaryText: 'ক্রোনোগ্রাফ ঘড়ি টেমপ্লেট: ২টি ছবি, ২টি গিফট প্যাক ও অর্ডার ফর্ম',
    defaultCheckoutHeading: 'ঘড়িটি অর্ডার করতে নিচের তথ্য দিন',
    defaultPackages: [
      { qty: 1, name: 'স্টিল ব্রেসলেট ওয়াচ + ভেলভেট বক্স', tag: '', desc: '', price: 1890, oldPrice: 2950, popular: false },
      { qty: 2, name: 'ডুয়াল-স্ট্র্যাপ গিফট এডিশন (স্টিল + লেদার স্ট্র্যাপ)', tag: 'সেরা গিফট', desc: '', price: 2290, oldPrice: 3600, popular: true },
    ],
    fields: {
      ...NEW_TEMPLATE_BASE_FIELDS,
      packages: true,
      imageSlots: 2,
    },
  },
  'template-26': {
    id: 'template-26',
    formType: 'OrderFormOne',
    summaryText: 'পাবনার ঘি টেমপ্লেট: ওজন সিলেক্টর, ২টি ছবি, ২টি জার প্যাক ও অর্ডার ফর্ম',
    defaultCheckoutHeading: 'খাঁটি ঘি অর্ডার করতে নিচের তথ্য দিন',
    defaultPackages: [
      { qty: 1, name: '৫০০ গ্রাম কাঁচের জার', tag: '', desc: '', price: 950, oldPrice: 1350, popular: false },
      { qty: 2, name: '১ কেজি ফ্যামিলি জার', tag: '৫০৳ সাশ্রয় ও সেরা পছন্দ', desc: '', price: 1850, oldPrice: 2700, popular: true },
    ],
    fields: {
      ...NEW_TEMPLATE_BASE_FIELDS,
      packages: true,
      imageSlots: 2,
      hasWeightPicker: true,
    },
  },
  'template-27': {
    id: 'template-27',
    formType: 'OrderFormThree',
    summaryText: 'সরিষার তেল টেমপ্লেট: ২টি ছবি, ২টি প্যাক, ডেলিভারি চার্জ ও বিকাশ/নগদ/COD ফর্ম',
    defaultCheckoutHeading: 'সরিষার তেল অর্ডার করতে নিচের তথ্য দিন',
    defaultPackages: [
      { qty: 1, name: '২ লিটার ফুড-গ্রেড বোতল', tag: '', desc: '', price: 780, oldPrice: 990, popular: false },
      { qty: 2, name: '৫ লিটার ফ্যামিলি জার (মাসিক প্যাক)', tag: 'সেরা সাশ্রয় ও জনপ্রিয়', desc: '', price: 1890, oldPrice: 2475, popular: true },
    ],
    fields: {
      ...NEW_TEMPLATE_BASE_FIELDS,
      packages: true,
      deliveryCharges: true,
      imageSlots: 2,
    },
  },
  'template-28': {
    id: 'template-28',
    formType: 'OrderFormOne',
    summaryText: 'হানি নাটস টেমপ্লেট: ২টি ছবি, ২টি জার প্যাক ও অর্ডার ফর্ম',
    defaultCheckoutHeading: 'হানি নাটস অর্ডার করতে নিচের তথ্য দিন',
    defaultPackages: [
      { qty: 1, name: '৫০০ গ্রাম কাঁচের জার', tag: '', desc: '', price: 890, oldPrice: 1350, popular: false },
      { qty: 2, name: '১ কেজি ফ্যামিলি জার', tag: '৯০৳ সাশ্রয় ও সেরা অফার', desc: '', price: 1690, oldPrice: 2700, popular: true },
    ],
    fields: {
      ...NEW_TEMPLATE_BASE_FIELDS,
      packages: true,
      imageSlots: 2,
    },
  },
};

export function getTemplateFormConfig(templateId?: LandingTemplateId): TemplateFormConfig {
  if (!templateId) return TEMPLATE_FORM_CONFIGS['template-1'];
  return TEMPLATE_FORM_CONFIGS[templateId] || TEMPLATE_FORM_CONFIGS['template-1'];
}
