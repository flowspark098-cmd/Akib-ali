import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Upload,
  Trash2,
  CheckCircle2,
  ArrowLeft,
  Pencil,
  Smartphone,
  Monitor,
  Download,
  Copy,
  Check,
  Settings,
  Loader2,
  Eye,
  AlertCircle,
  Plus,
  Minus,
  Menu,
  User as UserIcon,
  MessageCircle,
  FolderUp,
  Banknote,
} from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import {
  GeneratedEcommerceLandingPage,
  LandingPageData,
  ReviewItem,
  PackageOption,
  OrderFormConfig,
} from './GeneratedEcommerceLandingPage';
import { LandingPageAdminPanel, OrderRecord } from './LandingPageAdminPanel';
import { GeneratedPageTopBar } from './GeneratedPageTopBar';
import { DownloadPageModal } from './DownloadPageModal';
import { downloadSingleHtmlFile } from '../utils/exportLandingPageHtml';
import {
  LANDING_TEMPLATES,
  LandingTemplateId,
  getTemplateMeta,
} from '../data/landingTemplates';
import { ClientPlanState } from '../utils/subscriptionState';
import {
  FORM_PANEL_CLS,
  FORM_SUBPANEL_CLS,
  FORM_INPUT_CLS,
  FORM_INPUT_COMPACT_CLS,
  FORM_TEXTAREA_CLS,
  FORM_SELECT_CLS,
  FORM_PRIMARY_BTN_CLS,
  FORM_DARK_BTN_CLS,
  FORM_SECONDARY_BTN_CLS,
  FORM_COMPACT_BTN_CLS,
  FormField,
  FormSectionHeader,
  FormCharCounter,
  toBanglaDigits as toBnNum,
} from './FormPrimitives';

const CATEGORY_PRESETS = [
  'অর্গানিক ফুড ও প্রাকৃতিক পণ্য',
  'ফ্যাশন ও পোশাক',
  'স্কিনকেয়ার ও বিউটি',
  'গ্যাজেট ও ইলেকট্রনিক্স',
  'ঘর ও কিচেন',
  'হেলথ ও ওয়েলনেস',
  'জুয়েলারি ও ঘড়ি',
  'জুতা ও লেদার',
  'অন্যান্য',
];

const SHARP_CARD_CLS = FORM_PANEL_CLS;
const SHARP_LABEL_CLS = 'block text-[14px] sm:text-[15px] font-extrabold text-[var(--form-ink)] mb-1.5 leading-snug';
const SHARP_INPUT_CLS = FORM_INPUT_CLS;
const SHARP_INPUT_SM_CLS = FORM_INPUT_COMPACT_CLS;

interface ProductLandingPageGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: LandingPageData;
  isEditingExisting?: boolean;
  preselectedTemplateId?: LandingTemplateId | null;
  clientPlan?: ClientPlanState;
  onOpenUpgradeModal?: (plan: 'monthly' | 'permanent') => void;
  authUser?: User | null;
  onRequireLogin?: (pendingData: LandingPageData) => void;
  onOpenLoginView?: () => void;
  onSignOut?: () => void;
  onOpenProfile?: () => void;
  onOpenLiveChat?: () => void;
  onGenerated?: (data: LandingPageData) => void;
  onNavigateToAdmin?: () => void;
  onNavigateToLivePage?: () => void;
}

export const ProductLandingPageGeneratorModal: React.FC<ProductLandingPageGeneratorModalProps> = ({
  isOpen,
  onClose,
  initialData,
  isEditingExisting = false,
  preselectedTemplateId = null,
  clientPlan,
  onOpenUpgradeModal,
  authUser = null,
  onRequireLogin,
  onOpenLoginView,
  onSignOut,
  onOpenProfile,
  onOpenLiveChat,
  onGenerated,
  onNavigateToAdmin,
  onNavigateToLivePage,
}) => {
  const [selectedTemplateId, setSelectedTemplateId] = useState<LandingTemplateId>('template-1');
  const [previewModalTemplate, setPreviewModalTemplate] = useState<LandingTemplateId | null>(null);
  const [showMoreOptions, setShowMoreOptions] = useState(false);

  const [productTitle, setProductTitle] = useState('');
  const [brandName, setBrandName] = useState('');
  const [heroBadgeTag, setHeroBadgeTag] = useState('');
  const [productCategory, setProductCategory] = useState('');
  const [unitLabel, setUnitLabel] = useState('');
  const [customSlug, setCustomSlug] = useState('');

  const [regularPrice, setRegularPrice] = useState('');
  const [offerPrice, setOfferPrice] = useState('');
  const [applyOffer, setApplyOffer] = useState(true);
  const [packageSummaryText, setPackageSummaryText] = useState('');
  const [ctaButtonText, setCtaButtonText] = useState('');
  const [countdownDays, setCountdownDays] = useState('');
  const [countdownHours, setCountdownHours] = useState('');

  const [benefitsHeading, setBenefitsHeading] = useState('');
  const [benefitsIntroText, setBenefitsIntroText] = useState('');
  const [benefitRows, setBenefitRows] = useState<string[]>(['']);
  const [whyChooseHeading, setWhyChooseHeading] = useState('');
  const [whyRows, setWhyRows] = useState<string[]>(['']);

  const [insideDhakaCharge, setInsideDhakaCharge] = useState('');
  const [outsideDhakaCharge, setOutsideDhakaCharge] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [checkoutHeading, setCheckoutHeading] = useState('');

  const [paymentMethods, setPaymentMethods] = useState({
    bkash: true,
    nagad: true,
    cod: true,
  });

  const [showReviewsSection, setShowReviewsSection] = useState(false);
  const [showPackagesSection, setShowPackagesSection] = useState(false);
  const [showCheckoutSection, setShowCheckoutSection] = useState(true);

  const [reviewsHeading, setReviewsHeading] = useState('');
  const [customReviews, setCustomReviews] = useState<ReviewItem[]>([]);
  const [packagesHeading, setPackagesHeading] = useState('');
  const [customPackages, setCustomPackages] = useState<PackageOption[]>([]);
  const [orderFormConfig, setOrderFormConfig] = useState<OrderFormConfig>({});
  const [aiSectionLoading, setAiSectionLoading] = useState<'reviews' | 'packages' | 'orderForm' | null>(null);
  const [aiSectionMsg, setAiSectionMsg] = useState<{ section: 'reviews' | 'packages' | 'orderForm'; text: string; isError?: boolean } | null>(null);

  const [productImages, setProductImages] = useState<string[]>([]);
  const [isDraggingImage, setIsDraggingImage] = useState(false);
  const [validationError, setValidationError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const [aiPromptNote, setAiPromptNote] = useState('');
  const [aiOverwriteExisting] = useState(false);
  const [isAiHelping, setIsAiHelping] = useState(false);
  const [aiError, setAiError] = useState('');
  const [aiSuccessMsg, setAiSuccessMsg] = useState('');

  const [isFetchingPexels, setIsFetchingPexels] = useState(false);
  const [pexelsError, setPexelsError] = useState('');
  const [pexelsQueryUsed, setPexelsQueryUsed] = useState('');
  const [pexelsResults, setPexelsResults] = useState<
    Array<{ id: number; url: string; thumbUrl: string; alt: string; photographer?: string }>
  >([]);

  const [viewMode, setViewMode] = useState<'generator' | 'admin' | 'live-page'>('generator');
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [generationStep, setGenerationStep] = useState('');
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [studioPreviewDevice, setStudioPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [mobileShowPreview, setMobileShowPreview] = useState(false);
  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);
  const [activeStep, setActiveStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [advPixelOpen, setAdvPixelOpen] = useState(false);
  const [advTimerOpen, setAdvTimerOpen] = useState(false);
  const [advCourierOpen, setAdvCourierOpen] = useState(false);
  const [fbPixelId, setFbPixelId] = useState('');
  const [fbConversionToken, setFbConversionToken] = useState('');
  const [courierPartners, setCourierPartners] = useState({
    pathao: true,
    steadfast: true,
  });
  const [copiedLink, setCopiedLink] = useState(false);
  const [isLiveMenuOpen, setIsLiveMenuOpen] = useState(false);
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
  const previewViewportRef = useRef<HTMLDivElement>(null);
  const [previewViewportWidth, setPreviewViewportWidth] = useState(540);

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem('ck_orders_clean_v1');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [];
  });

  const handleUpdateOrders = (newOrders: OrderRecord[]) => {
    setOrders(newOrders);
    try {
      localStorage.setItem('ck_orders_clean_v1', JSON.stringify(newOrders));
    } catch {}
  };

  const handleAddNewOrder = (newOrder: OrderRecord) => {
    handleUpdateOrders([newOrder, ...orders]);
  };

  const parseLinesToRows = (raw?: string): string[] => {
    if (!raw || !raw.trim()) return [''];
    const lines = raw
      .split('\n')
      .map((l) => l.replace(/^[•\-*]\s*/, '').trim())
      .filter(Boolean);
    return lines.length > 0 ? lines : [''];
  };

  const rowsToMultiline = (rows: string[]): string =>
    rows
      .map((r) => r.trim())
      .filter(Boolean)
      .map((r) => `• ${r}`)
      .join('\n');

  const resetAllFieldsToBlank = (keepTemplate: LandingTemplateId = 'template-1') => {
    setSelectedTemplateId(keepTemplate);
    setProductTitle('');
    setBrandName('');
    setHeroBadgeTag('');
    setProductCategory('');
    setUnitLabel('');
    setCustomSlug('');
    setRegularPrice('');
    setOfferPrice('');
    setApplyOffer(true);
    setPackageSummaryText('');
    setCtaButtonText('');
    setCountdownDays('');
    setCountdownHours('');
    setBenefitsHeading('');
    setBenefitsIntroText('');
    setBenefitRows(['']);
    setWhyChooseHeading('');
    setWhyRows(['']);
    setInsideDhakaCharge('');
    setOutsideDhakaCharge('');
    setWhatsappNumber('');
    setCheckoutHeading('');
    setPaymentMethods({ bkash: true, nagad: true, cod: true });
    setShowReviewsSection(false);
    setShowPackagesSection(false);
    setShowCheckoutSection(true);
    setReviewsHeading('');
    setCustomReviews([]);
    setPackagesHeading('');
    setCustomPackages([]);
    setOrderFormConfig({});
    setAiSectionLoading(null);
    setAiSectionMsg(null);
    setProductImages([]);
    setAiPromptNote('');
    setAiError('');
    setAiSuccessMsg('');
    setPexelsError('');
    setPexelsQueryUsed('');
    setPexelsResults([]);
    setValidationError('');
    setShowMoreOptions(false);
    setMobileShowPreview(false);
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (!isOpen) return;

    if (isEditingExisting && initialData && initialData.productTitle) {
      setSelectedTemplateId(initialData.templateId || 'template-1');
      setProductTitle(initialData.productTitle || '');
      setBrandName(initialData.brandName || '');
      setHeroBadgeTag(initialData.heroBadgeTag || '');
      setProductCategory(initialData.productCategory || '');
      setUnitLabel(initialData.unitLabel || '');
      setCustomSlug(initialData.customSlug || '');
      setRegularPrice(initialData.regularPrice ? String(initialData.regularPrice) : '');
      setOfferPrice(initialData.offerPrice ? String(initialData.offerPrice) : '');
      setApplyOffer(initialData.applyOffer ?? true);
      setPackageSummaryText(initialData.packageSummaryText || '');
      setCtaButtonText(initialData.ctaButtonText || '');
      setCountdownDays(initialData.countdownDays !== undefined ? String(initialData.countdownDays) : '');
      setCountdownHours(initialData.countdownHours !== undefined ? String(initialData.countdownHours) : '');
      setBenefitsHeading(initialData.benefitsHeading || '');
      setBenefitsIntroText(initialData.benefitsIntroText || '');
      setBenefitRows(parseLinesToRows(initialData.keyBenefits));
      setWhyChooseHeading(initialData.whyChooseHeading || '');
      setWhyRows(parseLinesToRows(initialData.whyChoosePoints));
      setCheckoutHeading(initialData.checkoutHeading || '');
      setInsideDhakaCharge(initialData.insideDhakaCharge !== undefined ? String(initialData.insideDhakaCharge) : '');
      setOutsideDhakaCharge(
        initialData.outsideDhakaCharge !== undefined ? String(initialData.outsideDhakaCharge) : ''
      );
      setWhatsappNumber(initialData.whatsappNumber || '');
      setPaymentMethods(initialData.paymentMethods || { bkash: true, nagad: true, cod: true });
      setShowReviewsSection(initialData.sections?.showReviews ?? false);
      setShowPackagesSection(initialData.sections?.showPackages ?? false);
      setShowCheckoutSection(initialData.sections?.showCheckout ?? true);
      setReviewsHeading(initialData.reviewsHeading || '');
      setCustomReviews(
        Array.isArray(initialData.customReviews)
          ? initialData.customReviews
              .filter((r): r is ReviewItem => Boolean(r && typeof r === 'object'))
              .map((r) => ({
                name: String(r.name ?? ''),
                city: String(r.city ?? ''),
                tag: String(r.tag ?? ''),
                quote: String(r.quote ?? ''),
              }))
          : []
      );
      setPackagesHeading(initialData.packagesHeading || '');
      setCustomPackages(
        Array.isArray(initialData.customPackages)
          ? initialData.customPackages
              .filter((p): p is PackageOption => Boolean(p && typeof p === 'object'))
              .map((p) => ({
                name: String(p.name ?? ''),
                tag: String(p.tag ?? ''),
                desc: String(p.desc ?? ''),
                qty: Math.max(1, Number(p.qty) || 1),
                price: Math.max(0, Number(p.price) || 0),
                oldPrice: p.oldPrice !== undefined ? Math.max(0, Number(p.oldPrice) || 0) : undefined,
                popular: Boolean(p.popular),
              }))
          : []
      );
      setOrderFormConfig(initialData.orderFormConfig || {});
      setAiSectionMsg(null);
      setProductImages(initialData.productImages || []);
      setViewMode('generator');
      setIsGenerating(false);
      setValidationError('');
      setMobileShowPreview(false);
      setActiveStep(2);
    } else {
      resetAllFieldsToBlank(preselectedTemplateId || 'template-1');
      setViewMode('generator');
      setIsGenerating(false);
      setActiveStep(preselectedTemplateId ? 2 : 1);
    }
  }, [isOpen, isEditingExisting, initialData, preselectedTemplateId]);

  useEffect(() => {
    if (!isOpen || viewMode !== 'generator' || !isPreviewModalOpen) return;
    const el = previewViewportRef.current;
    if (!el) return;

    const updateWidth = () => {
      if (el.clientWidth > 0) {
        setPreviewViewportWidth(el.clientWidth);
      }
    };

    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isOpen, viewMode, studioPreviewDevice, mobileShowPreview, isPreviewModalOpen]);

  if (!isOpen) return null;

  const handleAiAssistCopy = async () => {
    const effectiveTitle = productTitle.trim() || aiPromptNote.trim();
    if (!effectiveTitle) {
      setAiError('AI সহায়তার জন্য আগে পণ্যের নাম লিখুন।');
      return;
    }

    setAiError('');
    setAiSuccessMsg('');
    setIsAiHelping(true);

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 15000);
    const startedAt = performance.now();

    try {
      const selectedMeta = getTemplateMeta(selectedTemplateId);
      const res = await fetch('/api/ai-landing-helper', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          productTitle: effectiveTitle,
          productCategory: productCategory.trim(),
          brandName: brandName.trim(),
          promptNote: aiPromptNote.trim(),
          templateName: `${selectedMeta.name} (${selectedMeta.englishName})`,
        }),
      });

      const rawBody = await res.text();
      let payload: { data?: Record<string, unknown>; error?: string } = {};
      try {
        payload = rawBody ? JSON.parse(rawBody) : {};
      } catch {
        setAiError('সার্ভার থেকে সঠিক উত্তর পাওয়া যায়নি। আবার চেষ্টা করুন।');
        return;
      }

      if (!res.ok || !payload.data) {
        setAiError(payload.error || 'AI থেকে তথ্য তৈরি করা সম্ভব হয়নি। আবার চেষ্টা করুন।');
        return;
      }

      const aiData = payload.data as {
        productTitle?: string;
        productCategory?: string;
        heroBadgeTag?: string;
        unitLabel?: string;
        ctaButtonText?: string;
        benefitsHeading?: string;
        benefitsIntroText?: string;
        keyBenefits?: string[];
        whyChooseHeading?: string;
        whyChoosePoints?: string[];
        packageSummaryText?: string;
        checkoutHeading?: string;
        imageKeywords?: string;
      };

      const shouldFill = (current: string) => aiOverwriteExisting || !current.trim();

      if (aiData.productTitle && shouldFill(productTitle)) setProductTitle(aiData.productTitle);
      if (aiData.productCategory && shouldFill(productCategory)) setProductCategory(aiData.productCategory);
      if (aiData.heroBadgeTag && shouldFill(heroBadgeTag)) setHeroBadgeTag(aiData.heroBadgeTag);
      if (aiData.unitLabel && shouldFill(unitLabel)) setUnitLabel(aiData.unitLabel);
      if (aiData.ctaButtonText && shouldFill(ctaButtonText)) setCtaButtonText(aiData.ctaButtonText);
      if (aiData.packageSummaryText && shouldFill(packageSummaryText)) setPackageSummaryText(aiData.packageSummaryText);
      if (aiData.checkoutHeading && shouldFill(checkoutHeading)) setCheckoutHeading(aiData.checkoutHeading);
      if (aiData.benefitsHeading) setBenefitsHeading(aiData.benefitsHeading);
      if (aiData.benefitsIntroText) setBenefitsIntroText(aiData.benefitsIntroText);

      if (Array.isArray(aiData.keyBenefits) && aiData.keyBenefits.length > 0) {
        setBenefitRows(aiData.keyBenefits.map((line) => line.replace(/^[•\-*]\s*/, '').trim()).filter(Boolean));
      }

      if (aiData.whyChooseHeading) setWhyChooseHeading(aiData.whyChooseHeading);
      if (Array.isArray(aiData.whyChoosePoints) && aiData.whyChoosePoints.length > 0) {
        setWhyRows(aiData.whyChoosePoints.map((line) => line.replace(/^[•\-*]\s*/, '').trim()).filter(Boolean));
      }

      const introWords = aiData.benefitsIntroText ? aiData.benefitsIntroText.trim().split(/\s+/).length : 0;
      const elapsedSec = Math.max(0.1, (performance.now() - startedAt) / 1000).toFixed(1);

      setValidationError('');
      setAiSuccessMsg(`সম্পন্ন (${elapsedSec} সেকেন্ডে)! ${introWords} শব্দের বিবরণ ও পয়েন্ট বসে গেছে।`);

      if (productImages.length === 0) {
        void fetchPexelsProductPhotos({
          titleOverride: aiData.productTitle || productTitle || aiPromptNote,
          categoryOverride: aiData.productCategory || productCategory,
          searchKeywords: aiData.imageKeywords,
          autoAttachCount: 2,
          silentIfMissingKey: true,
        }).then((addedPhotos) => {
          if (addedPhotos > 0) {
            setAiSuccessMsg(
              `সম্পন্ন (${elapsedSec} সেকেন্ডে)! ${introWords} শব্দের বিবরণ ও ${addedPhotos}টি ছবি যুক্ত হয়েছে।`
            );
          }
        });
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setAiError('AI রেসপন্স আসতে দেরি হচ্ছে। আবার চেষ্টা করুন।');
      } else {
        setAiError('সার্ভারের সাথে সংযোগ বিচ্ছিন্ন হয়েছে।');
      }
    } finally {
      window.clearTimeout(timer);
      setIsAiHelping(false);
    }
  };

  const handleAiSectionHelper = async (section: 'reviews' | 'packages' | 'orderForm') => {
    setAiSectionLoading(section);
    setAiSectionMsg(null);

    try {
      const resp = await fetch('/api/ai-section-helper', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          section,
          productTitle: productTitle.trim() || aiPromptNote.trim(),
          productCategory: productCategory.trim(),
          brandName: brandName.trim(),
          unitLabel: unitLabel.trim() || 'পিস',
          offerPrice: parseInt(offerPrice, 10) || parseInt(regularPrice, 10) || 990,
          regularPrice: parseInt(regularPrice, 10) || 1250,
        }),
      });

      const payload = (await resp.json().catch(() => ({}))) as {
        data?: Record<string, unknown>;
        error?: string;
      };

      if (!resp.ok || !payload.data) {
        setAiSectionMsg({
          section,
          text: payload.error || 'AI দিয়ে তৈরি করা যায়নি। আবার চেষ্টা করুন।',
          isError: true,
        });
        return;
      }

      if (section === 'reviews') {
        const d = payload.data as { reviewsHeading?: string; reviews?: ReviewItem[] };
        if (d.reviewsHeading) setReviewsHeading(d.reviewsHeading);
        if (Array.isArray(d.reviews) && d.reviews.length > 0) {
          setCustomReviews(d.reviews);
        }
        setShowReviewsSection(true);
        setAiSectionMsg({ section, text: 'AI রিভিউ তৈরি করেছে।' });
      } else if (section === 'packages') {
        const d = payload.data as { packagesHeading?: string; packages?: PackageOption[] };
        if (d.packagesHeading) setPackagesHeading(d.packagesHeading);
        if (Array.isArray(d.packages) && d.packages.length > 0) {
          setCustomPackages(
            d.packages.map((p) => ({
              name: String(p.name || ''),
              tag: String(p.tag || 'অফার'),
              desc: String(p.desc || ''),
              qty: Math.max(1, Number(p.qty) || 1),
              price: Math.max(0, Number(p.price) || 0),
              oldPrice: Math.max(0, Number(p.oldPrice) || 0),
              popular: Boolean(p.popular),
            }))
          );
        }
        setShowPackagesSection(true);
        setAiSectionMsg({ section, text: 'AI প্যাকেজ তৈরি করেছে।' });
      } else {
        const d = payload.data as OrderFormConfig & { checkoutHeading?: string };
        if (d.checkoutHeading) setCheckoutHeading(d.checkoutHeading);
        setOrderFormConfig({
          badgeText: d.badgeText || '',
          submitButtonText: d.submitButtonText || '',
          nameLabel: d.nameLabel || '',
          phoneLabel: d.phoneLabel || '',
          addressLabel: d.addressLabel || '',
          insideLabel: d.insideLabel || '',
          outsideLabel: d.outsideLabel || '',
          noteLabel: d.noteLabel || '',
          showNoteField: Boolean(d.showNoteField),
        });
        setShowCheckoutSection(true);
        setAiSectionMsg({ section, text: 'AI অর্ডার ফর্ম সাজিয়ে দিয়েছে।' });
      }
    } catch {
      setAiSectionMsg({
        section,
        text: 'সার্ভারের সাথে সংযোগ বিচ্ছিন্ন হয়েছে।',
        isError: true,
      });
    } finally {
      setAiSectionLoading(null);
    }
  };

  const fetchPexelsProductPhotos = async (options?: {
    titleOverride?: string;
    categoryOverride?: string;
    searchKeywords?: string;
    autoAttachCount?: number;
    silentIfMissingKey?: boolean;
  }): Promise<number> => {
    const titleVal = (options?.titleOverride ?? productTitle).trim();
    const catVal = (options?.categoryOverride ?? productCategory).trim();
    const noteVal = aiPromptNote.trim();

    if (!titleVal && !catVal && !noteVal && !options?.searchKeywords) {
      if (!options?.silentIfMissingKey) {
        setPexelsError('ছবি আনতে আগে পণ্যের নাম লিখুন।');
      }
      return 0;
    }

    setIsFetchingPexels(true);
    setPexelsError('');

    try {
      const resp = await fetch('/api/ai-product-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productTitle: titleVal,
          productCategory: catVal,
          promptNote: noteVal,
          searchKeywords: options?.searchKeywords || '',
          count: 6,
        }),
      });

      const raw = await resp.text();
      let payload: {
        query?: string;
        photos?: Array<{ id: number; url: string; thumbUrl: string; alt: string; photographer?: string }>;
        error?: string;
        missingKey?: boolean;
      } = {};

      try {
        payload = raw ? JSON.parse(raw) : {};
      } catch {
        if (!options?.silentIfMissingKey) {
          setPexelsError('সার্ভার থেকে সঠিক ছবি পাওয়া যায়নি।');
        }
        return 0;
      }

      if (!resp.ok || !payload.photos?.length) {
        if (!(options?.silentIfMissingKey && (payload.missingKey || resp.status === 503))) {
          setPexelsError(payload.error || 'ছবি আনা সম্ভব হয়নি।');
        }
        return 0;
      }

      setPexelsQueryUsed(payload.query || '');
      setPexelsResults(payload.photos);

      const attachCount = options?.autoAttachCount ?? 2;
      if (attachCount > 0) {
        const pickedUrls = payload.photos.slice(0, attachCount).map((p) => p.url);
        let actuallyAdded = 0;
        setProductImages((prev) => {
          const existing = new Set(prev);
          const fresh = pickedUrls.filter((u) => !existing.has(u));
          actuallyAdded = fresh.length;
          return [...prev, ...fresh].slice(0, 8);
        });
        return actuallyAdded || pickedUrls.length;
      }

      return payload.photos.length;
    } catch {
      if (!options?.silentIfMissingKey) {
        setPexelsError('ছবি আনতে নেটওয়ার্ক সমস্যা হয়েছে।');
      }
      return 0;
    } finally {
      setIsFetchingPexels(false);
    }
  };

  const compressImageDataUrl = (dataUrl: string): Promise<string> =>
    new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 960;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        try {
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        } catch {
          resolve(dataUrl);
        }
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    });

  const processImageFiles = (files: FileList | File[]) => {
    const filesArray = Array.from(files).filter((f) => f.type.startsWith('image/'));
    filesArray.forEach((file) => {
      const reader = new FileReader();
      reader.onload = async () => {
        if (typeof reader.result === 'string') {
          const optimized = await compressImageDataUrl(reader.result);
          setProductImages((prev) => [...prev, optimized].slice(0, 8));
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processImageFiles(e.target.files);
      e.target.value = '';
    }
  };

  const makePrimaryImage = (index: number) => {
    if (index <= 0 || index >= productImages.length) return;
    const copy = [...productImages];
    const [picked] = copy.splice(index, 1);
    copy.unshift(picked);
    setProductImages(copy);
  };

  const removeImage = (index: number) => {
    setProductImages((prev) => prev.filter((_, i) => i !== index));
  };

  const buildLandingData = (): LandingPageData => {
    const activeMeta = getTemplateMeta(selectedTemplateId);
    const sample = activeMeta.defaultSample;

    const cleanTitle =
      productTitle.trim() ||
      aiPromptNote.trim() ||
      'আপনার পণ্য';
    const cleanUnit = unitLabel.trim() || sample?.unitLabel || 'পিস';
    const parsedReg =
      parseInt(regularPrice, 10) ||
      parseInt(offerPrice, 10) ||
      sample?.regularPrice ||
      1200;
    const parsedOffer = applyOffer
      ? parseInt(offerPrice, 10) || sample?.offerPrice || Math.round(parsedReg * 0.8)
      : parsedReg;

    const activePayments =
      paymentMethods.cod || paymentMethods.bkash || paymentMethods.nagad
        ? paymentMethods
        : { cod: true, bkash: false, nagad: false };

    return {
      templateId: selectedTemplateId || 'template-1',
      productTitle: cleanTitle || sample?.productTitle || 'আপনার পণ্য',
      productCategory: productCategory.trim() || sample?.category || 'অনলাইন স্টোর',
      brandName: brandName.trim() || 'OFFICIAL BD STORE',
      heroBadgeTag:
        heroBadgeTag.trim() ||
        productCategory.trim() ||
        '১০০% অরিজিনাল পণ্য',
      unitLabel: cleanUnit,
      regularPrice: parsedReg,
      offerPrice: parsedOffer,
      applyOffer,
      packageSummaryText:
        packageSummaryText.trim() ||
        `১ ${cleanUnit} ${cleanTitle || sample?.productTitle || 'পণ্য'} — মাত্র ৳${parsedOffer} টাকা`,
      ctaButtonText: ctaButtonText.trim() || 'অর্ডার করতে ক্লিক করুন',
      benefitsHeading:
        benefitsHeading.trim() ||
        `${cleanTitle || 'পণ্য'} কেন নেবেন?`,
      benefitsIntroText:
        benefitsIntroText.trim() ||
        `${cleanTitle} তৈরি করা হয়েছে দৈনন্দিন ব্যবহারের সর্বোচ্চ মান ও দীর্ঘস্থায়ী কার্যকারিতা নিশ্চিত করতে। প্রতিটি ব্যাচ সতর্কতার সাথে যাচাই করে প্রিমিয়াম প্যাকেজিংয়ে সারা বাংলাদেশে পৌঁছে দেওয়া হয়—যাতে আপনি প্রথম ব্যবহার থেকেই সেরা অভিজ্ঞতা পান।`,
      keyBenefits: rowsToMultiline(benefitRows),
      whyChooseHeading: whyChooseHeading.trim() || 'আমাদের কাছ থেকে কেন কিনবেন?',
      whyChoosePoints: rowsToMultiline(whyRows),
      checkoutHeading: checkoutHeading.trim() || 'অর্ডার করতে নিচের ফর্মটি সঠিকভাবে পূরণ করুন',
      insideDhakaCharge: insideDhakaCharge !== '' ? parseInt(insideDhakaCharge, 10) || 0 : 60,
      outsideDhakaCharge: outsideDhakaCharge !== '' ? parseInt(outsideDhakaCharge, 10) || 0 : 120,
      countdownDays: countdownDays !== '' ? parseInt(countdownDays, 10) || 0 : 0,
      countdownHours: countdownHours !== '' ? parseInt(countdownHours, 10) || 0 : 11,
      whatsappNumber: whatsappNumber.trim() || '01869721691',
      customSlug:
        customSlug.trim() ||
        (cleanTitle || sample?.productTitle || 'bd-product-page')
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '') ||
        'bd-product-page',
      paymentMethods: activePayments,
      sections: {
        showReviews: showReviewsSection,
        showPackages: showPackagesSection,
        showCheckout: showCheckoutSection,
      },
      reviewsHeading: reviewsHeading.trim() || undefined,
      customReviews: (() => {
        const safeReviews = Array.isArray(customReviews)
          ? customReviews.filter((r) => r && typeof r === 'object')
          : [];
        const withQuote = safeReviews.filter((r) => String(r.quote ?? '').trim());
        return withQuote.length > 0 ? withQuote : undefined;
      })(),
      packagesHeading: packagesHeading.trim() || undefined,
      customPackages: (() => {
        const safePacks = Array.isArray(customPackages)
          ? customPackages.filter((p) => p && typeof p === 'object')
          : [];
        const withName = safePacks.filter((p) => String(p.name ?? '').trim());
        return withName.length > 0 ? withName : undefined;
      })(),
      orderFormConfig: Object.keys(orderFormConfig).length > 0 ? orderFormConfig : undefined,
      productImages: productImages,
    };
  };

  const handleGenerate = () => {
    const resolvedTitle = productTitle.trim() || aiPromptNote.trim();
    if (!resolvedTitle) {
      setValidationError('দয়া করে পণ্যের নাম লিখুন অথবা AI বাটনে ক্লিক করে তৈরি করে নিন।');
      setActiveStep(2);
      setMobileShowPreview(false);
      scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (!productTitle.trim() && aiPromptNote.trim()) {
      setProductTitle(aiPromptNote.trim());
    }

    setValidationError('');
    const finalLandingData = buildLandingData();

    if (!authUser && onRequireLogin) {
      onRequireLogin(finalLandingData);
      return;
    }

    setIsGenerating(true);
    setProgress(25);
    const chosenTpl = getTemplateMeta(selectedTemplateId);
    setGenerationStep(`"${chosenTpl.name}" প্রস্তুত হচ্ছে...`);

    const steps = [
      { p: 60, text: 'ডিজাইন ও কালার বসানো হচ্ছে...' },
      { p: 90, text: 'চেকআউট ফর্ম ও কুরিয়ার যুক্ত হচ্ছে...' },
      { p: 100, text: 'সম্পন্ন! লাইভ পেজে নেওয়া হচ্ছে...' },
    ];

    let currentIdx = 0;
    const interval = setInterval(() => {
      if (currentIdx < steps.length) {
        setProgress(steps[currentIdx].p);
        setGenerationStep(steps[currentIdx].text);
        currentIdx++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setIsGenerating(false);
          onGenerated?.(finalLandingData);
          if (onNavigateToLivePage) {
            onClose();
            onNavigateToLivePage();
          } else if (onNavigateToAdmin) {
            onClose();
            onNavigateToAdmin();
          } else {
            setViewMode('live-page');
          }
        }, 180);
      }
    }, 150);
  };

  const copyShareableLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const currentLandingData = buildLandingData();

  const handleUpdatePageDataFromAdmin = (newData: LandingPageData) => {
    if (newData.templateId) setSelectedTemplateId(newData.templateId);
    setProductTitle(newData.productTitle);
    setBrandName(newData.brandName || '');
    setProductCategory(newData.productCategory || '');
    setRegularPrice(String(newData.regularPrice));
    setOfferPrice(String(newData.offerPrice));
    setInsideDhakaCharge(String(newData.insideDhakaCharge ?? 60));
    setOutsideDhakaCharge(String(newData.outsideDhakaCharge ?? 120));
    setWhatsappNumber(newData.whatsappNumber || '');
    setBenefitRows(parseLinesToRows(newData.keyBenefits));
  };

  const regNum = parseInt(regularPrice, 10);
  const offNum = parseInt(offerPrice, 10);
  const discountPercent =
    applyOffer && regNum > 0 && offNum > 0 && regNum > offNum
      ? Math.round(((regNum - offNum) / regNum) * 100)
      : 0;
  const savingsAmount = discountPercent > 0 ? regNum - offNum : 0;

  if (viewMode === 'admin') {
    return (
      <div className="fixed inset-0 z-50 w-full h-full overflow-y-auto overflow-x-hidden bg-[#F8FAFC]">
        <LandingPageAdminPanel
          pageData={currentLandingData}
          onUpdatePageData={handleUpdatePageDataFromAdmin}
          orders={orders}
          onUpdateOrders={handleUpdateOrders}
          onViewLivePage={() => setViewMode('live-page')}
          onExitToMainSite={() => {
            setViewMode('generator');
            onClose();
          }}
        />
      </div>
    );
  }

  if (viewMode === 'live-page') {
    return (
      <div className="fixed inset-0 z-50 w-full h-full overflow-y-auto overflow-x-hidden bg-[#F8FAFC] flex flex-col">
        <GeneratedPageTopBar
          isOpen={isLiveMenuOpen}
          onToggle={() => setIsLiveMenuOpen((prev) => !prev)}
          onClose={() => setIsLiveMenuOpen(false)}
          onBack={onClose}
          onDownload={() => setIsDownloadModalOpen(true)}
          onAdmin={() => setViewMode('admin')}
          onEdit={() => setViewMode('generator')}
          onCopyLink={copyShareableLink}
          copiedLink={copiedLink}
          onProfile={() => {
            if (onOpenProfile) {
              onOpenProfile();
            } else if (authUser) {
              onSignOut?.();
            } else {
              onOpenLoginView?.();
            }
          }}
          onLiveChat={() => {
            if (onOpenLiveChat) {
              onOpenLiveChat();
            }
          }}
        />

        <div
          className={`flex-1 w-full ${
            previewDevice === 'mobile' ? 'bg-[#E2E8F0] py-8 px-4 flex justify-center items-start' : 'p-0'
          }`}
        >
          <div
            className={`transition-all duration-300 ${
              previewDevice === 'mobile'
                ? 'w-full max-w-[420px] bg-white rounded-[44px] shadow-2xl border-8 border-neutral-800 overflow-hidden relative'
                : 'w-full'
            }`}
          >
            <GeneratedEcommerceLandingPage
              data={currentLandingData}
              onPlaceOrder={handleAddNewOrder}
              isMobilePreview={previewDevice === 'mobile'}
            />
          </div>
        </div>

        <DownloadPageModal
          isOpen={isDownloadModalOpen}
          onClose={() => setIsDownloadModalOpen(false)}
          pageData={currentLandingData}
        />
      </div>
    );
  }

  const scrollToStep = (step: 1 | 2 | 3 | 4 | 5) => {
    setActiveStep(step);
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const stepperItems: Array<{ step: 1 | 2 | 3 | 4 | 5; short: string; label: string; desc: string }> = [
    { step: 1, short: 'ডিজাইন', label: 'ডিজাইন নির্বাচন', desc: 'আপনার পণ্যের জন্য মানানসই টেমপ্লেট বেছে নিন' },
    { step: 2, short: 'তথ্য', label: 'পণ্যের তথ্য', desc: 'AI দিয়ে অটো-ফিল করুন অথবা নিজে পণ্যের বিবরণ লিখুন' },
    { step: 3, short: 'মূল্য', label: 'মূল্য, ডেলিভারি ও পেমেন্ট', desc: 'দাম, ডেলিভারি চার্জ ও পেমেন্ট মাধ্যম ঠিক করুন' },
    { step: 4, short: 'ছবি', label: 'পণ্যের ছবি', desc: 'সর্বোচ্চ ৮টি ছবি আপলোড বা AI থেকে সংগ্রহ করুন' },
    { step: 5, short: 'সেটিংস', label: 'সুবিধা, সেকশন ও প্রকাশ', desc: 'বৈশিষ্ট্য, রিভিউ, প্যাকেজ, ফর্ম ও অতিরিক্ত সেটিংস' },
  ];

  const currentStepMeta = stepperItems[activeStep - 1];
  const nextStepMeta = activeStep < 5 ? stepperItems[activeStep] : null;
  const prevStepMeta = activeStep > 1 ? stepperItems[activeStep - 2] : null;

  const categoryOptions = productCategory.trim() && !CATEGORY_PRESETS.includes(productCategory.trim())
    ? [productCategory.trim(), ...CATEGORY_PRESETS]
    : CATEGORY_PRESETS;

  const filledImageCountBn = toBnNum(productImages.length);
  const selectedTemplateMeta = getTemplateMeta(selectedTemplateId);
  const enabledPaymentCount = [paymentMethods.cod, paymentMethods.bkash, paymentMethods.nagad].filter(Boolean).length;
  const filledBenefitCount = benefitRows.filter((b) => b.trim()).length;

  return (
    <div
      className="fixed inset-0 z-50 w-full h-full overflow-hidden bg-white text-[#0F172A] flex flex-col antialiased selection:bg-[#1D56DB] selection:text-white"
    >
      {/* CLEAN ARCHITECTURAL TOP BAR */}
      <header className="w-full bg-white border-b border-[#0F172A] shrink-0 z-40">
        <div className="w-full max-w-[920px] mx-auto px-4 sm:px-6 h-12 sm:h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-[#0F172A] hover:text-[#1D56DB] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>হোম</span>
            </button>
            <span className="hidden sm:block h-4 w-px bg-[#CBD5E1]" aria-hidden="true" />
            <span className="hidden sm:inline font-mono text-[11px] font-bold tracking-[0.12em] uppercase text-[#64748B] truncate">
              PAGE BUILDER · 0{activeStep}/05
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsPreviewModalOpen(true)}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 bg-white border border-[#0F172A] hover:bg-[#0F172A] hover:text-white text-[#0F172A] text-xs font-bold rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Eye className="w-3.5 h-3.5 shrink-0" />
              <span>প্রিভিউ</span>
            </button>

            <button
              type="button"
              onClick={handleGenerate}
              className="inline-flex items-center gap-1.5 h-9 px-4 bg-[#1D56DB] hover:bg-[#0F172A] text-white text-xs font-bold rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>তৈরি করুন →</span>
            </button>
          </div>
        </div>
      </header>

      {/* COMPACT SINGLE-ROW 5-STEP BAR */}
      {!isGenerating && (
        <nav
          aria-label="বিল্ডার ধাপসমূহ"
          className="w-full bg-white border-b border-[#CBD5E1] shrink-0 z-30"
        >
          <div className="w-full max-w-[920px] mx-auto px-2 sm:px-6 grid grid-cols-5">
            {stepperItems.map((item) => {
              const isDone = item.step < activeStep;
              const isCurrent = item.step === activeStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => scrollToStep(item.step)}
                  className={`relative h-9 sm:h-10 px-1 sm:px-2 flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    isCurrent
                      ? 'text-[#1D56DB] font-black'
                      : isDone
                      ? 'text-[#0F172A] font-bold hover:text-[#1D56DB]'
                      : 'text-[#64748B] font-semibold hover:text-[#0F172A]'
                  }`}
                >
                  <span className="hidden sm:inline font-mono text-[11px] font-bold opacity-70">
                    {isDone ? '✓' : `0${item.step}`}
                  </span>
                  <span className="text-[12.5px] sm:text-[13px] whitespace-nowrap leading-none">
                    {item.short}
                  </span>
                  {isCurrent && (
                    <span className="absolute bottom-0 inset-x-0 h-[2.5px] bg-[#1D56DB]" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* DEDICATED SCROLLABLE STEP BODY */}
      <div
        ref={scrollContainerRef}
        className="flex-1 w-full overflow-y-auto overflow-x-hidden"
      >
        {isGenerating ? (
          <main className="min-h-full flex items-center justify-center px-4 py-20">
            <div className="max-w-md w-full bg-white border border-[#0F172A] rounded-[2px] p-8 text-center space-y-5">
              <div className="w-9 h-9 mx-auto rounded-full border-[2.5px] border-[#1D56DB] border-t-transparent animate-spin" />
              <div className="space-y-1.5">
                <h2 className="text-lg font-bold text-[#0F172A]">{generationStep}</h2>
                <p className="text-xs text-[#64748B]">পেজ প্রস্তুত হচ্ছে...</p>
              </div>
              <div className="w-full bg-[#E2E8F0] h-1.5 overflow-hidden">
                <div
                  className="bg-[#1D56DB] h-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </main>
        ) : (
          <main className={`w-full mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-5 ${activeStep === 1 ? 'max-w-[860px]' : 'max-w-[580px]'}`}>

            {validationError && (
              <div className="bg-rose-50 border border-rose-600 text-rose-900 px-3.5 py-3 rounded-[2px] text-xs font-bold flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-2 min-w-0">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                  <span>{validationError}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setValidationError('')}
                  className="text-rose-700 hover:text-rose-950 cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* STEP 01: DESIGN SELECTION */}
            {activeStep === 1 && (
              <section className={`${FORM_PANEL_CLS} space-y-5`}>
                <FormSectionHeader
                  index="01"
                  title="ডিজাইন নির্বাচন"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {LANDING_TEMPLATES.map((tpl, index) => {
                    const isSelected = selectedTemplateId === tpl.id;
                    const bnIndex = toBnNum(String(index + 1).padStart(2, '0'));
                    return (
                      <div
                        key={tpl.id}
                        onClick={() => {
                          setSelectedTemplateId(tpl.id);
                          setValidationError('');
                        }}
                        className={`border-[1.5px] rounded-[var(--form-radius)] p-2.5 bg-white flex flex-col gap-2.5 cursor-pointer transition-colors ${
                          isSelected
                            ? 'border-[#1D56DB] ring-2 ring-[#1D56DB]/20'
                            : 'border-[#0F172A] hover:border-[#1D56DB]'
                        }`}
                      >
                        <div className="relative aspect-[4/3] w-full bg-[#F8FAFC] border border-[#CBD5E1] overflow-hidden">
                          <img
                            src={tpl.previewImage}
                            alt={tpl.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-top"
                          />
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setPreviewModalTemplate(tpl.id);
                            }}
                            className="absolute top-2 right-2 h-7 px-2 bg-white hover:bg-[#0F172A] text-[#0F172A] hover:text-white border-[1.5px] border-[#0F172A] inline-flex items-center gap-1 text-[10.5px] font-bold rounded-[2px] cursor-pointer transition-colors"
                            title="বড় করে দেখুন"
                          >
                            <Eye className="w-3 h-3" />
                            <span>দেখুন</span>
                          </button>
                          {isSelected && (
                            <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-[#1D56DB] text-white text-[10px] font-bold rounded-[2px]">
                              ✓ নির্বাচিত
                            </span>
                          )}
                        </div>

                        <div className="min-w-0 flex items-center gap-1.5">
                          <span className="font-mono text-[11.5px] font-black text-[#1D56DB] shrink-0">
                            {bnIndex}
                          </span>
                          <span className="text-[14px] font-extrabold text-[#0F172A] truncate">
                            {tpl.name}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedTemplateId(tpl.id);
                            setValidationError('');
                            scrollToStep(2);
                          }}
                          className={`w-full h-9 text-xs font-bold rounded-[2px] border-[1.5px] transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#1D56DB] border-[#1D56DB] hover:bg-[#0F172A] hover:border-[#0F172A] text-white'
                              : 'bg-white border-[#0F172A] text-[#0F172A] hover:bg-[#0F172A] hover:text-white'
                          }`}
                        >
                          {isSelected ? 'নির্বাচিত — এগিয়ে যান →' : 'এই ডিজাইন নিন →'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* STEP 02: PRODUCT INFORMATION (CORE UNIFIED LAYOUT) */}
            {activeStep === 2 && (
              <section className={`${FORM_PANEL_CLS} space-y-6`}>
                <FormSectionHeader
                  index="02"
                  title="পণ্যের তথ্য"
                  right={
                    <button
                      type="button"
                      onClick={() => scrollToStep(1)}
                      className="text-xs font-extrabold text-[#1D56DB] hover:underline cursor-pointer whitespace-nowrap"
                    >
                      ডিজাইন বদল
                    </button>
                  }
                />

                {/* Calm High-Contrast Inline AI Helper Row */}
                <div className={`${FORM_SUBPANEL_CLS} space-y-2.5`}>
                  <FormField
                    id="f-ai-note"
                    label="AI দিয়ে দ্রুত পূরণ"
                  >
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        id="f-ai-note"
                        type="text"
                        value={aiPromptNote}
                        onChange={(e) => {
                          setAiPromptNote(e.target.value);
                          if (!productTitle.trim()) setProductTitle(e.target.value);
                        }}
                        className={`${FORM_INPUT_CLS} sm:flex-1 sm:min-w-0`}
                      />
                      <button
                        type="button"
                        disabled={isAiHelping}
                        onClick={handleAiAssistCopy}
                        className={FORM_DARK_BTN_CLS}
                      >
                        {isAiHelping ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>লিখছে...</span>
                          </>
                        ) : (
                          <span>AI অটো-ফিল</span>
                        )}
                      </button>
                    </div>
                  </FormField>

                  {aiError && (
                    <p className="text-xs font-semibold text-rose-700 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{aiError}</span>
                    </p>
                  )}
                  {aiSuccessMsg && (
                    <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>{aiSuccessMsg}</span>
                    </p>
                  )}
                </div>

                {/* Core Fields: Product Name, Brand/Shop, Category, Short Description */}
                <div className="space-y-5">
                  <FormField
                    id="f-title"
                    label="পণ্যের নাম"
                    required
                  >
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        id="f-title"
                        type="text"
                        required
                        value={productTitle}
                        onChange={(e) => {
                          setProductTitle(e.target.value);
                          setValidationError('');
                        }}
                        className={`${FORM_INPUT_CLS} sm:flex-1 sm:min-w-0`}
                      />
                      <button
                        type="button"
                        disabled={isAiHelping}
                        onClick={handleAiAssistCopy}
                        className={FORM_SECONDARY_BTN_CLS}
                      >
                        {isAiHelping && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                        <span>AI রিরাইট</span>
                      </button>
                    </div>
                  </FormField>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField
                      id="f-brand"
                      label="ব্র্যান্ড / শপের নাম"
                    >
                      <input
                        id="f-brand"
                        type="text"
                        value={brandName}
                        onChange={(e) => setBrandName(e.target.value)}
                        className={FORM_INPUT_CLS}
                      />
                    </FormField>

                    <FormField
                      id="f-category"
                      label="ক্যাটাগরি"
                    >
                      <select
                        id="f-category"
                        value={productCategory || categoryOptions[0]}
                        onChange={(e) => setProductCategory(e.target.value)}
                        className={FORM_SELECT_CLS}
                      >
                        {categoryOptions.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </FormField>
                  </div>

                  <FormField
                    id="f-intro"
                    label="পণ্যের সংক্ষিপ্ত বিবরণ"
                    meta={<FormCharCounter current={benefitsIntroText.length} max={300} />}
                  >
                    <textarea
                      id="f-intro"
                      rows={4}
                      maxLength={350}
                      value={benefitsIntroText}
                      onChange={(e) => setBenefitsIntroText(e.target.value)}
                      className={FORM_TEXTAREA_CLS}
                    />
                    <div className="pt-1.5 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        disabled={isAiHelping}
                        onClick={handleAiAssistCopy}
                        className={FORM_COMPACT_BTN_CLS}
                      >
                        {isAiHelping && <Loader2 className="w-3 h-3 animate-spin" />}
                        <span>AI দিয়ে বড় করুন</span>
                      </button>
                    </div>
                  </FormField>
                </div>
              </section>
            )}

            {/* STEP 03: PRICING, DELIVERY & PAYMENT */}
            {activeStep === 3 && (
              <section className={`${FORM_PANEL_CLS} space-y-6`}>
                <FormSectionHeader
                  index="03"
                  title="মূল্য, ডেলিভারি ও পেমেন্ট"
                />

                {/* Offer Toggle + Savings */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#CBD5E1]">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={applyOffer}
                    onClick={() => setApplyOffer((prev) => !prev)}
                    className="inline-flex items-center gap-2.5 cursor-pointer select-none text-left"
                  >
                    <span
                      className={`w-5 h-5 rounded-[2px] border-[1.5px] flex items-center justify-center shrink-0 transition-colors ${
                        applyOffer
                          ? 'bg-[#1D56DB] border-[#1D56DB] text-white'
                          : 'bg-white border-[#0F172A]'
                      }`}
                    >
                      {applyOffer && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </span>
                    <span className="text-[14px] font-bold text-[#0F172A]">
                      ডিসকাউন্ট / অফার চালু করুন
                    </span>
                  </button>

                  {discountPercent > 0 && (
                    <span className="px-2.5 py-1 bg-emerald-50 border border-emerald-700 rounded-[2px] text-[11.5px] font-bold text-emerald-800 tabular-nums">
                      {toBnNum(discountPercent)}% ছাড় · সাশ্রয় ৳{toBnNum(savingsAmount)}
                    </span>
                  )}
                </div>

                {/* Prices & Delivery Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    id="f-reg-price"
                    label="নিয়মিত দাম (৳)"
                  >
                    <input
                      id="f-reg-price"
                      type="number"
                      value={regularPrice}
                      onChange={(e) => setRegularPrice(e.target.value)}
                      className={`${FORM_INPUT_CLS} font-bold tabular-nums`}
                    />
                  </FormField>

                  <FormField
                    id="f-offer-price"
                    label="অফার দাম (৳)"
                    required
                  >
                    <input
                      id="f-offer-price"
                      type="number"
                      value={offerPrice}
                      onChange={(e) => setOfferPrice(e.target.value)}
                      disabled={!applyOffer}
                      className={`${FORM_INPUT_CLS} font-bold tabular-nums`}
                    />
                  </FormField>

                  <FormField
                    id="f-dhaka"
                    label="ডেলিভারি: ঢাকার ভিতরে (৳)"
                  >
                    <input
                      id="f-dhaka"
                      type="number"
                      value={insideDhakaCharge}
                      onChange={(e) => setInsideDhakaCharge(e.target.value)}
                      className={`${FORM_INPUT_CLS} font-bold tabular-nums`}
                    />
                  </FormField>

                  <FormField
                    id="f-outside"
                    label="ডেলিভারি: ঢাকার বাইরে (৳)"
                  >
                    <input
                      id="f-outside"
                      type="number"
                      value={outsideDhakaCharge}
                      onChange={(e) => setOutsideDhakaCharge(e.target.value)}
                      className={`${FORM_INPUT_CLS} font-bold tabular-nums`}
                    />
                  </FormField>
                </div>

                {/* Payment Methods (Clean divider rows, no stacked boxes) */}
                <div className="space-y-2 pt-4 border-t border-[#CBD5E1]">
                  <span className={SHARP_LABEL_CLS}>
                    পেমেন্ট মাধ্যম
                    <span className="text-[#DC2626] font-black text-[15px] ml-1">*</span>
                  </span>

                  <div className="divide-y divide-[#CBD5E1] border-y border-[#0F172A]">
                    {/* Cash on Delivery */}
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={paymentMethods.cod}
                      onClick={() =>
                        setPaymentMethods((prev) => ({ ...prev, cod: !prev.cod }))
                      }
                      className="w-full flex items-center justify-between gap-3 h-[50px] px-1 cursor-pointer select-none transition-colors text-left"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-5 h-5 rounded-[2px] border-[1.5px] flex items-center justify-center shrink-0 transition-colors ${
                            paymentMethods.cod
                              ? 'bg-[#1D56DB] border-[#1D56DB] text-white'
                              : 'bg-white border-[#0F172A]'
                          }`}
                        >
                          {paymentMethods.cod && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </span>
                        <span className="text-[14px] font-bold text-[#0F172A] truncate">
                          ক্যাশ অন ডেলিভারি
                        </span>
                      </div>
                      <span className="inline-flex items-center justify-center h-7 w-9 text-emerald-700 shrink-0">
                        <Banknote className="w-5 h-5 stroke-[2.2]" aria-hidden="true" />
                      </span>
                    </button>

                    {/* bKash */}
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={paymentMethods.bkash}
                      onClick={() =>
                        setPaymentMethods((prev) => ({ ...prev, bkash: !prev.bkash }))
                      }
                      className="w-full flex items-center justify-between gap-3 h-[50px] px-1 cursor-pointer select-none transition-colors text-left"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-5 h-5 rounded-[2px] border-[1.5px] flex items-center justify-center shrink-0 transition-colors ${
                            paymentMethods.bkash
                              ? 'bg-[#1D56DB] border-[#1D56DB] text-white'
                              : 'bg-white border-[#0F172A]'
                          }`}
                        >
                          {paymentMethods.bkash && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </span>
                        <span className="text-[14px] font-bold text-[#0F172A] truncate">
                          বিকাশ পেমেন্ট
                        </span>
                      </div>
                      <img
                        src="/assets/payments/bkash.svg"
                        alt="bKash"
                        className="h-6 w-auto max-w-[68px] object-contain shrink-0"
                        draggable={false}
                      />
                    </button>

                    {/* Nagad */}
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={paymentMethods.nagad}
                      onClick={() =>
                        setPaymentMethods((prev) => ({ ...prev, nagad: !prev.nagad }))
                      }
                      className="w-full flex items-center justify-between gap-3 h-[50px] px-1 cursor-pointer select-none transition-colors text-left"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-5 h-5 rounded-[2px] border-[1.5px] flex items-center justify-center shrink-0 transition-colors ${
                            paymentMethods.nagad
                              ? 'bg-[#1D56DB] border-[#1D56DB] text-white'
                              : 'bg-white border-[#0F172A]'
                          }`}
                        >
                          {paymentMethods.nagad && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </span>
                        <span className="text-[14px] font-bold text-[#0F172A] truncate">
                          নগদ পেমেন্ট
                        </span>
                      </div>
                      <img
                        src="/assets/payments/nagad.svg"
                        alt="Nagad"
                        className="h-6 w-auto max-w-[70px] object-contain shrink-0"
                        draggable={false}
                      />
                    </button>
                  </div>
                </div>
              </section>
            )}

            {/* STEP 04: PRODUCT PHOTOS */}
            {activeStep === 4 && (
              <section className={`${FORM_PANEL_CLS} space-y-5`}>
                <FormSectionHeader
                  index="04"
                  title="পণ্যের ছবি"
                  description={`যোগ করা ছবি: ${filledImageCountBn} / ৮টি`}
                  right={
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={isFetchingPexels}
                        onClick={() =>
                          fetchPexelsProductPhotos({ autoAttachCount: productImages.length === 0 ? 2 : 0 })
                        }
                        className={FORM_SECONDARY_BTN_CLS}
                      >
                        {isFetchingPexels ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            <span>খুঁজছে...</span>
                          </>
                        ) : (
                          <span>AI ছবি খুঁজুন</span>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className={FORM_DARK_BTN_CLS}
                      >
                        <Upload className="w-3.5 h-3.5 shrink-0" />
                        <span>ছবি আপলোড করুন</span>
                      </button>
                    </div>
                  }
                />

                {pexelsError && (
                  <div className="text-xs font-semibold text-amber-900 bg-amber-50 border border-amber-500 px-3 py-2 rounded-[2px]">
                    {pexelsError}
                  </div>
                )}

                {pexelsResults.length > 0 && (
                  <div className="py-3 border-y border-[#CBD5E1] space-y-2.5">
                    <div className="flex items-center justify-between text-[11.5px] font-bold text-[#475569]">
                      <span>{pexelsQueryUsed || 'AI ফলাফল'}</span>
                      <span>ক্লিক করে যোগ করুন</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {pexelsResults.map((photo) => {
                        const isPicked = productImages.includes(photo.url);
                        return (
                          <button
                            key={photo.id}
                            type="button"
                            onClick={() => {
                              setProductImages((prev) =>
                                prev.includes(photo.url)
                                  ? prev.filter((u) => u !== photo.url)
                                  : [...prev, photo.url].slice(0, 8)
                              );
                            }}
                            className={`relative aspect-[4/3] border overflow-hidden cursor-pointer rounded-[2px] ${
                              isPicked ? 'border-[#1D56DB] ring-2 ring-[#1D56DB]/25' : 'border-[#CBD5E1] hover:border-[#0F172A]'
                            }`}
                          >
                            <img
                              src={photo.thumbUrl}
                              alt={photo.alt}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                            <span
                              className={`absolute bottom-1.5 right-1.5 w-5 h-5 text-[11px] font-bold flex items-center justify-center rounded-[2px] ${
                                isPicked ? 'bg-[#1D56DB] text-white' : 'bg-[#0F172A]/85 text-white'
                              }`}
                            >
                              {isPicked ? '✓' : '+'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  multiple
                  accept="image/*"
                  className="hidden"
                />

                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDraggingImage(true);
                  }}
                  onDragLeave={() => setIsDraggingImage(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDraggingImage(false);
                    if (e.dataTransfer.files?.length) {
                      processImageFiles(e.dataTransfer.files);
                    }
                  }}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-[2px] py-12 px-4 text-center cursor-pointer transition-colors ${
                    isDraggingImage
                      ? 'border-[#1D56DB] bg-[#EFF6FF]'
                      : 'border-[#CBD5E1] bg-[#F8FAFC] hover:border-[#0F172A]'
                  }`}
                >
                  <FolderUp className="w-8 h-8 text-[#64748B] mx-auto mb-2.5" />
                  <p className="text-[14.5px] font-extrabold text-[#0F172A]">
                    এখানে ছবি ড্র্যাগ করুন অথবা ক্লিক করে আপলোড করুন
                  </p>
                </div>

                {/* 8-SLOT THUMBNAIL STRIP */}
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                  {Array.from({ length: 8 }).map((_, i) => {
                    const img = productImages[i];
                    if (img) {
                      return (
                        <div
                          key={i}
                          className={`relative aspect-square border rounded-[2px] overflow-hidden bg-white group ${
                            i === 0 ? 'border-[#1D56DB] ring-2 ring-[#1D56DB]/25' : 'border-[#0F172A]'
                          }`}
                        >
                          <img
                            src={img}
                            alt={`Product ${i + 1}`}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                          {i === 0 ? (
                            <span className="absolute bottom-0 inset-x-0 bg-[#1D56DB] text-white text-[9px] font-bold text-center leading-tight py-0.5">
                              Main
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => makePrimaryImage(i)}
                              className="absolute bottom-0 inset-x-0 bg-[#0F172A]/85 text-white text-[9px] font-bold text-center leading-tight py-0.5 opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity"
                            >
                              Main
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => removeImage(i)}
                            className="absolute top-0.5 right-0.5 w-4 h-4 bg-[#0F172A]/85 hover:bg-rose-600 text-white flex items-center justify-center rounded-[2px] cursor-pointer"
                            aria-label="Remove image"
                          >
                            <X className="w-2.5 h-2.5" />
                          </button>
                        </div>
                      );
                    }
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="aspect-square border border-dashed border-[#CBD5E1] hover:border-[#0F172A] bg-white hover:bg-[#F8FAFC] rounded-[2px] flex items-center justify-center text-[#64748B] hover:text-[#0F172A] cursor-pointer transition-colors"
                        aria-label={`Add image ${i + 1}`}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    );
                  })}
                </div>
              </section>
            )}

            {/* STEP 05: BENEFITS, EXTRA SECTIONS, ADVANCED SETTINGS & PUBLISH */}
            {activeStep === 5 && (
              <div className="space-y-5">
                {/* QUICK SUMMARY STRIP */}
                <section className="border-y border-[#CBD5E1] py-3 flex flex-wrap items-center justify-between gap-3 text-[12.5px]">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <span className="font-bold text-[#0F172A]">
                      {productTitle.trim() || 'পণ্যের নাম দেওয়া হয়নি'}
                    </span>
                    <span className="text-[#475569]">•</span>
                    <span className="font-bold text-[#1D56DB] tabular-nums">
                      ৳{toBnNum(applyOffer && offerPrice ? offerPrice : regularPrice || '—')}
                    </span>
                    <span className="text-[#475569]">•</span>
                    <span className="text-[#475569] tabular-nums">
                      {filledImageCountBn}টি ছবি
                    </span>
                    <span className="text-[#475569]">•</span>
                    <span className="text-[#475569] tabular-nums">
                      {toBnNum(enabledPaymentCount)}টি পেমেন্ট
                    </span>
                    <span className="text-[#475569]">•</span>
                    <span className="text-[#475569] tabular-nums">
                      {toBnNum(filledBenefitCount)}টি সুবিধা
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsPreviewModalOpen(true)}
                    className="text-[#1D56DB] hover:underline font-bold cursor-pointer whitespace-nowrap"
                  >
                    প্রিভিউ দেখুন →
                  </button>
                </section>

                {/* BENEFITS & WHATSAPP & SECTION CUSTOMIZERS */}
                <section className={`${FORM_PANEL_CLS} space-y-6`}>
                  <FormSectionHeader
                    index="05"
                    title="সুবিধা ও অতিরিক্ত সেকশন"
                  />

                  <div className="space-y-2.5">
                    <span className={SHARP_LABEL_CLS}>
                      পণ্যের মূল বৈশিষ্ট্য / সুবিধা
                    </span>
                    {benefitRows.map((rowVal, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <span className="w-6 shrink-0 text-right text-[13.5px] font-extrabold text-[#1D56DB] tabular-nums">
                          {toBnNum(idx + 1)}.
                        </span>
                        <input
                          type="text"
                          value={rowVal}
                          onChange={(e) => {
                            const updated = [...benefitRows];
                            updated[idx] = e.target.value;
                            setBenefitRows(updated);
                          }}
                          className={`${FORM_INPUT_CLS} flex-1 min-w-0`}
                        />
                        {benefitRows.length > 1 && (
                          <button
                            type="button"
                            onClick={() => setBenefitRows(benefitRows.filter((_, i) => i !== idx))}
                            className="w-[46px] h-[46px] shrink-0 border-[1.5px] border-[#0F172A] hover:border-rose-600 hover:bg-rose-50 hover:text-rose-700 bg-white flex items-center justify-center rounded-[2px] text-[#0F172A] cursor-pointer transition-colors"
                            aria-label="Remove point"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => setBenefitRows([...benefitRows, ''])}
                      className={FORM_COMPACT_BTN_CLS}
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>আরও সুবিধা যোগ করুন</span>
                    </button>
                  </div>

                  <div className="pt-4 border-t border-[#CBD5E1]">
                    <FormField
                      id="f-whatsapp"
                      label="WhatsApp / হটলাইন নম্বর"
                    >
                      <input
                        id="f-whatsapp"
                        type="tel"
                        value={whatsappNumber}
                        onChange={(e) => setWhatsappNumber(e.target.value)}
                        className={`${FORM_INPUT_CLS} font-mono`}
                      />
                    </FormField>
                  </div>

                  {/* 3 STACKED SECTION TOGGLES & EDITORS (Clean divider rows) */}
                  <div className="divide-y divide-[#CBD5E1] border-y border-[#0F172A]">
                    {/* Toggle 1: Reviews */}
                    <div className="py-3.5">
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={showReviewsSection}
                        onClick={() => setShowReviewsSection((prev) => !prev)}
                        className="inline-flex items-center gap-2.5 cursor-pointer select-none text-left"
                      >
                        <span
                          className={`w-4.5 h-4.5 rounded-[2px] border flex items-center justify-center shrink-0 transition-colors ${
                            showReviewsSection
                              ? 'bg-[#1D56DB] border-[#1D56DB] text-white'
                              : 'bg-white border-[#94A3B8]'
                          }`}
                        >
                          {showReviewsSection && <Check className="w-3 h-3 stroke-[3]" />}
                        </span>
                        <span className="text-[13px] font-bold text-[#0F172A]">
                          কাস্টমার রিভিউ সেকশন
                        </span>
                      </button>

                      {showReviewsSection && (
                        <div className="mt-3 pt-3 border-t border-[#E2E8F0] space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11.5px] font-bold text-[#475569]">রিভিউ কাস্টমাইজ করুন</span>
                            <button
                              type="button"
                              onClick={() => handleAiSectionHelper('reviews')}
                              disabled={aiSectionLoading === 'reviews'}
                              className="inline-flex items-center gap-1 h-7 px-2.5 bg-[#1D56DB] hover:bg-[#0F172A] disabled:opacity-60 text-white text-[11px] font-bold rounded-[2px] cursor-pointer transition-colors"
                            >
                              {aiSectionLoading === 'reviews' && (
                                <Loader2 className="w-3 h-3 animate-spin" />
                              )}
                              <span>AI দিয়ে লিখুন</span>
                            </button>
                          </div>
                          {aiSectionMsg?.section === 'reviews' && (
                            <p className={`text-[11.5px] font-semibold ${aiSectionMsg.isError ? 'text-rose-600' : 'text-emerald-700'}`}>
                              {aiSectionMsg.text}
                            </p>
                          )}
                          <input
                            type="text"
                            value={reviewsHeading}
                            onChange={(e) => setReviewsHeading(e.target.value)}
                            placeholder="রিভিউ সেকশনের হেডিং (যেমন: সম্মানিত কাস্টমার রিভিউ)"
                            className={SHARP_INPUT_SM_CLS}
                          />
                          {customReviews.map((rev, idx) => (
                            <div key={idx} className="pt-2 border-t border-[#CBD5E1] space-y-1.5">
                              <div className="flex items-center justify-between">
                                <span className="text-[11px] font-bold text-[#475569]">
                                  রিভিউ #{toBnNum(idx + 1)}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => setCustomReviews((prev) => prev.filter((_, i) => i !== idx))}
                                  className="text-[11px] font-bold text-rose-600 hover:underline cursor-pointer"
                                >
                                  মুছুন
                                </button>
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
                                <input
                                  type="text"
                                  value={rev.name}
                                  onChange={(e) =>
                                    setCustomReviews((prev) =>
                                      prev.map((item, i) => (i === idx ? { ...item, name: e.target.value } : item))
                                    )
                                  }
                                  placeholder="নাম"
                                  className={SHARP_INPUT_SM_CLS}
                                />
                                <input
                                  type="text"
                                  value={rev.city}
                                  onChange={(e) =>
                                    setCustomReviews((prev) =>
                                      prev.map((item, i) => (i === idx ? { ...item, city: e.target.value } : item))
                                    )
                                  }
                                  placeholder="শহর"
                                  className={SHARP_INPUT_SM_CLS}
                                />
                                <input
                                  type="text"
                                  value={rev.tag}
                                  onChange={(e) =>
                                    setCustomReviews((prev) =>
                                      prev.map((item, i) => (i === idx ? { ...item, tag: e.target.value } : item))
                                    )
                                  }
                                  placeholder="ট্যাগ"
                                  className={SHARP_INPUT_SM_CLS}
                                />
                              </div>
                              <textarea
                                rows={2}
                                value={rev.quote}
                                onChange={(e) =>
                                  setCustomReviews((prev) =>
                                    prev.map((item, i) => (i === idx ? { ...item, quote: e.target.value } : item))
                                  )
                                }
                                placeholder="কাস্টমারের মন্তব্য লিখুন..."
                                className="w-full p-2.5 bg-white border border-[#CBD5E1] focus:border-[#1D56DB] rounded-[2px] text-[12px] outline-none resize-none"
                              />
                            </div>
                          ))}
                          <button
                            type="button"
                            onClick={() =>
                              setCustomReviews((prev) => [
                                ...prev,
                                { name: '', city: 'ঢাকা', tag: 'ভেরিফায়েড ক্রেতা', quote: '' },
                              ])
                            }
                            className="inline-flex items-center gap-1 h-7 px-2.5 bg-white border border-[#0F172A] text-[#0F172A] text-[11px] font-bold rounded-[2px] cursor-pointer hover:bg-[#0F172A] hover:text-white transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                            <span>রিভিউ যোগ করুন</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Toggle 2: Packages */}
                    <div className="py-3.5">
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={showPackagesSection}
                        onClick={() => setShowPackagesSection((prev) => !prev)}
                        className="inline-flex items-center gap-2.5 cursor-pointer select-none text-left"
                      >
                        <span
                          className={`w-4.5 h-4.5 rounded-[2px] border flex items-center justify-center shrink-0 transition-colors ${
                            showPackagesSection
                              ? 'bg-[#1D56DB] border-[#1D56DB] text-white'
                              : 'bg-white border-[#94A3B8]'
                          }`}
                        >
                          {showPackagesSection && <Check className="w-3 h-3 stroke-[3]" />}
                        </span>
                        <span className="text-[13px] font-bold text-[#0F172A]">
                          অফার প্যাকেজ সেকশন
                        </span>
                      </button>

                      {showPackagesSection && (
                        <div className="mt-3 pt-3 border-t border-[#E2E8F0] space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11.5px] font-bold text-[#475569]">প্যাকেজ কাস্টমাইজ করুন</span>
                            <button
                              type="button"
                              onClick={() => handleAiSectionHelper('packages')}
                              disabled={aiSectionLoading === 'packages'}
                              className="inline-flex items-center gap-1 h-7 px-2.5 bg-[#1D56DB] hover:bg-[#0F172A] disabled:opacity-60 text-white text-[11px] font-bold rounded-[2px] cursor-pointer transition-colors"
                            >
                              {aiSectionLoading === 'packages' && (
                                <Loader2 className="w-3 h-3 animate-spin" />
                              )}
                              <span>AI দিয়ে লিখুন</span>
                            </button>
                          </div>
                          {aiSectionMsg?.section === 'packages' && (
                            <p className={`text-[11.5px] font-semibold ${aiSectionMsg.isError ? 'text-rose-600' : 'text-emerald-700'}`}>
                              {aiSectionMsg.text}
                            </p>
                          )}
                          <input
                            type="text"
                            value={packagesHeading}
                            onChange={(e) => setPackagesHeading(e.target.value)}
                            placeholder="প্যাকেজ সেকশনের হেডিং (যেমন: পছন্দের প্যাকেজ বেছে নিন)"
                            className={SHARP_INPUT_SM_CLS}
                          />
                          {customPackages.map((pkg, idx) => (
                            <div key={idx} className="pt-2 border-t border-[#CBD5E1] space-y-1.5">
                              <div className="flex items-center justify-between">
                                <span className="text-[11px] font-bold text-[#475569]">
                                  প্যাকেজ #{toBnNum(idx + 1)}
                                </span>
                                <div className="flex items-center gap-2.5">
                                  <label className="inline-flex items-center gap-1 text-[11px] font-bold text-[#334155] cursor-pointer">
                                    <input
                                      type="checkbox"
                                      checked={Boolean(pkg.popular)}
                                      onChange={(e) =>
                                        setCustomPackages((prev) =>
                                          prev.map((item, i) => (i === idx ? { ...item, popular: e.target.checked } : item))
                                        )
                                      }
                                      className="w-3.5 h-3.5 accent-[#1D56DB]"
                                    />
                                    <span>জনপ্রিয়</span>
                                  </label>
                                  <button
                                    type="button"
                                    onClick={() => setCustomPackages((prev) => prev.filter((_, i) => i !== idx))}
                                    className="text-[11px] font-bold text-rose-600 hover:underline cursor-pointer"
                                  >
                                    মুছুন
                                  </button>
                                </div>
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                                <input
                                  type="text"
                                  value={pkg.name}
                                  onChange={(e) =>
                                    setCustomPackages((prev) =>
                                      prev.map((item, i) => (i === idx ? { ...item, name: e.target.value } : item))
                                    )
                                  }
                                  placeholder="প্যাকেজের নাম"
                                  className={SHARP_INPUT_SM_CLS}
                                />
                                <input
                                  type="text"
                                  value={pkg.tag}
                                  onChange={(e) =>
                                    setCustomPackages((prev) =>
                                      prev.map((item, i) => (i === idx ? { ...item, tag: e.target.value } : item))
                                    )
                                  }
                                  placeholder="ট্যাগ (যেমন: জনপ্রিয়)"
                                  className={SHARP_INPUT_SM_CLS}
                                />
                              </div>
                              <div className="grid grid-cols-3 gap-1.5">
                                <input
                                  type="number"
                                  min={1}
                                  value={pkg.qty}
                                  onChange={(e) =>
                                    setCustomPackages((prev) =>
                                      prev.map((item, i) =>
                                        i === idx ? { ...item, qty: Math.max(1, parseInt(e.target.value, 10) || 1) } : item
                                      )
                                    )
                                  }
                                  placeholder="পরিমাণ"
                                  className={`${SHARP_INPUT_SM_CLS} tabular-nums`}
                                />
                                <input
                                  type="number"
                                  min={0}
                                  value={pkg.price}
                                  onChange={(e) =>
                                    setCustomPackages((prev) =>
                                      prev.map((item, i) =>
                                        i === idx ? { ...item, price: Math.max(0, parseInt(e.target.value, 10) || 0) } : item
                                      )
                                    )
                                  }
                                  placeholder="দাম (৳)"
                                  className={`${SHARP_INPUT_SM_CLS} tabular-nums`}
                                />
                                <input
                                  type="number"
                                  min={0}
                                  value={pkg.oldPrice ?? ''}
                                  onChange={(e) =>
                                    setCustomPackages((prev) =>
                                      prev.map((item, i) =>
                                        i === idx
                                          ? {
                                              ...item,
                                              oldPrice: e.target.value === '' ? undefined : Math.max(0, parseInt(e.target.value, 10) || 0),
                                            }
                                          : item
                                      )
                                    )
                                  }
                                  placeholder="আগের দাম"
                                  className={`${SHARP_INPUT_SM_CLS} tabular-nums`}
                                />
                              </div>
                              <input
                                type="text"
                                value={pkg.desc}
                                onChange={(e) =>
                                  setCustomPackages((prev) =>
                                    prev.map((item, i) => (i === idx ? { ...item, desc: e.target.value } : item))
                                  )
                                }
                                placeholder="ছোট বিবরণ (যেমন: ফ্রি প্যাকেজিং)"
                                className={SHARP_INPUT_SM_CLS}
                              />
                            </div>
                          ))}
                          <button
                            type="button"
                            onClick={() => {
                              const base = parseInt(offerPrice, 10) || 990;
                              const reg = parseInt(regularPrice, 10) || Math.round(base * 1.25);
                              const nextQty = customPackages.length + 1;
                              setCustomPackages((prev) => [
                                ...prev,
                                {
                                  name: `${nextQty} ${unitLabel.trim() || 'পিস'} প্যাক`,
                                  tag: nextQty === 2 ? 'জনপ্রিয় কম্বো' : 'অফার',
                                  desc: '',
                                  qty: nextQty,
                                  price: base * nextQty,
                                  oldPrice: reg * nextQty,
                                  popular: nextQty === 2,
                                },
                              ]);
                            }}
                            className="inline-flex items-center gap-1 h-7 px-2.5 bg-white border border-[#0F172A] text-[#0F172A] text-[11px] font-bold rounded-[2px] cursor-pointer hover:bg-[#0F172A] hover:text-white transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                            <span>প্যাকেজ যোগ করুন</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Toggle 3: Order Form Customizer */}
                    <div className="py-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={showCheckoutSection}
                          onClick={() => setShowCheckoutSection((prev) => !prev)}
                          className="inline-flex items-center gap-2.5 cursor-pointer select-none text-left"
                        >
                          <span
                            className={`w-4.5 h-4.5 rounded-[2px] border flex items-center justify-center shrink-0 transition-colors ${
                              showCheckoutSection
                                ? 'bg-[#1D56DB] border-[#1D56DB] text-white'
                                : 'bg-white border-[#94A3B8]'
                            }`}
                          >
                            {showCheckoutSection && <Check className="w-3 h-3 stroke-[3]" />}
                          </span>
                          <span className="text-[13px] font-bold text-[#0F172A]">
                            অর্ডার ফর্ম কাস্টমাইজেশন
                          </span>
                        </button>

                        {showCheckoutSection && (
                          <button
                            type="button"
                            onClick={() => handleAiSectionHelper('orderForm')}
                            disabled={aiSectionLoading === 'orderForm'}
                            className="inline-flex items-center gap-1 h-7 px-2.5 bg-[#1D56DB] hover:bg-[#0F172A] disabled:opacity-60 text-white text-[11px] font-bold rounded-[2px] cursor-pointer shrink-0 transition-colors"
                          >
                            {aiSectionLoading === 'orderForm' && (
                              <Loader2 className="w-3 h-3 animate-spin" />
                            )}
                            <span>AI লিখুন</span>
                          </button>
                        )}
                      </div>

                      {showCheckoutSection && (
                        <div className="mt-3 pt-3 border-t border-[#E2E8F0] space-y-2">
                          {aiSectionMsg?.section === 'orderForm' && (
                            <p className={`text-[11.5px] font-semibold ${aiSectionMsg.isError ? 'text-rose-600' : 'text-emerald-700'}`}>
                              {aiSectionMsg.text}
                            </p>
                          )}

                          <input
                            type="text"
                            value={checkoutHeading}
                            onChange={(e) => setCheckoutHeading(e.target.value)}
                            placeholder="অর্ডার করতে নিচের ফর্মটি পূরণ করুন"
                            className={SHARP_INPUT_SM_CLS}
                          />
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            <input
                              type="text"
                              value={orderFormConfig.nameLabel || ''}
                              onChange={(e) =>
                                setOrderFormConfig((prev) => ({ ...prev, nameLabel: e.target.value }))
                              }
                              placeholder="আপনার নাম"
                              className={SHARP_INPUT_SM_CLS}
                            />
                            <input
                              type="text"
                              value={orderFormConfig.phoneLabel || ''}
                              onChange={(e) =>
                                setOrderFormConfig((prev) => ({ ...prev, phoneLabel: e.target.value }))
                              }
                              placeholder="মোবাইল নম্বর"
                              className={SHARP_INPUT_SM_CLS}
                            />
                            <input
                              type="text"
                              value={orderFormConfig.addressLabel || ''}
                              onChange={(e) =>
                                setOrderFormConfig((prev) => ({ ...prev, addressLabel: e.target.value }))
                              }
                              placeholder="সম্পূর্ণ ঠিকানা"
                              className={SHARP_INPUT_SM_CLS}
                            />
                          </div>

                          <div className="flex flex-wrap items-center gap-3 pt-1">
                            <input
                              type="text"
                              value={orderFormConfig.submitButtonText || ''}
                              onChange={(e) =>
                                setOrderFormConfig((prev) => ({ ...prev, submitButtonText: e.target.value }))
                              }
                              placeholder="অর্ডার কনফার্ম করুন"
                              className="h-9 px-3 bg-white border border-[#0F172A] text-[#0F172A] text-[12px] font-bold rounded-[2px] w-48 outline-none focus:border-[#1D56DB] focus:ring-2 focus:ring-[#1D56DB]/15"
                            />
                            <label className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#334155] cursor-pointer">
                              <input
                                type="checkbox"
                                checked={Boolean(orderFormConfig.showNoteField)}
                                onChange={(e) =>
                                  setOrderFormConfig((prev) => ({ ...prev, showNoteField: e.target.checked }))
                                }
                                className="w-3.5 h-3.5 accent-[#1D56DB]"
                              />
                              <span>নোট/সাইজ ফিল্ড</span>
                            </label>
                          </div>

                          {orderFormConfig.showNoteField && (
                            <input
                              type="text"
                              value={orderFormConfig.noteLabel || ''}
                              onChange={(e) =>
                                setOrderFormConfig((prev) => ({ ...prev, noteLabel: e.target.value }))
                              }
                              placeholder="সাইজ / কালার বা বিশেষ নোট (ঐচ্ছিক)"
                              className={SHARP_INPUT_SM_CLS}
                            />
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </section>

                {/* ADVANCED SETTINGS */}
                <section className={`${FORM_PANEL_CLS} space-y-3`}>
                  <FormSectionHeader
                    title="অতিরিক্ত সেটিংস"
                    right={<Settings className="w-4 h-4 text-[#0F172A]" />}
                  />

                  {/* Accordion 1: Facebook Pixel / API */}
                  <div className="border-b border-[#CBD5E1]">
                    <button
                      type="button"
                      onClick={() => setAdvPixelOpen((v) => !v)}
                      className="w-full px-3.5 py-2.5 flex items-center gap-2.5 text-left text-[12.5px] font-bold text-[#0F172A] hover:bg-[#EFF6FF]/60 cursor-pointer transition-colors"
                    >
                      <span className="w-4 h-4 border border-[#0F172A] bg-white flex items-center justify-center shrink-0">
                        {advPixelOpen ? <Minus className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                      </span>
                      <span>পিক্সেল ও ট্র্যাকিং কোড</span>
                    </button>
                    {advPixelOpen && (
                      <div className="px-3.5 pb-3.5 pt-2.5 border-t border-[#E2E8F0] bg-white space-y-2.5">
                        <div>
                          <label htmlFor="f-pixel" className={SHARP_LABEL_CLS}>
                            Facebook Pixel ID
                          </label>
                          <input
                            id="f-pixel"
                            type="text"
                            value={fbPixelId}
                            onChange={(e) => setFbPixelId(e.target.value)}
                            className={`${SHARP_INPUT_SM_CLS} font-mono`}
                          />
                        </div>
                        <div>
                          <label htmlFor="f-capi" className={SHARP_LABEL_CLS}>
                            Conversion API Token (ঐচ্ছিক)
                          </label>
                          <input
                            id="f-capi"
                            type="text"
                            value={fbConversionToken}
                            onChange={(e) => setFbConversionToken(e.target.value)}
                            className={`${SHARP_INPUT_SM_CLS} font-mono`}
                          />
                        </div>
                        <div>
                          <label htmlFor="f-slug" className={SHARP_LABEL_CLS}>
                            কাস্টম পেজ লিংক
                          </label>
                          <input
                            id="f-slug"
                            type="text"
                            value={customSlug}
                            onChange={(e) => setCustomSlug(e.target.value)}
                            className={`${SHARP_INPUT_SM_CLS} font-mono`}
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Accordion 2: Countdown Timer & Copy */}
                  <div className="border-b border-[#CBD5E1]">
                    <button
                      type="button"
                      onClick={() => setAdvTimerOpen((v) => !v)}
                      className="w-full px-1 py-3 flex items-center gap-2.5 text-left text-[13.5px] font-bold text-[#0F172A] hover:text-[#1D56DB] cursor-pointer transition-colors"
                    >
                      <span className="w-4 h-4 border border-[#0F172A] bg-white flex items-center justify-center shrink-0">
                        {advTimerOpen ? <Minus className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                      </span>
                      <span>কাউন্টডাউন টাইমার সেটিংস</span>
                    </button>
                    {advTimerOpen && (
                      <div className="pb-4 pt-2 space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label htmlFor="f-cd-days" className={SHARP_LABEL_CLS}>
                              কাউন্টডাউন দিন
                            </label>
                            <input
                              id="f-cd-days"
                              type="number"
                              min={0}
                              value={countdownDays}
                              onChange={(e) => setCountdownDays(e.target.value)}
                              className={`${SHARP_INPUT_SM_CLS} tabular-nums`}
                            />
                          </div>
                          <div>
                            <label htmlFor="f-cd-hours" className={SHARP_LABEL_CLS}>
                              কাউন্টডাউন ঘণ্টা
                            </label>
                            <input
                              id="f-cd-hours"
                              type="number"
                              min={0}
                              max={23}
                              value={countdownHours}
                              onChange={(e) => setCountdownHours(e.target.value)}
                              className={`${SHARP_INPUT_SM_CLS} tabular-nums`}
                            />
                          </div>
                          <div>
                            <label htmlFor="f-tag" className={SHARP_LABEL_CLS}>
                              হিরো ব্যাজ
                            </label>
                            <input
                              id="f-tag"
                              type="text"
                              value={heroBadgeTag}
                              onChange={(e) => setHeroBadgeTag(e.target.value)}
                              className={SHARP_INPUT_SM_CLS}
                            />
                          </div>
                          <div>
                            <label htmlFor="f-unit" className={SHARP_LABEL_CLS}>
                              একক
                            </label>
                            <input
                              id="f-unit"
                              type="text"
                              value={unitLabel}
                              onChange={(e) => setUnitLabel(e.target.value)}
                              className={SHARP_INPUT_SM_CLS}
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label htmlFor="f-cta" className={SHARP_LABEL_CLS}>
                              বাটন লেখা
                            </label>
                            <input
                              id="f-cta"
                              type="text"
                              value={ctaButtonText}
                              onChange={(e) => setCtaButtonText(e.target.value)}
                              className={SHARP_INPUT_SM_CLS}
                            />
                          </div>
                          <div>
                            <label htmlFor="f-pkg-summary" className={SHARP_LABEL_CLS}>
                              অফার হাইলাইট
                            </label>
                            <input
                              id="f-pkg-summary"
                              type="text"
                              value={packageSummaryText}
                              onChange={(e) => setPackageSummaryText(e.target.value)}
                              className={SHARP_INPUT_SM_CLS}
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Accordion 3: Delivery Partner */}
                  <div className="border-b border-[#CBD5E1]">
                    <button
                      type="button"
                      onClick={() => setAdvCourierOpen((v) => !v)}
                      className="w-full px-3.5 py-2.5 flex items-center gap-2.5 text-left text-[12.5px] font-bold text-[#0F172A] hover:bg-[#EFF6FF]/60 cursor-pointer transition-colors"
                    >
                      <span className="w-4 h-4 border border-[#0F172A] bg-white flex items-center justify-center shrink-0">
                        {advCourierOpen ? <Minus className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                      </span>
                      <span>ডেলিভারি পার্টনার (Pathao / Steadfast)</span>
                    </button>
                    {advCourierOpen && (
                      <div className="px-3.5 pb-3.5 pt-2.5 border-t border-[#E2E8F0] bg-white flex flex-wrap gap-5">
                        <label className="inline-flex items-center gap-2 text-xs font-bold text-[#0F172A] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={courierPartners.pathao}
                            onChange={(e) =>
                              setCourierPartners((prev) => ({ ...prev, pathao: e.target.checked }))
                            }
                            className="w-4 h-4 accent-[#1D56DB]"
                          />
                          <span>Pathao Courier</span>
                        </label>
                        <label className="inline-flex items-center gap-2 text-xs font-bold text-[#0F172A] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={courierPartners.steadfast}
                            onChange={(e) =>
                              setCourierPartners((prev) => ({ ...prev, steadfast: e.target.checked }))
                            }
                            className="w-4 h-4 accent-[#1D56DB]"
                          />
                          <span>Steadfast Courier</span>
                        </label>
                      </div>
                    )}
                  </div>
                </section>

                {/* PUBLISH & EXPORT ACTIONS */}
                <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-2.5 pb-2">
                  <button
                    type="button"
                    onClick={handleGenerate}
                    className={`${FORM_PRIMARY_BTN_CLS} h-12 text-[13.5px]`}
                  >
                    <span>ল্যান্ডিং পেজ তৈরি করুন (১০ সেকেন্ডে লাইভ) →</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => downloadSingleHtmlFile(currentLandingData)}
                    className={`${FORM_SECONDARY_BTN_CLS} h-12`}
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    <span>HTML কোড ডাউনলোড করুন</span>
                  </button>
                </div>
              </div>
            )}
          </main>
        )}
      </div>

      {/* STICKY BOTTOM WIZARD ACTION BAR */}
      {!isGenerating && (
        <footer className="w-full bg-white border-t-[1.5px] border-[#0F172A] shrink-0 z-30">
          <div className="w-full max-w-[920px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
            {prevStepMeta ? (
              <button
                type="button"
                onClick={() => scrollToStep(prevStepMeta.step)}
                className={FORM_SECONDARY_BTN_CLS}
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                <span>{prevStepMeta.short}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className={FORM_SECONDARY_BTN_CLS}
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                <span>ফিরুন</span>
              </button>
            )}

            <div className="hidden sm:flex flex-col items-center gap-1 min-w-[140px]">
              <span className="font-mono text-[10.5px] font-bold tracking-[0.12em] text-[#475569]">
                ধাপ {toBnNum(activeStep)} / ৫
              </span>
              <div className="w-full h-1.5 bg-[#E2E8F0] overflow-hidden">
                <div
                  className="h-full bg-[#1D56DB] transition-all duration-300"
                  style={{ width: `${(activeStep / 5) * 100}%` }}
                />
              </div>
            </div>

            {nextStepMeta ? (
              <button
                type="button"
                onClick={() => scrollToStep(nextStepMeta.step)}
                className={FORM_DARK_BTN_CLS}
              >
                <span>পরবর্তী: {nextStepMeta.short} →</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleGenerate}
                className={FORM_PRIMARY_BTN_CLS}
              >
                <span>পেজ তৈরি করুন →</span>
              </button>
            )}
          </div>
        </footer>
      )}

      {/* LIVE PREVIEW MODAL (Triggered by Header "প্রিভিউ" Button) */}
      {isPreviewModalOpen && (
        <div
          onClick={() => setIsPreviewModalOpen(false)}
          className="fixed inset-0 z-[70] bg-black/65 backdrop-blur-xs flex items-center justify-center p-2 sm:p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl h-[92vh] bg-white border border-[#0F172A] rounded-[2px] flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="px-3.5 py-2.5 bg-[#F8FAFC] border-b border-[#0F172A] flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-xs font-extrabold text-[#0F172A] inline-flex items-center gap-1.5 whitespace-nowrap">
                  <Eye className="w-3.5 h-3.5 text-[#1D56DB]" />
                  <span>লাইভ প্রিভিউ</span>
                </span>
                <select
                  aria-label="Switch Template"
                  value={selectedTemplateId}
                  onChange={(e) => setSelectedTemplateId(e.target.value as LandingTemplateId)}
                  className="h-8 text-xs font-bold text-[#0F172A] bg-white border border-[#0F172A] rounded-[2px] px-2 outline-none cursor-pointer truncate max-w-[180px]"
                >
                  {LANDING_TEMPLATES.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <div className="flex items-center border border-[#0F172A] bg-white rounded-[2px] p-0.5">
                  <button
                    type="button"
                    onClick={() => setStudioPreviewDevice('desktop')}
                    className={`p-1.5 rounded-[1px] cursor-pointer ${
                      studioPreviewDevice === 'desktop'
                        ? 'bg-[#1D56DB] text-white'
                        : 'text-[#64748B] hover:text-[#0F172A]'
                    }`}
                    title="Desktop"
                  >
                    <Monitor className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setStudioPreviewDevice('mobile')}
                    className={`p-1.5 rounded-[1px] cursor-pointer ${
                      studioPreviewDevice === 'mobile'
                        ? 'bg-[#1D56DB] text-white'
                        : 'text-[#64748B] hover:text-[#0F172A]'
                    }`}
                    title="Mobile"
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setIsPreviewModalOpen(false)}
                  className="w-8 h-8 border border-[#0F172A] bg-white hover:bg-[#0F172A] hover:text-white flex items-center justify-center rounded-[2px] cursor-pointer transition-colors"
                  aria-label="প্রিভিউ বন্ধ করুন"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              ref={previewViewportRef}
              className={`flex-1 overflow-y-auto overflow-x-hidden ${
                studioPreviewDevice === 'mobile' ? 'bg-[#E2E8F0] py-6 px-3' : 'bg-white'
              }`}
            >
              <div
                className={
                  studioPreviewDevice === 'mobile'
                    ? 'max-w-[390px] mx-auto bg-white rounded-[32px] border-4 border-[#0F172A] overflow-hidden shadow-xl'
                    : 'w-full'
                }
                style={
                  studioPreviewDevice === 'desktop' && previewViewportWidth > 0 && previewViewportWidth < 980
                    ? {
                        width: '980px',
                        zoom: previewViewportWidth / 980,
                      }
                    : undefined
                }
              >
                <GeneratedEcommerceLandingPage
                  data={currentLandingData}
                  onPlaceOrder={handleAddNewOrder}
                  isMobilePreview={studioPreviewDevice === 'mobile'}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Template Full Zoom Modal */}
      {previewModalTemplate && (
        <div
          onClick={() => setPreviewModalTemplate(null)}
          className="fixed inset-0 z-[75] bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-[#0F172A] text-[#0F172A] rounded-[2px] max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="px-4 py-3 bg-white border-b border-[#0F172A] flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-extrabold text-sm text-[#0F172A] truncate">
                  {getTemplateMeta(previewModalTemplate).name}
                </h3>
                <p className="text-xs text-[#64748B] truncate">
                  {getTemplateMeta(previewModalTemplate).englishName}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTemplateId(previewModalTemplate);
                    setPreviewModalTemplate(null);
                    scrollToStep(2);
                  }}
                  className="bg-[#1D56DB] hover:bg-[#0F172A] text-white text-xs font-bold px-3.5 py-2 rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
                >
                  এই ডিজাইন নিন →
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewModalTemplate(null)}
                  className="p-1.5 border border-[#CBD5E1] hover:border-[#0F172A] rounded-[2px] text-[#475569] hover:text-[#0F172A] cursor-pointer"
                  aria-label="Close preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto bg-[#F8FAFC] p-4">
              <img
                src={getTemplateMeta(previewModalTemplate).previewImage}
                alt={getTemplateMeta(previewModalTemplate).name}
                referrerPolicy="no-referrer"
                className="w-full h-auto border border-[#0F172A]"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
