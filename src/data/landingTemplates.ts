export type TemplateCategory = 'classic';

export type FramexLayoutEngine = 'classic';

export type PresetNicheKey =
  | 'honey'
  | 'dates'
  | 'mango'
  | 'ghee'
  | 'moringa'
  | 'nuts'
  | 'saree'
  | 'kurti'
  | 'three-piece'
  | 'borkha'
  | 'fashion'
  | 'sneakers'
  | 'leather'
  | 'watch'
  | 'gadget'
  | 'electronics'
  | 'skincare'
  | 'beauty'
  | 'attar'
  | 'jewellery'
  | 'kitchen'
  | 'craft'
  | 'bedsheet'
  | 'home'
  | 'toy'
  | 'grocery'
  | 'pets'
  | 'gift';

export type LandingTemplateId =
  | 'template-1'
  | 'template-2'
  | 'template-3'
  | 'template-4'
  | 'template-5'
  | 'template-6'
  | 'template-7'
  | 'template-8'
  | 'template-9'
  | 'template-10'
  | 'template-11'
  | 'template-12'
  | 'template-13'
  | 'template-14'
  | 'template-15'
  | 'template-16'
  | 'template-17'
  | 'template-18'
  | 'template-19'
  | 'template-20'
  | 'template-21'
  | 'template-22'
  | 'template-23'
  | 'template-24'
  | 'template-25'
  | 'template-26'
  | 'template-27'
  | 'template-28';

export interface LandingTemplateMeta {
  id: LandingTemplateId;
  name: string;
  englishName: string;
  category: TemplateCategory;
  engine: FramexLayoutEngine;
  groupName: string;
  nicheKey: PresetNicheKey;
  description: string;
  previewImage: string;
  primaryColor: string;
  accentColor: string;
  ctaColor: string;
  pageBg?: string;
  topBarBg?: string;
  serifHeading?: boolean;
  darkMode?: boolean;
  defaultSample?: {
    brandName: string;
    productTitle: string;
    category: string;
    unitLabel: string;
    regularPrice: number;
    offerPrice: number;
    badge: string;
  };
}

export const LANDING_TEMPLATES: LandingTemplateMeta[] = [
  {
    id: 'template-1',
    name: 'টেমপ্লেট ১ • চারকোল ও হানি ইয়েলো',
    englishName: 'Charcoal & Honey Yellow',
    category: 'classic',
    engine: 'classic',
    groupName: 'All Landing Pages',
    nicheKey: 'honey',
    description: 'হলুদ CTA বাটন, বড় ফ্রেমড ছবি, চারকোল বর্ডার বার ও নীল চেকলিস্ট বক্স',
    previewImage: '/assets/templates8/previews/IMG_48ce266f-b70f-4c9a-ab3d-d2613c1b3e7e_e4023765.jpg',
    primaryColor: '#374144',
    accentColor: '#ffc400',
    ctaColor: '#ffc400',
    defaultSample: {
      brandName: 'খাঁটি বাংলা শপ',
      productTitle: 'কালোজিরা ফুলের মধু',
      category: 'অর্গানিক ফুড',
      unitLabel: 'কেজি',
      regularPrice: 1200,
      offerPrice: 960,
      badge: '১০০% খাঁটি প্রাকৃতিক মধু',
    },
  },
  {
    id: 'template-2',
    name: 'টেমপ্লেট ২ • লাল চাল গ্রিন ও রেড ভিডিও',
    englishName: 'Classic Green & Red Video',
    category: 'classic',
    engine: 'classic',
    groupName: 'All Landing Pages',
    nicheKey: 'grocery',
    description: 'ভিডিও প্রুফ হিরো, গাঢ় সবুজ হেডার ব্যানার, ২-কলাম সুবিধা ও লাল CTA বাটন',
    previewImage: '/assets/templates8/previews/IMG_308049a6-2e02-4227-96aa-c30862d2c152_720cd619.jpg',
    primaryColor: '#007a00',
    accentColor: '#007a00',
    ctaColor: '#e50914',
    defaultSample: {
      brandName: 'গ্রামীণ কৃষি',
      productTitle: 'আমন ধানের লাল চাল',
      category: 'অর্গানিক ফুড',
      unitLabel: 'কেজি',
      regularPrice: 200,
      offerPrice: 150,
      badge: 'সম্পূর্ণ কেমিক্যালমুক্ত',
    },
  },
  {
    id: 'template-3',
    name: 'টেমপ্লেট ৩ • খিমার ফ্যাশন কোরাল ও পিচ',
    englishName: 'Coral Fashion Showcase',
    category: 'classic',
    engine: 'classic',
    groupName: 'All Landing Pages',
    nicheKey: 'borkha',
    description: 'পিচ ব্যাকগ্রাউন্ড, ৫-ছবি গ্যালারি গ্রিড, কমলা ফিচার ব্যান্ড ও হোয়াটসঅ্যাপ CTA',
    previewImage: '/assets/templates8/previews/IMG_d231f345-f262-4b14-b475-63c757a1d684_2f52a620.jpg',
    primaryColor: '#f97316',
    accentColor: '#fff1eb',
    ctaColor: '#f95b0d',
    defaultSample: {
      brandName: 'হিজাব হাউস',
      productTitle: 'ফ্লোরাল নামাজের খিমার',
      category: 'ফ্যাশন ও পোশাক',
      unitLabel: 'পিস',
      regularPrice: 1350,
      offerPrice: 1090,
      badge: 'ভাইরাল প্রিমিয়াম ডিজাইন',
    },
  },
  {
    id: 'template-4',
    name: 'টেমপ্লেট ৪ • সজনে পাতা ফরেস্ট গ্রিন',
    englishName: 'Forest Green Superfood',
    category: 'classic',
    engine: 'classic',
    groupName: 'All Landing Pages',
    nicheKey: 'moringa',
    description: 'সবুজ হিরো ব্যাকড্রপ, স্প্লিট উপকারিতা কার্ড, ৬-বক্স ট্রাস্ট গ্রিড ও নীল চেকআউট',
    previewImage: '/assets/templates8/previews/IMG_ad1e79d5-8dfa-4631-a519-a6239a6e0724_d9f382e3.jpg',
    primaryColor: '#136b2c',
    accentColor: '#136b2c',
    ctaColor: '#1d4ed8',
    defaultSample: {
      brandName: 'ন্যাচারাল কেয়ার',
      productTitle: 'সজনে পাতার গুড়া (মরিঙ্গা)',
      category: 'হেলথ ও ওয়েলনেস',
      unitLabel: 'জার',
      regularPrice: 750,
      offerPrice: 550,
      badge: 'প্রাকৃতিক সুপারফুড',
    },
  },
  {
    id: 'template-5',
    name: 'টেমপ্লেট ৫ • স্পটলাইট ডার্ক রিভিউ',
    englishName: 'Spotlight Dark Review',
    category: 'classic',
    engine: 'classic',
    groupName: 'All Landing Pages',
    nicheKey: 'watch',
    description: 'ডার্ক ফটো হিরো, হলুদ অ্যালার্ট বার, রিভিউ কার্ড গ্রিড ও ব্ল্যাক অফার ব্যানার',
    previewImage: '/assets/templates8/previews/media_1795956084815_d9c4f614_a127797a.jpg',
    primaryColor: '#18181b',
    accentColor: '#16304b',
    ctaColor: '#f15a4a',
    darkMode: true,
    defaultSample: {
      brandName: 'অফিসিয়াল শপ',
      productTitle: 'প্রিমিয়াম কেয়ার স্প্রে',
      category: 'হেলথ ও কেয়ার',
      unitLabel: 'পিস',
      regularPrice: 1450,
      offerPrice: 980,
      badge: '১০০% অরিজিনাল পণ্য',
    },
  },
  {
    id: 'template-6',
    name: 'টেমপ্লেট ৬ • পাটালি গুড় লিফ গ্রিন কার্ভড',
    englishName: 'Leaf Green Curved Funnel',
    category: 'classic',
    engine: 'classic',
    groupName: 'All Landing Pages',
    nicheKey: 'ghee',
    description: 'কার্ভড সবুজ হিরো, বড় ফ্রেমড ছবি, ফুল-উইথ সবুজ চেকলিস্ট ও কমলা অর্ডার বাটন',
    previewImage: '/assets/templates8/previews/media_4a55df720bdfb467cc1ebdc10e48e0f4_4a55df72.jpg',
    primaryColor: '#4b9b16',
    accentColor: '#4b9b16',
    ctaColor: '#f95b0d',
    defaultSample: {
      brandName: 'যশোরের খাঁটি গুড়',
      productTitle: 'খেজুরের পাটালি গুড়',
      category: 'অর্গানিক ফুড',
      unitLabel: 'কেজি',
      regularPrice: 900,
      offerPrice: 700,
      badge: '১০০% ভেজালমুক্ত খেজুর গুড়',
    },
  },
  {
    id: 'template-7',
    name: 'টেমপ্লেট ৭ • বিটরুট রয়্যাল মেরুন কম্পারিজন',
    englishName: 'Royal Maroon Comparison',
    category: 'classic',
    engine: 'classic',
    groupName: 'All Landing Pages',
    nicheKey: 'skincare',
    description: 'গাঢ় মেরুন ও গোল্ড হিরো, আমরা VS অন্যরা তুলনা কার্ড ও কল-টু-অর্ডার ব্যানার',
    previewImage: '/assets/templates8/previews/media_1795956090611_4fb1e891_12885b79.png',
    primaryColor: '#5b1126',
    accentColor: '#facc15',
    ctaColor: '#e11d48',
    defaultSample: {
      brandName: 'CDB FOOD',
      productTitle: 'বিটরুট পাউডার',
      category: 'অর্গানিক ফুড',
      unitLabel: 'জার',
      regularPrice: 750,
      offerPrice: 500,
      badge: 'প্রাকৃতিক ও কেমিক্যালমুক্ত',
    },
  },
  {
    id: 'template-8',
    name: 'টেমপ্লেট ৮ • নো-গ্যাস এমারেল্ড কাউন্টডাউন',
    englishName: 'Emerald Countdown & Reviews',
    category: 'classic',
    engine: 'classic',
    groupName: 'All Landing Pages',
    nicheKey: 'dates',
    description: 'লাল টপ অফার বার, কাউন্টডাউন টাইমার, সবুজ স্প্লিট কার্ড ও ৬-বক্স ভিডিও রিভিউ',
    previewImage: '/assets/templates8/previews/media_1795956083995_9c3fb1fb_7d81b192.jpg',
    primaryColor: '#008e48',
    accentColor: '#047857',
    ctaColor: '#dc2626',
    defaultSample: {
      brandName: 'জাকির অর্গানিক',
      productTitle: 'নো-গ্যাস পাউডার',
      category: 'হেলথ ও ওয়েলনেস',
      unitLabel: 'জার',
      regularPrice: 950,
      offerPrice: 690,
      badge: 'ভেষজ উপাদানে তৈরি',
    },
  },
  {
    id: 'template-9',
    name: 'টেমপ্লেট ৯ • ইজিপশিয়ান কটন পাঞ্জাবি',
    englishName: 'Emerald Cotton Panjabi',
    category: 'classic',
    engine: 'classic',
    groupName: 'All Landing Pages',
    nicheKey: 'fashion',
    description: 'রঙ ও সাইজ সিলেক্টর, এমারেল্ড গ্রিন হিরো, ২-পিস কম্বো অফার ও OrderFormOne চেকআউট',
    previewImage: '/assets/templates8/previews/template-9.jpg',
    primaryColor: '#065f46',
    accentColor: '#faf7f2',
    ctaColor: '#065f46',
    defaultSample: {
      brandName: 'প্রিমিয়াম পাঞ্জাবি হাউস',
      productTitle: 'ইজিপশিয়ান কটন পাঞ্জাবি',
      category: 'পোশাক ও ফ্যাশন',
      unitLabel: 'পিস',
      regularPrice: 1950,
      offerPrice: 1290,
      badge: '১০০% ইজিপশিয়ান কটন',
    },
  },
  {
    id: 'template-10',
    name: 'টেমপ্লেট ১০ • ঢাকাই জামদানি শাড়ি',
    englishName: 'Royal Maroon Jamdani Saree',
    category: 'classic',
    engine: 'classic',
    groupName: 'All Landing Pages',
    nicheKey: 'saree',
    description: 'রয়্যাল মেরুন ও গোল্ড হিরো, রঙ বাছাই গ্যালারি, গিফট বক্স অফার ও OrderFormThree চেকআউট',
    previewImage: '/assets/templates8/previews/template-10.jpg',
    primaryColor: '#4c0519',
    accentColor: '#fde047',
    ctaColor: '#facc15',
    defaultSample: {
      brandName: 'জামদানি কুটির',
      productTitle: 'আসল ঢাকাই জামদানি শাড়ি',
      category: 'পোশাক ও ফ্যাশন',
      unitLabel: 'পিস',
      regularPrice: 3200,
      offerPrice: 1950,
      badge: 'হ্যান্ডলুম তাঁতের কাজ',
    },
  },
  {
    id: 'template-11',
    name: 'টেমপ্লেট ১১ • AMOLED কলিং স্মার্টওয়াচ',
    englishName: 'Tech Blue AMOLED Smartwatch',
    category: 'classic',
    engine: 'classic',
    groupName: 'All Landing Pages',
    nicheKey: 'watch',
    description: 'ব্লু টেক হিরো, ফিনিশ ও স্ট্র্যাপ সিলেক্টর, স্পেক কার্ড ও OrderFormThree চেকআউট',
    previewImage: '/assets/templates8/previews/template-11.jpg',
    primaryColor: '#1d4ed8',
    accentColor: '#f1f5f9',
    ctaColor: '#dc2626',
    defaultSample: {
      brandName: 'টেক গ্যাজেট বিডি',
      productTitle: 'আল্ট্রা AMOLED কলিং স্মার্টওয়াচ',
      category: 'গ্যাজেট ও ইলেকট্রনিক্স',
      unitLabel: 'পিস',
      regularPrice: 2990,
      offerPrice: 1650,
      badge: 'ব্লুটুথ কলিং ও ২টি স্ট্র্যাপ',
    },
  },
  {
    id: 'template-12',
    name: 'টেমপ্লেট ১২ • ভিন্টেজ T9 মেটাল ট্রিমার',
    englishName: 'Vintage Gold Metal Trimmer',
    category: 'classic',
    engine: 'classic',
    groupName: 'All Landing Pages',
    nicheKey: 'gadget',
    description: 'ডার্ক চারকোল ও ব্রাস গোল্ড থিম, ২-সেট কম্বো অফার ও OrderFormOne চেকআউট',
    previewImage: '/assets/templates8/previews/template-12.jpg',
    primaryColor: '#18181b',
    accentColor: '#f59e0b',
    ctaColor: '#d97706',
    darkMode: true,
    defaultSample: {
      brandName: 'গ্রুমিং স্টোর বিডি',
      productTitle: 'প্রফেশনাল ভিন্টেজ T9 মেটাল ট্রিমার ফুল সেট',
      category: 'গ্যাজেট ও ইলেকট্রনিক্স',
      unitLabel: 'সেট',
      regularPrice: 1650,
      offerPrice: 890,
      badge: 'মেটাল বডি ও Type-C চার্জিং',
    },
  },
  {
    id: 'template-13',
    name: 'টেমপ্লেট ১৩ • ৩৬০° ওয়াইফাই সিকিউরিটি ক্যামেরা',
    englishName: 'Sky Blue 360 WiFi Camera',
    category: 'classic',
    engine: 'classic',
    groupName: 'All Landing Pages',
    nicheKey: 'electronics',
    description: 'স্কাই ব্লু সিকিউরিটি থিম, নাইট ভিশন ফিচার, স্টিকি মোবাইল বার ও OrderFormOne চেকআউট',
    previewImage: '/assets/templates8/previews/template-13.jpg',
    primaryColor: '#0284c7',
    accentColor: '#e0f2fe',
    ctaColor: '#fde047',
    defaultSample: {
      brandName: 'স্মার্ট সিকিউরিটি বিডি',
      productTitle: '৩৬০° ওয়াইফাই স্মার্ট সিকিউরিটি ক্যামেরা',
      category: 'গ্যাজেট ও ইলেকট্রনিক্স',
      unitLabel: 'পিস',
      regularPrice: 2450,
      offerPrice: 1750,
      badge: 'ফ্রি হোল্ডার অ্যাডাপ্টার',
    },
  },
  {
    id: 'template-14',
    name: 'টেমপ্লেট ১৪ • ৪২ উপাদানের ভেষজ হেয়ার অয়েল',
    englishName: 'Herbal Green Hair Oil',
    category: 'classic',
    engine: 'classic',
    groupName: 'All Landing Pages',
    nicheKey: 'beauty',
    description: 'ভেষজ সবুজ ও লাইম থিম, ২-বোতল কম্বো অফার, স্টিকি মোবাইল বার ও OrderFormOne চেকআউট',
    previewImage: '/assets/templates8/previews/template-14.jpg',
    primaryColor: '#14331a',
    accentColor: '#bef264',
    ctaColor: '#a3e635',
    defaultSample: {
      brandName: 'হার্বাল কেয়ার বিডি',
      productTitle: '৪২ উপাদানের খাঁটি ভেষজ হেয়ার অয়েল',
      category: 'বিউটি ও কেয়ার',
      unitLabel: 'বোতল',
      regularPrice: 850,
      offerPrice: 590,
      badge: '৪২টি প্রাকৃতিক উপাদান',
    },
  },
  {
    id: 'template-15',
    name: 'টেমপ্লেট ১৫ • ভিটামিন-সি গ্লো ফেস সিরাম',
    englishName: 'Rose Coral Glow Face Serum',
    category: 'classic',
    engine: 'classic',
    groupName: 'All Landing Pages',
    nicheKey: 'skincare',
    description: 'রোজ ও কোরাল স্কিনকেয়ার থিম, ব্যবহারের নিয়ম, স্টিকি বার ও OrderFormOne চেকআউট',
    previewImage: '/assets/templates8/previews/template-15.jpg',
    primaryColor: '#be123c',
    accentColor: '#ffe4e6',
    ctaColor: '#e11d48',
    defaultSample: {
      brandName: 'গ্লো স্কিন বিডি',
      productTitle: 'ভিটামিন-সি ও নিয়াসিনামাইড গ্লো ফেস সিরাম',
      category: 'বিউটি ও স্কিনকেয়ার',
      unitLabel: 'বোতল',
      regularPrice: 1200,
      offerPrice: 750,
      badge: '৩০ মিলি অরিজিনাল সিরাম',
    },
  },
  {
    id: 'template-16',
    name: 'টেমপ্লেট ১৬ • হার্বাল নাইট রিপেয়ার ক্রিম',
    englishName: 'Royal Violet Night Cream',
    category: 'classic',
    engine: 'classic',
    groupName: 'All Landing Pages',
    nicheKey: 'skincare',
    description: 'রয়্যাল ভায়োলেট ডার্ক লাক্সারি থিম, স্টিকি মোবাইল বার ও OrderFormThree চেকআউট',
    previewImage: '/assets/templates8/previews/template-16.jpg',
    primaryColor: '#2e1065',
    accentColor: '#f5d0fe',
    ctaColor: '#a855f7',
    darkMode: true,
    defaultSample: {
      brandName: 'স্কিন-সেফ হার্বাল',
      productTitle: 'স্কিন-সেফ হার্বাল নাইট রিপেয়ার ক্রিম',
      category: 'বিউটি ও স্কিনকেয়ার',
      unitLabel: 'জার',
      regularPrice: 1250,
      offerPrice: 790,
      badge: '৫০ গ্রাম হার্বাল ফর্মুলা',
    },
  },
  {
    id: 'template-17',
    name: 'টেমপ্লেট ১৭ • পোর্টেবল জুসার ব্লেন্ডার',
    englishName: 'Citrus Orange Juicer Blender',
    category: 'classic',
    engine: 'classic',
    groupName: 'All Landing Pages',
    nicheKey: 'kitchen',
    description: 'ফ্রেশ অরেঞ্জ ও ক্রিম কিচেন থিম, ৬-ব্লেড হাইলাইট, স্টিকি বার ও OrderFormOne চেকআউট',
    previewImage: '/assets/templates8/previews/template-17.jpg',
    primaryColor: '#ea580c',
    accentColor: '#fef3c7',
    ctaColor: '#c2410c',
    defaultSample: {
      brandName: 'কিচেন গ্যাজেট বিডি',
      productTitle: '৬-ব্লেড পোর্টেবল জুসার ব্লেন্ডার',
      category: 'হোম ও কিচেন',
      unitLabel: 'পিস',
      regularPrice: 1650,
      offerPrice: 980,
      badge: 'USB রিচার্জেবল ৬-ব্লেড',
    },
  },
  {
    id: 'template-18',
    name: 'টেমপ্লেট ১৮ • ১৪-ইন-১ ভেজিটেবল চপার সেট',
    englishName: 'Fresh Green Vegetable Chopper',
    category: 'classic',
    engine: 'classic',
    groupName: 'All Landing Pages',
    nicheKey: 'kitchen',
    description: 'ফ্রেশ গ্রিন ক্লিন কিচেন লেআউট, স্টিকি মোবাইল বার ও OrderFormThree চেকআউট',
    previewImage: '/assets/templates8/previews/template-18.jpg',
    primaryColor: '#15803d',
    accentColor: '#f1f5f9',
    ctaColor: '#166534',
    defaultSample: {
      brandName: 'স্মার্ট কিচেন বিডি',
      productTitle: '১৪-ইন-১ মাল্টিফাংশনাল ভেজিটেবল চপার সেট',
      category: 'হোম ও কিচেন',
      unitLabel: 'সেট',
      regularPrice: 1290,
      offerPrice: 790,
      badge: '১৪-ইন-১ ফুল কিচেন সেট',
    },
  },
  {
    id: 'template-19',
    name: 'টেমপ্লেট ১৯ • অর্থোপেডিক মেমোরি ফোম বালিশ',
    englishName: 'Deep Navy Orthopedic Pillow',
    category: 'classic',
    engine: 'classic',
    groupName: 'All Landing Pages',
    nicheKey: 'bedsheet',
    description: 'ডিপ নেভি ও স্কাই অ্যাকসেন্ট ডার্ক থিম, স্টিকি মোবাইল বার ও OrderFormThree চেকআউট',
    previewImage: '/assets/templates8/previews/template-19.jpg',
    primaryColor: '#0f293a',
    accentColor: '#38bdf8',
    ctaColor: '#38bdf8',
    darkMode: true,
    defaultSample: {
      brandName: 'কমফোর্ট স্লিপ বিডি',
      productTitle: 'বাটারফ্লাই অর্থোপেডিক মেমোরি ফোম বালিশ',
      category: 'হোম ও লিভিং',
      unitLabel: 'পিস',
      regularPrice: 1990,
      offerPrice: 1290,
      badge: 'ঘাড় ও মেরুদণ্ডের আরাম',
    },
  },
  {
    id: 'template-20',
    name: 'টেমপ্লেট ২০ • ম্যাগনেটিক পশ্চার বেল্ট',
    englishName: 'Royal Navy Posture Belt',
    category: 'classic',
    engine: 'classic',
    groupName: 'All Landing Pages',
    nicheKey: 'home',
    description: 'রয়্যাল নেভি ও স্টোন ক্লিন থিম, সাইজ সিলেক্টর, স্টিকি বার ও OrderFormThree চেকআউট',
    previewImage: '/assets/templates8/previews/template-20.jpg',
    primaryColor: '#1e3a8a',
    accentColor: '#f4f2ed',
    ctaColor: '#172554',
    defaultSample: {
      brandName: 'হেলথ সাপোর্ট বিডি',
      productTitle: 'ম্যাগনেটিক পশ্চার কারেক্টর বেল্ট',
      category: 'হেলথ ও ওয়েলনেস',
      unitLabel: 'পিস',
      regularPrice: 1150,
      offerPrice: 690,
      badge: 'অ্যাডজাস্টেবল সাইজ',
    },
  },
  {
    id: 'template-21',
    name: 'টেমপ্লেট ২১ • ইলেকট্রিক গরম পানির সেঁক ব্যাগ',
    englishName: 'Rosewood Electric Heating Bag',
    category: 'classic',
    engine: 'classic',
    groupName: 'All Landing Pages',
    nicheKey: 'home',
    description: 'রোজউড ও ওয়ার্ম ক্রিম থিম, কম্বো অফার, স্টিকি মোবাইল বার ও OrderFormOne চেকআউট',
    previewImage: '/assets/templates8/previews/template-21.jpg',
    primaryColor: '#5c1616',
    accentColor: '#fff7f0',
    ctaColor: '#991b1b',
    defaultSample: {
      brandName: 'কেয়ার হোম বিডি',
      productTitle: 'রিচার্জেবল ইলেকট্রিক গরম পানির সেঁক ব্যাগ',
      category: 'হেলথ ও কেয়ার',
      unitLabel: 'পিস',
      regularPrice: 750,
      offerPrice: 490,
      badge: 'দ্রুত গরম ও সেফটি শাট-অফ',
    },
  },
  {
    id: 'template-22',
    name: 'টেমপ্লেট ২২ • ডিপ টিস্যু ম্যাসাজ গান',
    englishName: 'Tech Orange Massage Gun',
    category: 'classic',
    engine: 'classic',
    groupName: 'All Landing Pages',
    nicheKey: 'gadget',
    description: 'ডার্ক গ্রাফাইট ও টেক অরেঞ্জ থিম, ৬-স্পিড ৪-হেড সেট, স্টিকি বার ও OrderFormThree চেকআউট',
    previewImage: '/assets/templates8/previews/template-22.jpg',
    primaryColor: '#111827',
    accentColor: '#ea580c',
    ctaColor: '#ea580c',
    darkMode: true,
    defaultSample: {
      brandName: 'ফিটটেক বিডি',
      productTitle: '৬-স্পিড ৪-হেড ডিপ টিস্যু ম্যাসাজ গান',
      category: 'হেলথ ও গ্যাজেট',
      unitLabel: 'সেট',
      regularPrice: 1850,
      offerPrice: 1120,
      badge: '৪টি ম্যাসাজ হেড সহ',
    },
  },
  {
    id: 'template-23',
    name: 'টেমপ্লেট ২৩ • খাঁটি চামড়ার ওয়ালেট',
    englishName: 'Espresso Leather Wallet',
    category: 'classic',
    engine: 'classic',
    groupName: 'All Landing Pages',
    nicheKey: 'leather',
    description: 'এসপ্রেসো ব্রাউন ও ব্রাস গোল্ড থিম, কম্বো অফার, স্টিকি বার ও OrderFormOne চেকআউট',
    previewImage: '/assets/templates8/previews/template-23.jpg',
    primaryColor: '#3b1506',
    accentColor: '#f59e0b',
    ctaColor: '#d97706',
    defaultSample: {
      brandName: 'লেদার ক্রাফট বিডি',
      productTitle: 'খাঁটি ফুল-গ্রেইন চামড়ার ওয়ালেট',
      category: 'লেদার ও এক্সেসরিজ',
      unitLabel: 'পিস',
      regularPrice: 1350,
      offerPrice: 890,
      badge: '১০০% ফুল-গ্রেইন লেদার',
    },
  },
  {
    id: 'template-24',
    name: 'টেমপ্লেট ২৪ • অ্যান্টি-থেফট ইউএসবি ব্যাকপ্যাক',
    englishName: 'Royal Teal Anti-Theft Backpack',
    category: 'classic',
    engine: 'classic',
    groupName: 'All Landing Pages',
    nicheKey: 'fashion',
    description: 'স্লেট নেভি ও টিল থিম, কালার সিলেক্টর, কম্বো অফার ও OrderFormThree চেকআউট',
    previewImage: '/assets/templates8/previews/template-24.jpg',
    primaryColor: '#1e293b',
    accentColor: '#e9eef2',
    ctaColor: '#1e3a8a',
    defaultSample: {
      brandName: 'ট্রাভেল গিয়ার বিডি',
      productTitle: 'ওয়াটারপ্রুফ অ্যান্টি-থেফট ইউএসবি ব্যাকপ্যাক',
      category: 'ব্যাগ ও ট্রাভেল',
      unitLabel: 'পিস',
      regularPrice: 2200,
      offerPrice: 1490,
      badge: 'ওয়াটারপ্রুফ ও USB পোর্ট',
    },
  },
  {
    id: 'template-25',
    name: 'টেমপ্লেট ২৫ • ক্রোনোগ্রাফ রিস্টওয়াচ',
    englishName: 'Sapphire Dark Chronograph Watch',
    category: 'classic',
    engine: 'classic',
    groupName: 'All Landing Pages',
    nicheKey: 'watch',
    description: 'মিডনাইট নেভি ও গোল্ড ডার্ক লাক্সারি থিম, ভেলভেট বক্স অফার ও OrderFormOne চেকআউট',
    previewImage: '/assets/templates8/previews/template-25.jpg',
    primaryColor: '#0c1427',
    accentColor: '#eab308',
    ctaColor: '#ca8a04',
    darkMode: true,
    defaultSample: {
      brandName: 'রয়্যাল টাইম বিডি',
      productTitle: 'রয়্যাল স্যাফায়ার ক্রোনোগ্রাফ রিস্টওয়াচ',
      category: 'ঘড়ি ও এক্সেসরিজ',
      unitLabel: 'পিস',
      regularPrice: 2950,
      offerPrice: 1890,
      badge: 'ভেলভেট গিফট বক্স সহ',
    },
  },
  {
    id: 'template-26',
    name: 'টেমপ্লেট ২৬ • খাঁটি পাবনার দানাদার গাওয়া ঘি',
    englishName: 'Golden Cream Pabna Ghee',
    category: 'classic',
    engine: 'classic',
    groupName: 'All Landing Pages',
    nicheKey: 'ghee',
    description: 'গোল্ডেন ক্রিম ও অ্যাম্বার ব্রাউন থিম, ওজন সিলেক্টর, স্টিকি বার ও OrderFormOne চেকআউট',
    previewImage: '/assets/templates8/previews/template-26.jpg',
    primaryColor: '#78350f',
    accentColor: '#fef3c7',
    ctaColor: '#b45309',
    defaultSample: {
      brandName: 'পাবনা ডেইরি ফুড',
      productTitle: 'খাঁটি পাবনার দানাদার গাওয়া ঘি',
      category: 'অর্গানিক ফুড',
      unitLabel: 'জার',
      regularPrice: 1350,
      offerPrice: 950,
      badge: '১০০% খাঁটি দানাদার ঘি',
    },
  },
  {
    id: 'template-27',
    name: 'টেমপ্লেট ২৭ • কাঠের ঘানি-ভাঙা সরিষার তেল',
    englishName: 'Village Olive Mustard Oil',
    category: 'classic',
    engine: 'classic',
    groupName: 'All Landing Pages',
    nicheKey: 'grocery',
    description: 'ডার্ক অলিভ গ্রিন ও সরিষা হলুদ থিম, কম্বো অফার, স্টিকি বার ও OrderFormThree চেকআউট',
    previewImage: '/assets/templates8/previews/template-27.jpg',
    primaryColor: '#1a2e12',
    accentColor: '#facc15',
    ctaColor: '#eab308',
    darkMode: true,
    defaultSample: {
      brandName: 'গ্রামবাংলা অর্গানিক',
      productTitle: 'খাঁটি কাঠের ঘানি-ভাঙা সরিষার তেল',
      category: 'অর্গানিক ফুড',
      unitLabel: '২ লিটার',
      regularPrice: 990,
      offerPrice: 780,
      badge: 'কাঠের ঘানির প্রথম চাপের তেল',
    },
  },
  {
    id: 'template-28',
    name: 'টেমপ্লেট ২৮ • সুন্দরবনের মধু ও হানি নাটস',
    englishName: 'Rosewood Honey Nuts',
    category: 'classic',
    engine: 'classic',
    groupName: 'All Landing Pages',
    nicheKey: 'nuts',
    description: 'ডিপ রোজউড ও অ্যাম্বার গোল্ড ডার্ক থিম, কম্বো প্যাক ও OrderFormOne চেকআউট',
    previewImage: '/assets/templates8/previews/template-28.jpg',
    primaryColor: '#2c1317',
    accentColor: '#f59e0b',
    ctaColor: '#d97706',
    darkMode: true,
    defaultSample: {
      brandName: 'সুন্দরবন অর্গানিক',
      productTitle: 'সুন্দরবনের মধু ও ১০+ বাদাম-খেজুর হানি নাটস',
      category: 'অর্গানিক ফুড',
      unitLabel: '৫০০ গ্রাম',
      regularPrice: 1350,
      offerPrice: 890,
      badge: '১০+ ড্রাই ফ্রুটস ও খাঁটি মধু',
    },
  },
];

export function normalizeTemplateId(templateId?: string): LandingTemplateId {
  if (!templateId) return 'template-1';
  const exists = LANDING_TEMPLATES.some((t) => t.id === templateId);
  return exists ? (templateId as LandingTemplateId) : 'template-1';
}

export function getTemplateMeta(templateId?: string): LandingTemplateMeta {
  const normalized = normalizeTemplateId(templateId);
  return LANDING_TEMPLATES.find((t) => t.id === normalized) || LANDING_TEMPLATES[0];
}
