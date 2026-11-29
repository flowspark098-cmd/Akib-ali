export type LandingTemplateId =
  | 'spotlight-dark'
  | 'emerald-split'
  | 'leaf-curved'
  | 'emerald-pro'
  | 'classic-green'
  | 'royal-maroon';

export interface LandingTemplateMeta {
  id: LandingTemplateId;
  name: string;
  englishName: string;
  description: string;
  previewImage: string;
  primaryColor: string;
  accentColor: string;
  ctaColor: string;
}

export const LANDING_TEMPLATES: LandingTemplateMeta[] = [
  {
    id: 'spotlight-dark',
    name: 'স্পটলাইট ডার্ক রিভিউ',
    englishName: 'Spotlight Dark Review',
    description: 'ডার্ক ফটো-ব্যাকড্রপ হিরো, হলুদ অ্যালার্ট বার, রিভিউ প্রুফ কার্ড ও ব্ল্যাক অফার ব্যানার',
    previewImage: '/assets/aistudio/IMG_4edf6f15-11c0-47aa-941d-8d5bb9d8b48c_a127797a.jpg',
    primaryColor: '#18181B',
    accentColor: '#16304B',
    ctaColor: '#EE4D2D',
  },
  {
    id: 'emerald-split',
    name: 'এমারেল্ড গ্রিন স্প্লিট',
    englishName: 'Emerald Green Split',
    description: 'টপ কাউন্টডাউন বার, গাঢ় সবুজ হিরো কার্ড, রাউন্ডেড বেনিফিট বক্স ও রিভিউ গ্রিড',
    previewImage: '/assets/aistudio/IMG_8a570c74-be83-4e86-bdb4-9d3360cb865d_7d81b192.jpg',
    primaryColor: '#008E48',
    accentColor: '#047857',
    ctaColor: '#008E48',
  },
  {
    id: 'leaf-curved',
    name: 'লিফ গ্রিন কার্ভড ফানেল',
    englishName: 'Leaf Green & Orange',
    description: 'সবুজ কার্ভড টপ হিরো, অরেঞ্জ বাটন, সেন্টার ফ্রেমড ছবি ও ফুল-উইথ সবুজ চেকলিস্ট',
    previewImage: '/assets/aistudio/IMG_b11efce4-90cd-412d-adcd-ba7e4de32256_4a55df72.jpg',
    primaryColor: '#4B9B16',
    accentColor: '#4B9B16',
    ctaColor: '#F95B0D',
  },
  {
    id: 'emerald-pro',
    name: 'এমারেল্ড ভয়েস-প্রুফ',
    englishName: 'Emerald Pro Showcase',
    description: 'সবুজ স্প্লিট প্রোডাক্ট কার্ড, লাল টপ অফার বার ও ৬-বক্স কাস্টমার রিভিউ সেকশন',
    previewImage: '/assets/aistudio/IMG_3d7e31d5-6f59-4abc-844c-90cd5e19fda4_7d81b192.jpg',
    primaryColor: '#008E48',
    accentColor: '#065F46',
    ctaColor: '#DC2626',
  },
  {
    id: 'classic-green',
    name: 'ক্লাসিক গ্রিন কাউন্টডাউন',
    englishName: 'Classic Green Countdown',
    description: 'ফ্রেমড হিরো ছবি, ৪-বক্স কাউন্টডাউন, স্ট্রাইকথ্রু দাম ও ফুল-উইথ গ্রিন ব্যানার',
    previewImage: '/assets/aistudio/IMG_7641c1e2-a6db-41d9-81c7-fda972aae36e_fc1c1fde.jpg',
    primaryColor: '#00A651',
    accentColor: '#00A651',
    ctaColor: '#E50914',
  },
  {
    id: 'royal-maroon',
    name: 'রয়্যাল মেরুন কম্পারিজন',
    englishName: 'Royal Maroon Comparison',
    description: 'টপ নেভিগেশন, গাঢ় মেরুন হিরো, আমরা VS অন্যরা তুলনা কার্ড ও ক্রিম চেকআউট',
    previewImage: '/assets/aistudio/IMG_31afbb57-0476-4f6b-b2ae-36f0e7f059c6_7c237378.png',
    primaryColor: '#5B1126',
    accentColor: '#5B1126',
    ctaColor: '#E11D48',
  },
];

export function getTemplateMeta(templateId?: string): LandingTemplateMeta {
  return (
    LANDING_TEMPLATES.find((t) => t.id === templateId) || LANDING_TEMPLATES[0]
  );
}
