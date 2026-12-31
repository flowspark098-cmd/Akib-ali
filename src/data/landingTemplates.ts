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
  | 'template-8';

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
