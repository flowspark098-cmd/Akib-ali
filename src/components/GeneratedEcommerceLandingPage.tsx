import React from 'react';
import { LandingTemplateId, normalizeTemplateId } from '../data/landingTemplates';
import LandingPageOne from './templates8/LandingPageOne';
import LandingPageTwo from './templates8/LandingPageTwo';
import LandingPageThree from './templates8/LandingPageThree';
import LandingPageFour from './templates8/LandingPageFour';
import LandingPageFive from './templates8/LandingPageFive';
import LandingPageSix from './templates8/LandingPageSix';
import LandingPageSeven from './templates8/LandingPageSeven';
import LandingPageEight from './templates8/LandingPageEight';
import LandingPageNine from './templates8/LandingPageNine';
import LandingPageTen from './templates8/LandingPageTen';
import LandingPageEleven from './templates8/LandingPageEleven';
import LandingPageTwelve from './templates8/LandingPageTwelve';
import LandingPageThirteen from './templates8/LandingPageThirteen';
import LandingPageFourteen from './templates8/LandingPageFourteen';
import LandingPageFifteen from './templates8/LandingPageFifteen';
import LandingPageSixteen from './templates8/LandingPageSixteen';
import LandingPageSeventeen from './templates8/LandingPageSeventeen';
import LandingPageEighteen from './templates8/LandingPageEighteen';
import LandingPageNineteen from './templates8/LandingPageNineteen';
import LandingPageTwenty from './templates8/LandingPageTwenty';
import LandingPageTwentyOne from './templates8/LandingPageTwentyOne';
import LandingPageTwentyTwo from './templates8/LandingPageTwentyTwo';
import LandingPageTwentyThree from './templates8/LandingPageTwentyThree';
import LandingPageTwentyFour from './templates8/LandingPageTwentyFour';
import LandingPageTwentyFive from './templates8/LandingPageTwentyFive';
import LandingPageTwentySix from './templates8/LandingPageTwentySix';
import LandingPageTwentySeven from './templates8/LandingPageTwentySeven';
import LandingPageTwentyEight from './templates8/LandingPageTwentyEight';

export type LandingThemeStyle =
  | 'auto'
  | 'espresso-gold'
  | 'royal-burgundy'
  | 'tech-navy'
  | 'organic-green'
  | 'terracotta-craft';

export interface LandingPageSections {
  showReviews?: boolean;
  showPackages?: boolean;
  showCheckout?: boolean;
}

export interface ReviewItem {
  name: string;
  city: string;
  quote: string;
  tag: string;
}

export interface PackageOption {
  name: string;
  tag: string;
  desc: string;
  qty: number;
  price: number;
  oldPrice?: number;
  popular?: boolean;
}

export interface OrderFormConfig {
  badgeText?: string;
  submitButtonText?: string;
  nameLabel?: string;
  phoneLabel?: string;
  addressLabel?: string;
  insideLabel?: string;
  outsideLabel?: string;
  noteLabel?: string;
  showNoteField?: boolean;
}

export interface InlineElementOverride {
  text?: string;
  src?: string;
  color?: string;
  bgColor?: string;
  fontSize?: number;
  textAlign?: 'left' | 'center' | 'right';
  objectFit?: 'cover' | 'contain';
  hidden?: boolean;
}

export interface LandingPageData {
  templateId?: LandingTemplateId;
  productTitle: string;
  productCategory?: string;
  brandName?: string;
  heroBadgeTag?: string;
  themeStyle?: LandingThemeStyle;
  unitLabel?: string;
  regularPrice: number;
  offerPrice: number;
  applyOffer?: boolean;
  packageSummaryText?: string;
  ctaButtonText?: string;
  benefitsHeading?: string;
  benefitsIntroText?: string;
  keyBenefits?: string;
  whyChooseHeading?: string;
  whyChoosePoints?: string;
  checkoutHeading?: string;
  insideDhakaCharge?: number;
  outsideDhakaCharge?: number;
  countdownDays?: number;
  countdownHours?: number;
  whatsappNumber?: string;
  paymentMethods?: {
    bkash: boolean;
    nagad: boolean;
    cod: boolean;
  };
  sections?: LandingPageSections;
  reviewsHeading?: string;
  customReviews?: ReviewItem[];
  packagesHeading?: string;
  customPackages?: PackageOption[];
  orderFormConfig?: OrderFormConfig;
  productImages: string[];
  customSlug?: string;
  inlineEdits?: Record<string, InlineElementOverride>;
}

export interface SavedLandingPageRecord {
  id: string;
  savedAt: string;
  data: LandingPageData;
}

export interface OrderRecord {
  id: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  deliveryArea: 'inside' | 'outside';
  packageTitle: string;
  packagePrice: number;
  quantity: number;
  deliveryFee: number;
  grandTotal: number;
  paymentMethod: 'cod' | 'bkash' | 'nagad';
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
  courierTrackingId?: string;
  notes?: string;
}

interface GeneratedEcommerceLandingPageProps {
  data?: LandingPageData;
  onBackToEditor?: () => void;
  onOpenAdminPanel?: () => void;
  onPlaceOrder?: (order: OrderRecord) => void;
  isMobilePreview?: boolean;
}

const DEFAULT_LANDING_DATA: LandingPageData = {
  templateId: 'template-1',
  productTitle: 'প্রিমিয়াম অরিজিনাল পণ্য',
  regularPrice: 1200,
  offerPrice: 960,
  applyOffer: true,
  productImages: [],
};

export const GeneratedEcommerceLandingPage: React.FC<GeneratedEcommerceLandingPageProps> = ({
  data,
  onPlaceOrder,
  isMobilePreview,
}) => {
  const safeData: LandingPageData = data || DEFAULT_LANDING_DATA;
  const templateId: LandingTemplateId = normalizeTemplateId(safeData.templateId);

  const props = {
    data: safeData,
    onPlaceOrder,
    isMobilePreview,
  };

  const renderTemplate = () => {
    switch (templateId) {
      case 'template-1':
        return <LandingPageOne {...props} />;
      case 'template-2':
        return <LandingPageTwo {...props} />;
      case 'template-3':
        return <LandingPageThree {...props} />;
      case 'template-4':
        return <LandingPageFour {...props} />;
      case 'template-5':
        return <LandingPageFive {...props} />;
      case 'template-6':
        return <LandingPageSix {...props} />;
      case 'template-7':
        return <LandingPageSeven {...props} />;
      case 'template-8':
        return <LandingPageEight {...props} />;
      case 'template-9':
        return <LandingPageNine {...props} />;
      case 'template-10':
        return <LandingPageTen {...props} />;
      case 'template-11':
        return <LandingPageEleven {...props} />;
      case 'template-12':
        return <LandingPageTwelve {...props} />;
      case 'template-13':
        return <LandingPageThirteen {...props} />;
      case 'template-14':
        return <LandingPageFourteen {...props} />;
      case 'template-15':
        return <LandingPageFifteen {...props} />;
      case 'template-16':
        return <LandingPageSixteen {...props} />;
      case 'template-17':
        return <LandingPageSeventeen {...props} />;
      case 'template-18':
        return <LandingPageEighteen {...props} />;
      case 'template-19':
        return <LandingPageNineteen {...props} />;
      case 'template-20':
        return <LandingPageTwenty {...props} />;
      case 'template-21':
        return <LandingPageTwentyOne {...props} />;
      case 'template-22':
        return <LandingPageTwentyTwo {...props} />;
      case 'template-23':
        return <LandingPageTwentyThree {...props} />;
      case 'template-24':
        return <LandingPageTwentyFour {...props} />;
      case 'template-25':
        return <LandingPageTwentyFive {...props} />;
      case 'template-26':
        return <LandingPageTwentySix {...props} />;
      case 'template-27':
        return <LandingPageTwentySeven {...props} />;
      case 'template-28':
        return <LandingPageTwentyEight {...props} />;
      default:
        return <LandingPageOne {...props} />;
    }
  };

  return <div className="ck-landing-template">{renderTemplate()}</div>;
};
