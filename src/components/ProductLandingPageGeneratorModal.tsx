import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Upload,
  Trash2,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Smartphone,
  Monitor,
  Download,
  Copy,
  Check,
  Settings,
  Image as ImageIcon,
  RotateCcw,
  Wand2,
  Loader2,
  Eye,
  AlertCircle,
  Plus,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  GeneratedEcommerceLandingPage,
  LandingPageData,
} from './GeneratedEcommerceLandingPage';
import { LandingPageAdminPanel, OrderRecord } from './LandingPageAdminPanel';
import { downloadSingleHtmlFile } from '../utils/exportLandingPageHtml';
import {
  LANDING_TEMPLATES,
  LandingTemplateId,
  getTemplateMeta,
} from '../data/landingTemplates';

interface ProductLandingPageGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: LandingPageData;
  isEditingExisting?: boolean;
  preselectedTemplateId?: LandingTemplateId | null;
  onGenerated?: (data: LandingPageData) => void;
  onNavigateToAdmin?: () => void;
  onNavigateToLivePage?: () => void;
}

const STEPS = [
  { id: 1, shortNum: '01', title: 'ডিজাইন' },
  { id: 2, shortNum: '02', title: 'পণ্য ও AI' },
  { id: 3, shortNum: '03', title: 'দাম ও ছবি' },
  { id: 4, shortNum: '04', title: 'সুবিধা ও লাইভ' },
] as const;

export const ProductLandingPageGeneratorModal: React.FC<ProductLandingPageGeneratorModalProps> = ({
  isOpen,
  onClose,
  initialData,
  isEditingExisting = false,
  preselectedTemplateId = null,
  onGenerated,
  onNavigateToAdmin,
  onNavigateToLivePage,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [selectedTemplateId, setSelectedTemplateId] = useState<LandingTemplateId | null>(null);
  const [previewModalTemplate, setPreviewModalTemplate] = useState<LandingTemplateId | null>(null);

  const [showAdvancedStep2, setShowAdvancedStep2] = useState(false);
  const [showAdvancedStep3, setShowAdvancedStep3] = useState(false);
  const [showAdvancedStep4, setShowAdvancedStep4] = useState(false);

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
    bkash: false,
    nagad: false,
    cod: true,
  });

  const [showReviewsSection, setShowReviewsSection] = useState(false);
  const [showPackagesSection, setShowPackagesSection] = useState(false);
  const [showCheckoutSection, setShowCheckoutSection] = useState(true);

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
  const [copiedLink, setCopiedLink] = useState(false);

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

  const scrollTop = () => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetAllFieldsToBlank = (keepTemplate: LandingTemplateId | null = null) => {
    setCurrentStep(1);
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
    setPaymentMethods({ bkash: false, nagad: false, cod: true });
    setShowReviewsSection(false);
    setShowPackagesSection(false);
    setShowCheckoutSection(true);
    setProductImages([]);
    setAiPromptNote('');
    setAiError('');
    setAiSuccessMsg('');
    setPexelsError('');
    setPexelsQueryUsed('');
    setPexelsResults([]);
    setValidationError('');
    setShowAdvancedStep2(false);
    setShowAdvancedStep3(false);
    setShowAdvancedStep4(false);
    setMobileShowPreview(false);
  };

  useEffect(() => {
    if (!isOpen) return;

    if (isEditingExisting && initialData && initialData.productTitle) {
      setCurrentStep(2);
      setSelectedTemplateId(initialData.templateId || 'royal-maroon');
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
      setPaymentMethods(initialData.paymentMethods || { bkash: false, nagad: false, cod: true });
      setShowReviewsSection(initialData.sections?.showReviews ?? false);
      setShowPackagesSection(initialData.sections?.showPackages ?? false);
      setShowCheckoutSection(initialData.sections?.showCheckout ?? true);
      setProductImages(initialData.productImages || []);
      setViewMode('generator');
      setIsGenerating(false);
      setValidationError('');
      setMobileShowPreview(false);
    } else {
      resetAllFieldsToBlank(preselectedTemplateId || null);
      if (preselectedTemplateId) {
        setCurrentStep(2);
      }
      setViewMode('generator');
      setIsGenerating(false);
    }
  }, [isOpen, isEditingExisting, initialData, preselectedTemplateId]);

  if (!isOpen) return null;

  const handleAiAssistCopy = async () => {
    if (!productTitle.trim() && !aiPromptNote.trim()) {
      setAiError('AI সহায়তার জন্য পণ্যের নাম বা ধারণা লিখুন।');
      return;
    }

    setAiError('');
    setAiSuccessMsg('');
    setIsAiHelping(true);

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 30000);

    try {
      const selectedMeta = selectedTemplateId ? getTemplateMeta(selectedTemplateId) : null;
      const res = await fetch('/api/ai-landing-helper', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          productTitle: productTitle.trim(),
          productCategory: productCategory.trim(),
          brandName: brandName.trim(),
          promptNote: aiPromptNote.trim(),
          templateName: selectedMeta ? `${selectedMeta.name} (${selectedMeta.englishName})` : '',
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

      let addedPhotos = 0;
      if (productImages.length === 0) {
        addedPhotos = await fetchPexelsProductPhotos({
          titleOverride: aiData.productTitle || productTitle,
          categoryOverride: aiData.productCategory || productCategory,
          autoAttachCount: 2,
          silentIfMissingKey: true,
        });
      }

      setAiSuccessMsg(
        addedPhotos > 0
          ? `সম্পন্ন! ${introWords} শব্দের বিবরণ ও ${addedPhotos}টি HD প্রোডাক্ট ছবি যুক্ত হয়েছে।`
          : `সম্পন্ন! ${introWords} শব্দের বিবরণ ও পয়েন্টগুলো বসে গেছে।`
      );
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

  const fetchPexelsProductPhotos = async (options?: {
    titleOverride?: string;
    categoryOverride?: string;
    autoAttachCount?: number;
    silentIfMissingKey?: boolean;
  }): Promise<number> => {
    const titleVal = (options?.titleOverride ?? productTitle).trim();
    const catVal = (options?.categoryOverride ?? productCategory).trim();
    const noteVal = aiPromptNote.trim();

    if (!titleVal && !catVal && !noteVal) {
      if (!options?.silentIfMissingKey) {
        setPexelsError('AI দিয়ে ছবি আনতে আগে ২য় ধাপে পণ্যের নাম লিখুন।');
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
    const cleanTitle = productTitle.trim() || 'আপনার পণ্য';
    const cleanUnit = unitLabel.trim() || 'পিস';
    const parsedReg = parseInt(regularPrice, 10) || parseInt(offerPrice, 10) || 1200;
    const parsedOffer = applyOffer
      ? parseInt(offerPrice, 10) || Math.round(parsedReg * 0.8)
      : parsedReg;

    const activePayments =
      paymentMethods.cod || paymentMethods.bkash || paymentMethods.nagad
        ? paymentMethods
        : { cod: true, bkash: false, nagad: false };

    return {
      templateId: selectedTemplateId || 'royal-maroon',
      productTitle: cleanTitle,
      productCategory: productCategory.trim() || 'অনলাইন স্টোর',
      brandName: brandName.trim() || 'OFFICIAL BD STORE',
      heroBadgeTag: heroBadgeTag.trim() || productCategory.trim() || '১০০% অরিজিনাল পণ্য',
      unitLabel: cleanUnit,
      regularPrice: parsedReg,
      offerPrice: parsedOffer,
      applyOffer,
      packageSummaryText:
        packageSummaryText.trim() || `১ ${cleanUnit} ${cleanTitle} — মাত্র ৳${parsedOffer} টাকা`,
      ctaButtonText: ctaButtonText.trim() || 'অর্ডার করতে ক্লিক করুন',
      benefitsHeading: benefitsHeading.trim() || `${cleanTitle} কেন নেবেন?`,
      benefitsIntroText:
        benefitsIntroText.trim() ||
        `${cleanTitle} — সেরা মান ও দ্রুত ডেলিভারির বিশ্বস্ত সমাধান।`,
      keyBenefits: rowsToMultiline(benefitRows),
      whyChooseHeading: whyChooseHeading.trim() || 'আমাদের কাছ থেকে কেন কিনবেন?',
      whyChoosePoints: rowsToMultiline(whyRows),
      checkoutHeading: checkoutHeading.trim() || 'অর্ডার করতে সঠিক তথ্য দিয়ে নিচের ফর্মটি পূরণ করুন',
      insideDhakaCharge: insideDhakaCharge !== '' ? parseInt(insideDhakaCharge, 10) || 0 : 60,
      outsideDhakaCharge: outsideDhakaCharge !== '' ? parseInt(outsideDhakaCharge, 10) || 0 : 120,
      countdownDays: countdownDays !== '' ? parseInt(countdownDays, 10) || 0 : 0,
      countdownHours: countdownHours !== '' ? parseInt(countdownHours, 10) || 0 : 11,
      whatsappNumber: whatsappNumber.trim() || '01869721691',
      customSlug:
        customSlug.trim() ||
        cleanTitle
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
      productImages:
        productImages.length > 0
          ? productImages
          : ['/src/assets/images/organic_honey_jar_1795856278769.jpg'],
    };
  };

  const goToStep = (targetStep: number) => {
    setValidationError('');
    if (targetStep > 1 && !selectedTemplateId) {
      setValidationError('আগে পছন্দের ১টি ডিজাইন সিলেক্ট করুন।');
      setCurrentStep(1);
      scrollTop();
      return;
    }
    setCurrentStep(targetStep);
    setMobileShowPreview(false);
    scrollTop();
  };

  const handleNextStep = () => {
    setValidationError('');
    if (currentStep === 1 && !selectedTemplateId) {
      setValidationError('আগে যেকোনো ১টি ডিজাইন সিলেক্ট করুন।');
      scrollTop();
      return;
    }
    if (currentStep === 2 && !productTitle.trim()) {
      setValidationError('পণ্যের নাম লিখুন অথবা AI দিয়ে তৈরি করে নিন।');
      scrollTop();
      return;
    }
    if (currentStep < 4) {
      setCurrentStep((s) => s + 1);
      scrollTop();
    } else {
      handleGenerate();
    }
  };

  const handlePrevStep = () => {
    setValidationError('');
    if (currentStep > 1) {
      setCurrentStep((s) => s - 1);
      scrollTop();
    } else {
      onClose();
    }
  };

  const handleGenerate = () => {
    if (!selectedTemplateId) {
      setValidationError('প্রথমে ১টি ডিজাইন সিলেক্ট করুন।');
      setCurrentStep(1);
      scrollTop();
      return;
    }

    if (!productTitle.trim()) {
      setValidationError('দয়া করে পণ্যের নাম লিখুন অথবা AI সহায়তা নিন।');
      setCurrentStep(2);
      scrollTop();
      return;
    }

    setValidationError('');
    setIsGenerating(true);
    setProgress(25);
    const chosenTpl = getTemplateMeta(selectedTemplateId);
    setGenerationStep(`"${chosenTpl.name}" প্রস্তুত হচ্ছে...`);

    const finalLandingData = buildLandingData();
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
      <div className="fixed inset-0 z-50 w-screen h-screen overflow-y-auto bg-[#F8FAFC]">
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
      <div className="fixed inset-0 z-50 w-screen h-screen overflow-y-auto bg-[#F8FAFC] flex flex-col">
        <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-md text-[#0F172A] px-3 sm:px-4 py-1.5 flex items-center justify-between gap-2 border-b border-[#E2E8F0] shadow-sm shrink-0">
          <button
            onClick={() => setViewMode('generator')}
            className="inline-flex items-center gap-1 text-[11px] font-bold bg-white hover:bg-slate-100 text-[#0F172A] px-2.5 py-1 rounded border border-[#CBD5E1] transition cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3 h-3" />
            <span>এডিট</span>
          </button>

          <div className="flex items-center gap-1.5 shrink-0 overflow-x-auto">
            <button
              onClick={() => setViewMode('admin')}
              className="inline-flex items-center gap-1 text-[11px] font-bold bg-white hover:bg-slate-100 text-[#0F172A] px-2.5 py-1 rounded border border-[#CBD5E1] transition cursor-pointer whitespace-nowrap"
            >
              <Settings className="w-3 h-3" />
              <span>অ্যাডমিন</span>
            </button>

            <button
              onClick={copyShareableLink}
              className="inline-flex items-center gap-1 text-[11px] font-bold bg-white hover:bg-slate-100 text-[#0F172A] px-2.5 py-1 rounded border border-[#CBD5E1] transition cursor-pointer whitespace-nowrap"
            >
              {copiedLink ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
              <span>{copiedLink ? 'কপি' : 'লিংক'}</span>
            </button>

            <button
              onClick={() => downloadSingleHtmlFile(currentLandingData)}
              className="inline-flex items-center gap-1 text-[11px] font-bold bg-white hover:bg-slate-100 text-[#0F172A] px-2.5 py-1 rounded border border-[#CBD5E1] transition cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3 h-3" />
              <span>ডাউনলোড</span>
            </button>

            <button
              onClick={onClose}
              className="p-1 text-slate-500 hover:text-[#0F172A] hover:bg-slate-100 rounded transition cursor-pointer border border-[#CBD5E1]"
              aria-label="Close"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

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
      </div>
    );
  }

  const selectedMeta = selectedTemplateId ? getTemplateMeta(selectedTemplateId) : null;

  return (
    <div
      ref={scrollContainerRef}
      className="fixed inset-0 z-50 w-screen h-screen overflow-y-auto bg-[#F8FAFC] text-[#0F172A] flex flex-col antialiased"
    >
      {/* Compact Single-Row Pro Agency Studio Bar */}
      <header className="sticky top-0 z-30 w-full bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 h-14">
          {/* Left: Brand & Exit */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-[5px] border border-[#003366]/30 bg-white hover:bg-[#003366] text-[#003366] hover:text-white transition-colors cursor-pointer"
              title="হোমে ফিরুন"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex items-center gap-2 text-base font-bold text-[#003366] tracking-tight whitespace-nowrap cursor-pointer"
            >
              <img
                src="/assets/aistudio/835102706_122121082125426474_1345048415319262704_n_be501be3.jpg"
                alt="Code Karigor Logo"
                className="w-6 h-6 rounded-full object-cover shrink-0"
              />
              <span>Studio Builder</span>
            </button>
          </div>

          {/* Center: Clean Segmented Step Tabs (Desktop/Laptop) */}
          {!isGenerating && (
            <nav className="hidden md:flex items-center gap-1.5 p-1 bg-[#EDF2F7] rounded-[6px] border border-[#CBD5E1]">
              {STEPS.map((step) => {
                const isActive = currentStep === step.id;
                const isCompleted = currentStep > step.id;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => goToStep(step.id)}
                    className={`px-3 py-1.5 rounded-[5px] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#003366] text-white shadow-xs'
                        : isCompleted
                          ? 'text-[#003366] hover:bg-white/60 font-semibold'
                          : 'text-[#4A5568] hover:text-[#003366]'
                    }`}
                  >
                    <span className="font-mono text-[11px] tabular-nums">{step.shortNum}.</span>
                    <span>{step.title}</span>
                  </button>
                );
              })}
            </nav>
          )}

          {/* Right: Reset, Mobile Preview Toggle & Publish */}
          <div className="flex items-center gap-2 shrink-0">
            {currentStep > 1 && (
              <button
                type="button"
                onClick={() => setMobileShowPreview((v) => !v)}
                className="lg:hidden inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] cursor-pointer whitespace-nowrap"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{mobileShowPreview ? 'এডিটর' : 'প্রিভিউ'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => resetAllFieldsToBlank(null)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#64748B] hover:text-[#0F172A] px-2.5 py-1.5 rounded-lg hover:bg-[#F1F5F9] transition-colors cursor-pointer whitespace-nowrap"
              title="রিসেট"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">রিসেট</span>
            </button>

            <button
              type="button"
              onClick={handleGenerate}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#FD7F30] hover:bg-[#003366] text-white text-xs sm:text-sm font-semibold rounded-[5px] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>Publish</span>
            </button>
          </div>
        </div>

        {/* Compact Mobile Step Switcher */}
        {!isGenerating && (
          <div className="md:hidden border-t border-[#E2E8F0] bg-[#F7FAFC] px-3 py-2 grid grid-cols-4 gap-1.5">
            {STEPS.map((step) => {
              const isActive = currentStep === step.id;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => goToStep(step.id)}
                  className={`py-1.5 px-2 rounded-[5px] text-[11px] font-bold truncate transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#003366] text-white'
                      : 'bg-white text-[#2D3748] border border-[#E2E8F0]'
                  }`}
                >
                  {step.shortNum}. {step.title}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Main Studio Workspace */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {validationError && (
          <div className="mb-5 bg-rose-50 border border-rose-200 text-rose-800 px-4 py-3 rounded-xl text-sm font-semibold flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
            <span>{validationError}</span>
          </div>
        )}

        {isGenerating ? (
          <div className="max-w-md mx-auto my-16 bg-white border-2 border-[#003366]/30 rounded-[8px] p-8 sm:p-10 text-center space-y-5 shadow-lg">
            <div className="w-12 h-12 mx-auto rounded-full border-4 border-[#FD7F30] border-t-transparent animate-spin" />
            <div className="space-y-1.5">
              <h2 className="text-lg font-bold text-[#003366]">{generationStep}</h2>
              <p className="text-xs text-[#4A5568]">
                Live storefront তৈরি হচ্ছে...
              </p>
            </div>
            <div className="w-full bg-[#EDF2F7] rounded-full h-2 overflow-hidden">
              <div
                className="bg-[#FD7F30] h-full rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        ) : (
          <>
            {/* ==================== STEP 1: FULL-WIDTH TEMPLATE GALLERY ==================== */}
            {currentStep === 1 && (
              <section className="space-y-6">
                {/* landingpagebd.com style Deep Navy Banner */}
                <div className="relative bg-[#003366] text-white p-6 sm:p-8 rounded-[8px] overflow-hidden shadow-xl">
                  <div
                    className="absolute inset-0 pointer-events-none opacity-15"
                    style={{ backgroundImage: 'linear-gradient(93deg, #FFB53F 0%, #2957F2 100%)' }}
                    aria-hidden="true"
                  />
                  <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-[#FFB53F] uppercase tracking-wider">
                        Step 01 · Choose Storefront Design
                      </p>
                      <h1 className="font-bn-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                        পছন্দের ডিজাইন সিলেক্ট করুন
                      </h1>
                      <p className="text-[#ECECEC] text-xs sm:text-sm">
                        ৬টি প্রিমিয়াম বাংলাদেশী ই-কমার্স লেআউট থেকে আপনার পণ্যের উপযোগী ডিজাইন বেছে নিন
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {selectedMeta && (
                        <span className="text-xs font-semibold text-[#FFB53F] bg-black/30 px-3 py-1.5 rounded-[4px] border border-[#FFB53F]/30">
                          নির্বাচিত: {selectedMeta.name}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={handleNextStep}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FD7F30] hover:bg-[#FFB53F] hover:text-black text-white text-xs sm:text-sm font-semibold rounded-[5px] transition-colors cursor-pointer whitespace-nowrap shadow-md"
                      >
                        <span>পরবর্তী ধাপ</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {LANDING_TEMPLATES.map((tpl, idx) => {
                    const isSelected = selectedTemplateId === tpl.id;
                    return (
                      <article
                        key={tpl.id}
                        onClick={() => {
                          setSelectedTemplateId(tpl.id);
                          setValidationError('');
                        }}
                        className={`group bg-[#F9F9FB] rounded-[10px] border-2 overflow-hidden transition-all cursor-pointer flex flex-col hover:-translate-y-0.5 ${
                          isSelected
                            ? 'border-[#FD7F30] ring-2 ring-[#FD7F30]/30 shadow-lg'
                            : 'border-[#003366]/40 hover:border-[#FD7F30]'
                        }`}
                      >
                        <div className="relative h-48 sm:h-52 bg-white overflow-hidden border-b border-[#E2E8F0]">
                          <img
                            src={tpl.previewImage}
                            alt={tpl.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-top group-hover:object-bottom transition-all duration-[2200ms] ease-in-out"
                          />
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setPreviewModalTemplate(tpl.id);
                            }}
                            className="absolute top-3 right-3 bg-white/95 hover:bg-white text-[#003366] text-xs font-bold px-2.5 py-1 rounded-[4px] border border-[#CBD5E1] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap shadow-xs"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>বড় করে দেখুন</span>
                          </button>
                        </div>

                        <div className="p-4 flex-1 flex flex-col justify-between gap-3 bg-[#F9F9FB]">
                          <div className="space-y-0.5">
                            <div className="flex items-center justify-between text-xs text-[#4A5568]">
                              <span className="tabular-nums font-mono">0{idx + 1} · {tpl.englishName}</span>
                              <span
                                className="w-3 h-3 rounded-sm border border-black/15 shrink-0"
                                style={{ backgroundColor: tpl.primaryColor }}
                              />
                            </div>
                            <h3 className="text-base font-bold text-[#003366] group-hover:text-[#FD7F30] transition-colors">
                              {tpl.name}
                            </h3>
                          </div>

                          <div className="pt-2 border-t border-dashed border-[#CBD5E1]">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedTemplateId(tpl.id);
                                setValidationError('');
                                setCurrentStep(2);
                                scrollTop();
                              }}
                              className={`w-full py-2 px-3 rounded-[5px] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                                isSelected
                                  ? 'bg-[#FD7F30] text-white shadow-xs'
                                  : 'border-2 border-[#FD7F30] bg-transparent hover:bg-[#FD9F5C] hover:text-white text-[#333333]'
                              }`}
                            >
                              {isSelected ? '✓ নির্বাচিত · এগিয়ে যান' : 'এই ডিজাইন নিন'}
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            )}

            {/* ==================== STEPS 2-4: LAPTOP SPLIT-SCREEN STUDIO + LIVE PREVIEW ==================== */}
            {currentStep > 1 && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* LEFT COLUMN: CLEAN FORM EDITOR */}
                <div
                  className={`lg:col-span-5 space-y-5 ${
                    mobileShowPreview ? 'hidden lg:block' : 'block'
                  }`}
                >
                  {/* STEP 2: PRODUCT INFO & AI */}
                  {currentStep === 2 && (
                    <div className="space-y-5">
                      {/* landingpagebd.com style Deep Navy Banner */}
                      <div className="relative bg-[#003366] text-white p-6 sm:p-7 rounded-[8px] overflow-hidden shadow-xl space-y-2">
                        <div
                          className="absolute inset-0 pointer-events-none opacity-15"
                          style={{ backgroundImage: 'linear-gradient(93deg, #FFB53F 0%, #2957F2 100%)' }}
                          aria-hidden="true"
                        />
                        <div className="relative z-10">
                          <p className="text-xs font-semibold text-[#FFB53F] uppercase tracking-wider">
                            Step 02 · Product Details &amp; AI
                          </p>
                          <h1 className="font-bn-display text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
                            আপনার পণ্য সম্পর্কে লিখুন
                          </h1>
                          <p className="text-[#ECECEC] text-xs sm:text-sm font-normal mt-1">
                            পণ্যের নাম ও বিবরণ দিন — বাকি কাজ AI স্বয়ংক্রিয়ভাবে সাজিয়ে দেবে!
                          </p>
                        </div>
                      </div>

                      {/* AI Copywriter Box in landingpagebd.com style */}
                      <div className="bg-[#F9F9FB] border-2 border-dashed border-[#FD7F30] rounded-[8px] p-5 space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <h2 className="text-sm font-bold text-[#003366] flex items-center gap-1.5">
                            <Sparkles className="w-4 h-4 text-[#FD7F30]" />
                            <span>AI Copywriter (স্মার্ট বিবরণ)</span>
                          </h2>
                          <span className="text-xs font-bold text-[#FD7F30] bg-white border border-[#FD7F30]/30 px-2 py-0.5 rounded-[4px] tabular-nums">
                            ন্যূনতম ৬০+ শব্দ
                          </span>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-2.5">
                          <input
                            type="text"
                            value={aiPromptNote}
                            onChange={(e) => setAiPromptNote(e.target.value)}
                            placeholder="পণ্যের নাম লিখুন (যেমন: খাঁটি সরিষার তেল)"
                            className="flex-1 h-[44px] px-3.5 rounded-[5px] bg-white border border-[#003366] text-black text-sm placeholder:text-[#718096] focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                          />
                          <button
                            type="button"
                            disabled={isAiHelping}
                            onClick={handleAiAssistCopy}
                            className="h-[44px] px-5 bg-[#FD7F30] hover:bg-[#003366] disabled:opacity-60 text-white font-semibold text-sm rounded-[5px] transition-colors cursor-pointer inline-flex items-center justify-center gap-2 shrink-0 whitespace-nowrap shadow-sm"
                          >
                            {isAiHelping ? (
                              <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span>লিখছে...</span>
                              </>
                            ) : (
                              <>
                                <Sparkles className="w-4 h-4" />
                                <span>AI লিখুন</span>
                              </>
                            )}
                          </button>
                        </div>

                        {aiError && (
                          <p className="text-xs font-semibold text-rose-600">{aiError}</p>
                        )}
                        {aiSuccessMsg && (
                          <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                            <span>{aiSuccessMsg}</span>
                          </p>
                        )}
                      </div>

                      {/* Product Core Fields in landingpagebd.com form style */}
                      <div className="bg-white border border-[#003366]/30 shadow-md rounded-[8px] p-6 space-y-4">
                        <div className="space-y-1.5">
                          <label htmlFor="f-title" className="block text-xs font-bold text-[#003366]">
                            Product Title · পণ্যের নাম *
                          </label>
                          <input
                            id="f-title"
                            type="text"
                            value={productTitle}
                            onChange={(e) => {
                              setProductTitle(e.target.value);
                              setValidationError('');
                            }}
                            placeholder="যেমন: প্রিমিয়াম অর্গানিক মধু"
                            className="w-full h-[44px] px-3.5 bg-white border border-[#003366] rounded-[5px] text-sm font-semibold text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          <div className="space-y-1.5">
                            <label htmlFor="f-brand" className="block text-xs font-bold text-[#003366]">
                              Brand / Shop Name
                            </label>
                            <input
                              id="f-brand"
                              type="text"
                              value={brandName}
                              onChange={(e) => setBrandName(e.target.value)}
                              placeholder="যেমন: সুন্দরবন হানি"
                              className="w-full h-[44px] px-3.5 bg-white border border-[#003366] rounded-[5px] text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label htmlFor="f-category" className="block text-xs font-bold text-[#003366]">
                              Category · ক্যাটাগরি
                            </label>
                            <input
                              id="f-category"
                              type="text"
                              value={productCategory}
                              onChange={(e) => setProductCategory(e.target.value)}
                              placeholder="যেমন: অর্গানিক ফুড"
                              className="w-full h-[44px] px-3.5 bg-white border border-[#003366] rounded-[5px] text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <label htmlFor="f-step2-intro" className="block text-xs font-bold text-[#003366]">
                              Product Description · বিস্তারিত বিবরণ
                            </label>
                            <span className="text-[11px] font-semibold text-[#718096] tabular-nums">
                              {benefitsIntroText.trim() ? benefitsIntroText.trim().split(/\s+/).length : 0} শব্দ
                            </span>
                          </div>
                          <textarea
                            id="f-step2-intro"
                            rows={4}
                            value={benefitsIntroText}
                            onChange={(e) => setBenefitsIntroText(e.target.value)}
                            placeholder="AI লিখুন বাটনে ক্লিক করলে এখানে কমপক্ষে ৬০+ শব্দের আকর্ষণীয় বিবরণ তৈরি হয়ে বসবে..."
                            className="w-full p-3.5 bg-white border border-[#003366] rounded-[5px] text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40 leading-relaxed"
                          />
                        </div>

                        <div className="pt-2 border-t border-[#EDF2F7]">
                          <button
                            type="button"
                            onClick={() => setShowAdvancedStep2((v) => !v)}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#003366] hover:text-[#FD7F30] cursor-pointer"
                          >
                            {showAdvancedStep2 ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                            <span>অতিরিক্ত অপশন (স্লোগান, একক, লিংক)</span>
                          </button>

                          {showAdvancedStep2 && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 pt-3 border-t border-[#EDF2F7]">
                              <div className="space-y-1">
                                <label htmlFor="f-tag" className="block text-xs font-semibold text-[#003366]">
                                  Tagline / স্লোগান
                                </label>
                                <input
                                  id="f-tag"
                                  type="text"
                                  value={heroBadgeTag}
                                  onChange={(e) => setHeroBadgeTag(e.target.value)}
                                  placeholder="১০০% খাঁটি"
                                  className="w-full h-[40px] px-3 bg-white border border-[#003366] rounded-[5px] text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                                />
                              </div>
                              <div className="space-y-1">
                                <label htmlFor="f-unit" className="block text-xs font-semibold text-[#003366]">
                                  Unit / একক
                                </label>
                                <input
                                  id="f-unit"
                                  type="text"
                                  value={unitLabel}
                                  onChange={(e) => setUnitLabel(e.target.value)}
                                  placeholder="কেজি / পিস"
                                  className="w-full h-[40px] px-3 bg-white border border-[#003366] rounded-[5px] text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                                />
                              </div>
                              <div className="sm:col-span-2 space-y-1">
                                <label htmlFor="f-slug" className="block text-xs font-semibold text-[#003366]">
                                  Custom URL Slug
                                </label>
                                <input
                                  id="f-slug"
                                  type="text"
                                  value={customSlug}
                                  onChange={(e) => setCustomSlug(e.target.value)}
                                  placeholder="premium-honey"
                                  className="w-full h-[40px] px-3 bg-white border border-[#003366] rounded-[5px] text-sm font-mono text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 3: PRICING, PAYMENT & PHOTOS */}
                  {currentStep === 3 && (
                    <div className="space-y-5">
                      {/* landingpagebd.com style Deep Navy Banner */}
                      <div className="relative bg-[#003366] text-white p-6 sm:p-7 rounded-[8px] overflow-hidden shadow-xl space-y-2">
                        <div
                          className="absolute inset-0 pointer-events-none opacity-15"
                          style={{ backgroundImage: 'linear-gradient(93deg, #FFB53F 0%, #2957F2 100%)' }}
                          aria-hidden="true"
                        />
                        <div className="relative z-10">
                          <p className="text-xs font-semibold text-[#FFB53F] uppercase tracking-wider">
                            Step 03 · Price &amp; Media
                          </p>
                          <h1 className="font-bn-display text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
                            দাম, পেমেন্ট ও পণ্যের ছবি
                          </h1>
                          <p className="text-[#ECECEC] text-xs sm:text-sm font-normal mt-1">
                            পণ্যের নিয়মিত ও অফার মূল্য, ডেলিভারি চার্জ এবং আকর্ষণীয় ছবি যোগ করুন
                          </p>
                        </div>
                      </div>

                      <div className="bg-white border-2 border-[#003366]/30 rounded-[8px] p-5 sm:p-6 space-y-4 shadow-sm">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-[#003366]">মূল্য ও ডেলিভারি চার্জ</span>
                          <div className="flex items-center gap-3 text-xs">
                            {discountPercent > 0 && (
                              <span className="bg-[#FD7F30]/10 border border-[#FD7F30]/30 text-[#FD7F30] px-2 py-0.5 rounded-[4px] font-bold text-xs tabular-nums">
                                {discountPercent}% ছাড় (সাশ্রয় ৳{savingsAmount})
                              </span>
                            )}
                            <label className="inline-flex items-center gap-1.5 font-bold text-[#003366] cursor-pointer">
                              <input
                                type="checkbox"
                                checked={applyOffer}
                                onChange={(e) => setApplyOffer(e.target.checked)}
                                className="w-4 h-4 accent-[#FD7F30] rounded cursor-pointer"
                              />
                              <span>অফার দাম প্রযোজ্য</span>
                            </label>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3.5">
                          <div className="space-y-1">
                            <label htmlFor="f-reg-price" className="block text-xs font-bold text-[#003366]">
                              Regular Price / নিয়মিত দাম (৳)
                            </label>
                            <input
                              id="f-reg-price"
                              type="number"
                              value={regularPrice}
                              onChange={(e) => setRegularPrice(e.target.value)}
                              placeholder="1200"
                              className="w-full h-[44px] px-3.5 bg-white border border-[#003366] rounded-[5px] text-sm font-bold tabular-nums text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                            />
                          </div>

                          <div className="space-y-1">
                            <label htmlFor="f-offer-price" className="block text-xs font-bold text-[#FD7F30]">
                              Offer Price / অফার দাম (৳)
                            </label>
                            <input
                              id="f-offer-price"
                              type="number"
                              value={offerPrice}
                              onChange={(e) => setOfferPrice(e.target.value)}
                              disabled={!applyOffer}
                              placeholder="890"
                              className="w-full h-[44px] px-3.5 bg-white border-2 border-[#FD7F30] rounded-[5px] text-sm font-bold tabular-nums text-black disabled:opacity-45 disabled:border-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                            />
                          </div>

                          <div className="space-y-1">
                            <label htmlFor="f-dhaka" className="block text-xs font-bold text-[#003366]">
                              Inside Dhaka / ঢাকার ভিতরে (৳)
                            </label>
                            <input
                              id="f-dhaka"
                              type="number"
                              value={insideDhakaCharge}
                              onChange={(e) => setInsideDhakaCharge(e.target.value)}
                              placeholder="60"
                              className="w-full h-[44px] px-3.5 bg-white border border-[#003366] rounded-[5px] text-sm font-bold tabular-nums text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                            />
                          </div>

                          <div className="space-y-1">
                            <label htmlFor="f-outside" className="block text-xs font-bold text-[#003366]">
                              Outside Dhaka / ঢাকার বাইরে (৳)
                            </label>
                            <input
                              id="f-outside"
                              type="number"
                              value={outsideDhakaCharge}
                              onChange={(e) => setOutsideDhakaCharge(e.target.value)}
                              placeholder="120"
                              className="w-full h-[44px] px-3.5 bg-white border border-[#003366] rounded-[5px] text-sm font-bold tabular-nums text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                            />
                          </div>
                        </div>

                        {/* Payment Methods */}
                        <div className="pt-3 border-t border-[#E2E8F0] space-y-2">
                          <span className="block text-xs font-bold text-[#003366]">পেমেন্ট মেথড (Payment Methods)</span>
                          <div className="grid grid-cols-3 gap-2.5">
                            {[
                              { key: 'cod' as const, label: 'Cash on Delivery (ক্যাশ অন ডেলিভারি)' },
                              { key: 'bkash' as const, label: 'বিকাশ (bKash)' },
                              { key: 'nagad' as const, label: 'নগদ (Nagad)' },
                            ].map((pm) => {
                              const checked = paymentMethods[pm.key];
                              return (
                                <label
                                  key={pm.key}
                                  className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-[5px] border-2 text-xs font-bold cursor-pointer transition-colors ${
                                    checked
                                      ? 'bg-[#FD7F30]/10 border-[#FD7F30] text-[#003366]'
                                      : 'bg-[#F9F9FB] border-[#CBD5E1] text-[#4A5568] hover:border-[#003366]'
                                  }`}
                                >
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={(e) =>
                                      setPaymentMethods({ ...paymentMethods, [pm.key]: e.target.checked })
                                    }
                                    className="w-4 h-4 accent-[#FD7F30] rounded cursor-pointer"
                                  />
                                  <span>{pm.label}</span>
                                </label>
                              );
                            })}
                          </div>
                        </div>

                        <div className="pt-2 border-t border-[#E2E8F0]">
                          <button
                            type="button"
                            onClick={() => setShowAdvancedStep3((v) => !v)}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#003366] hover:text-[#FD7F30] cursor-pointer"
                          >
                            {showAdvancedStep3 ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                            <span>বাটনের লেখা ও অফার সামারি (ঐচ্ছিক কাস্টমাইজেশন)</span>
                          </button>

                          {showAdvancedStep3 && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 pt-3 border-t border-[#E2E8F0]">
                              <div className="space-y-1">
                                <label htmlFor="f-pkg-summary" className="block text-xs font-bold text-[#003366]">
                                  অফার হাইলাইট টেক্সট
                                </label>
                                <input
                                  id="f-pkg-summary"
                                  type="text"
                                  value={packageSummaryText}
                                  onChange={(e) => setPackageSummaryText(e.target.value)}
                                  placeholder="১ কেজি — ৳৮৯০"
                                  className="w-full h-[40px] px-3 bg-white border border-[#003366] rounded-[5px] text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                                />
                              </div>
                              <div className="space-y-1">
                                <label htmlFor="f-cta" className="block text-xs font-bold text-[#003366]">
                                  Order Button Text
                                </label>
                                <input
                                  id="f-cta"
                                  type="text"
                                  value={ctaButtonText}
                                  onChange={(e) => setCtaButtonText(e.target.value)}
                                  placeholder="অর্ডার করতে ক্লিক করুন"
                                  className="w-full h-[40px] px-3 bg-white border border-[#003366] rounded-[5px] text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Image Upload & Pexels HD AI Photo Card */}
                      <div className="bg-white border-2 border-[#003366]/30 rounded-[8px] p-5 sm:p-6 space-y-4 shadow-sm">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-bold text-[#003366]">
                            পণ্যের ছবি · Photos ({productImages.length}/8)
                          </span>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              disabled={isFetchingPexels}
                              onClick={() => fetchPexelsProductPhotos({ autoAttachCount: productImages.length === 0 ? 2 : 0 })}
                              className="px-3 py-2 rounded-[5px] bg-[#FD7F30] hover:bg-[#003366] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shadow-xs"
                            >
                              {isFetchingPexels ? (
                                <>
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                  <span>ছবি খোঁজা হচ্ছে...</span>
                                </>
                              ) : (
                                <>
                                  <Sparkles className="w-3.5 h-3.5" />
                                  <span>AI দিয়ে ছবি আনুন</span>
                                </>
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => fileInputRef.current?.click()}
                              className="px-3 py-2 rounded-[5px] border-2 border-[#003366] bg-white hover:bg-[#F9F9FB] text-xs font-bold text-[#003366] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap transition-colors"
                            >
                              <Upload className="w-3.5 h-3.5" />
                              <span>আপলোড করুন</span>
                            </button>
                          </div>
                        </div>

                        {pexelsError && (
                          <div className="text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-300 px-3 py-2 rounded-[5px]">
                            {pexelsError}
                          </div>
                        )}

                        {pexelsResults.length > 0 && (
                          <div className="space-y-2 pt-1">
                            <div className="flex items-center justify-between text-[11px] text-[#4A5568]">
                              <span>HD Photos · {pexelsQueryUsed || 'Product'}</span>
                              <span className="font-semibold text-[#003366]">ক্লিক করে যোগ/বাদ দিন</span>
                            </div>
                            <div className="grid grid-cols-3 gap-2.5">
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
                                    className={`relative aspect-[4/3] rounded-[6px] overflow-hidden border-2 transition-all cursor-pointer ${
                                      isPicked
                                        ? 'border-[#FD7F30] ring-2 ring-[#FD7F30]/30 shadow-xs'
                                        : 'border-[#CBD5E1] hover:border-[#003366]'
                                    }`}
                                  >
                                    <img
                                      src={photo.thumbUrl}
                                      alt={photo.alt}
                                      referrerPolicy="no-referrer"
                                      className="w-full h-full object-cover"
                                    />
                                    <span
                                      className={`absolute bottom-1 right-1 px-1.5 py-0.5 rounded-[3px] text-[10px] font-bold ${
                                        isPicked
                                          ? 'bg-[#FD7F30] text-white'
                                          : 'bg-[#003366]/85 text-white'
                                      }`}
                                    >
                                      {isPicked ? '✓ যুক্ত' : '+ নিন'}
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
                          className={`border-2 border-dashed rounded-[8px] p-5 text-center cursor-pointer transition-colors ${
                            isDraggingImage
                              ? 'border-[#FD7F30] bg-[#FD7F30]/10'
                              : 'border-[#003366]/40 bg-[#F9F9FB] hover:border-[#FD7F30]'
                          }`}
                        >
                          <ImageIcon className="w-7 h-7 text-[#003366] mx-auto mb-1.5" />
                          <p className="text-xs font-bold text-[#003366]">
                            ক্লিক বা ড্র্যাগ করে নিজের কম্পিউটার থেকে ছবি আপলোড করুন
                          </p>
                          <p className="text-[11px] text-[#4A5568] mt-0.5">
                            PNG, JPG, WebP সমর্থিত (সর্বোচ্চ ৮টি ছবি)
                          </p>
                        </div>

                        {productImages.length > 0 && (
                          <div className="grid grid-cols-4 gap-2.5 pt-1">
                            {productImages.map((img, i) => (
                              <div
                                key={i}
                                className={`relative aspect-square rounded-[6px] overflow-hidden border-2 bg-white ${
                                  i === 0 ? 'border-[#FD7F30] ring-1 ring-[#FD7F30]' : 'border-[#003366]/30'
                                }`}
                              >
                                <img
                                  src={img}
                                  alt={`Product ${i + 1}`}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover"
                                />
                                {i > 0 && (
                                  <button
                                    type="button"
                                    onClick={() => makePrimaryImage(i)}
                                    className="absolute bottom-1 left-1 bg-[#003366] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-[3px] cursor-pointer"
                                  >
                                    Main
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() => removeImage(i)}
                                  className="absolute top-1 right-1 bg-black/70 hover:bg-rose-600 text-white rounded-full p-1 cursor-pointer transition-colors"
                                >
                                  <Trash2 className="w-2.5 h-2.5" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* STEP 4: BENEFITS & LAUNCH */}
                  {currentStep === 4 && (
                    <div className="space-y-5">
                      {/* landingpagebd.com style Deep Navy Banner */}
                      <div className="relative bg-[#003366] text-white p-6 sm:p-7 rounded-[8px] overflow-hidden shadow-xl space-y-2">
                        <div
                          className="absolute inset-0 pointer-events-none opacity-15"
                          style={{ backgroundImage: 'linear-gradient(93deg, #FFB53F 0%, #2957F2 100%)' }}
                          aria-hidden="true"
                        />
                        <div className="relative z-10">
                          <p className="text-xs font-semibold text-[#FFB53F] uppercase tracking-wider">
                            Step 04 · Features &amp; Contact
                          </p>
                          <h1 className="font-bn-display text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
                            সুবিধা, হটলাইন ও অপশনাল সেকশন
                          </h1>
                          <p className="text-[#ECECEC] text-xs sm:text-sm font-normal mt-1">
                            পয়েন্টগুলো কাস্টমাইজ করুন এবং ক্লায়েন্টের চাহিদামতো সেকশনগুলো অন বা অফ রাখুন
                          </p>
                        </div>
                      </div>

                      <div className="bg-white border-2 border-[#003366]/30 rounded-[8px] p-5 sm:p-6 space-y-5 shadow-sm">
                        <div className="space-y-1.5">
                          <label htmlFor="f-ben-head" className="block text-xs font-bold text-[#003366]">
                            Section Heading · মূল শিরোনাম
                          </label>
                          <input
                            id="f-ben-head"
                            type="text"
                            value={benefitsHeading}
                            onChange={(e) => setBenefitsHeading(e.target.value)}
                            placeholder="এই পণ্যটি কেন আপনার প্রয়োজন?"
                            className="w-full h-[44px] px-3.5 bg-white border border-[#003366] rounded-[5px] text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                          />
                        </div>

                        <div className="space-y-2">
                          <label className="block text-xs font-bold text-[#003366]">
                            Key Benefits · আকর্ষণীয় সুবিধাসমূহ
                          </label>
                          {benefitRows.map((rowVal, idx) => (
                            <div key={idx} className="flex items-center gap-2">
                              <input
                                type="text"
                                value={rowVal}
                                onChange={(e) => {
                                  const updated = [...benefitRows];
                                  updated[idx] = e.target.value;
                                  setBenefitRows(updated);
                                }}
                                placeholder={`পয়েন্ট ${idx + 1} (যেমন: ১০০% খাঁটি ও স্বাস্থ্যসম্মত)`}
                                className="flex-1 h-[44px] px-3.5 bg-white border border-[#003366] rounded-[5px] text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                              />
                              {benefitRows.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => setBenefitRows(benefitRows.filter((_, i) => i !== idx))}
                                  className="p-2.5 text-[#4A5568] hover:text-rose-600 bg-[#F9F9FB] border border-[#CBD5E1] rounded-[5px] cursor-pointer transition-colors"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          ))}
                          <button
                            type="button"
                            onClick={() => setBenefitRows([...benefitRows, ''])}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FD7F30] hover:text-[#003366] pt-1 cursor-pointer transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                            <span>+ আরও পয়েন্ট যোগ করুন</span>
                          </button>
                        </div>

                        <div className="space-y-1.5 pt-3 border-t border-[#E2E8F0]">
                          <label htmlFor="f-whatsapp" className="block text-xs font-bold text-[#003366]">
                            Hotline / WhatsApp Number (সরাসরি যোগাযোগ ও অর্ডার)
                          </label>
                          <input
                            id="f-whatsapp"
                            type="text"
                            value={whatsappNumber}
                            onChange={(e) => setWhatsappNumber(e.target.value)}
                            placeholder="01800000000"
                            className="w-full h-[44px] px-3.5 bg-white border border-[#003366] rounded-[5px] text-sm font-mono text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                          />
                        </div>

                        <div className="space-y-2.5 pt-3 border-t border-[#E2E8F0]">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-[#003366]">
                              ঐচ্ছিক সেকশনসমূহ (ক্লায়েন্টের চাহিদামতো অন বা অফ করুন)
                            </span>
                            <span className="text-[11px] font-medium text-[#4A5568]">
                              লাইভ প্রিভিউতে তাৎক্ষণিক আপডেট হবে
                            </span>
                          </div>

                          <div className="space-y-2.5">
                            <label className="flex items-center justify-between gap-3 p-3.5 rounded-[6px] border border-[#003366]/30 bg-[#F9F9FB] hover:bg-white hover:border-[#FD7F30] cursor-pointer transition-all shadow-2xs">
                              <span className="text-xs sm:text-sm font-bold text-[#003366]">
                                সম্মানিত কাস্টমার রিভিউ ও অভিজ্ঞতা
                              </span>
                              <input
                                type="checkbox"
                                checked={showReviewsSection}
                                onChange={(e) => setShowReviewsSection(e.target.checked)}
                                className="w-4 h-4 accent-[#FD7F30] rounded cursor-pointer shrink-0"
                              />
                            </label>

                            <label className="flex items-center justify-between gap-3 p-3.5 rounded-[6px] border border-[#003366]/30 bg-[#F9F9FB] hover:bg-white hover:border-[#FD7F30] cursor-pointer transition-all shadow-2xs">
                              <span className="text-xs sm:text-sm font-bold text-[#003366]">
                                আপনার পছন্দের প্যাকেজটি বেছে নিন
                              </span>
                              <input
                                type="checkbox"
                                checked={showPackagesSection}
                                onChange={(e) => setShowPackagesSection(e.target.checked)}
                                className="w-4 h-4 accent-[#FD7F30] rounded cursor-pointer shrink-0"
                              />
                            </label>

                            <label className="flex items-center justify-between gap-3 p-3.5 rounded-[6px] border border-[#003366]/30 bg-[#F9F9FB] hover:bg-white hover:border-[#FD7F30] cursor-pointer transition-all shadow-2xs">
                              <span className="text-xs sm:text-sm font-bold text-[#003366]">
                                অর্ডার করতে নিচের ফর্মটি সঠিকভাবে পূরণ করুন
                              </span>
                              <input
                                type="checkbox"
                                checked={showCheckoutSection}
                                onChange={(e) => setShowCheckoutSection(e.target.checked)}
                                className="w-4 h-4 accent-[#FD7F30] rounded cursor-pointer shrink-0"
                              />
                            </label>
                          </div>
                        </div>

                        <div className="pt-2 border-t border-[#E2E8F0]">
                          <button
                            type="button"
                            onClick={() => setShowAdvancedStep4((v) => !v)}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#003366] hover:text-[#FD7F30] cursor-pointer"
                          >
                            {showAdvancedStep4 ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                            <span>বিবরণ ও অর্ডার ফর্ম টেক্সট (ঐচ্ছিক কাস্টমাইজেশন)</span>
                          </button>

                          {showAdvancedStep4 && (
                            <div className="space-y-3 mt-3 pt-3 border-t border-[#E2E8F0]">
                              <div className="space-y-1">
                                <label htmlFor="f-ben-intro" className="block text-xs font-bold text-[#003366]">
                                  Intro Text / সূচনামূলক বাক্য
                                </label>
                                <textarea
                                  id="f-ben-intro"
                                  rows={2}
                                  value={benefitsIntroText}
                                  onChange={(e) => setBenefitsIntroText(e.target.value)}
                                  placeholder="সংক্ষিপ্ত বিবরণ"
                                  className="w-full p-3 bg-white border border-[#003366] rounded-[5px] text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                                />
                              </div>
                              <div className="space-y-1">
                                <label htmlFor="f-checkout-heading" className="block text-xs font-bold text-[#003366]">
                                  Checkout Heading / চেকআউট শিরোনাম
                                </label>
                                <input
                                  id="f-checkout-heading"
                                  type="text"
                                  value={checkoutHeading}
                                  onChange={(e) => setCheckoutHeading(e.target.value)}
                                  placeholder="অর্ডার করতে নিচের ফর্মটি পূরণ করুন"
                                  className="w-full h-[40px] px-3 bg-white border border-[#003366] rounded-[5px] text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/40"
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Clean Inline Step Action Bar */}
                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#E2E8F0]">
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[5px] border-2 border-[#003366] bg-white hover:bg-[#003366] text-[#003366] hover:text-white text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap shadow-xs"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>আগের ধাপ</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="inline-flex items-center gap-2 px-6 sm:px-8 py-2.5 rounded-[5px] bg-[#FD7F30] hover:bg-[#003366] text-white text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap shadow-md"
                    >
                      {currentStep < 4 ? (
                        <>
                          <span>পরবর্তী ধাপ</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4" />
                          <span>লাইভ পেজ তৈরি করুন</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* RIGHT COLUMN: REAL-TIME LIVE PREVIEW CANVAS ON LAPTOP */}
                <div
                  className={`lg:col-span-7 lg:sticky lg:top-20 ${
                    mobileShowPreview ? 'block' : 'hidden lg:block'
                  }`}
                >
                  <div className="bg-white border-2 border-[#003366]/30 rounded-[8px] overflow-hidden shadow-md flex flex-col">
                    {/* Live Preview Studio Toolbar in landingpagebd Deep Navy */}
                    <div className="px-4 py-2.5 bg-[#003366] border-b border-[#002244] flex items-center justify-between gap-3 text-white">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-2 h-2 rounded-full bg-[#FD7F30] animate-pulse shrink-0" />
                        <span className="text-xs font-bold text-white whitespace-nowrap tracking-wide">
                          Live Store Preview
                        </span>
                        <select
                          aria-label="Switch Template"
                          value={selectedTemplateId || 'royal-maroon'}
                          onChange={(e) => setSelectedTemplateId(e.target.value as LandingTemplateId)}
                          className="text-xs font-bold text-[#003366] bg-white border border-[#CBD5E1] rounded-[4px] px-2.5 py-1 focus:outline-none cursor-pointer truncate max-w-[190px]"
                        >
                          {LANDING_TEMPLATES.map((t) => (
                            <option key={t.id} value={t.id}>
                              {t.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="flex items-center gap-1 p-0.5 bg-[#002244] border border-[#004080] rounded-[4px] shrink-0">
                        <button
                          type="button"
                          onClick={() => setStudioPreviewDevice('desktop')}
                          className={`p-1.5 rounded-[3px] transition-colors cursor-pointer ${
                            studioPreviewDevice === 'desktop'
                              ? 'bg-[#FD7F30] text-white font-bold'
                              : 'text-white/70 hover:text-white'
                          }`}
                          title="Laptop View"
                        >
                          <Monitor className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setStudioPreviewDevice('mobile')}
                          className={`p-1.5 rounded-[3px] transition-colors cursor-pointer ${
                            studioPreviewDevice === 'mobile'
                              ? 'bg-[#FD7F30] text-white font-bold'
                              : 'text-white/70 hover:text-white'
                          }`}
                          title="Mobile View"
                        >
                          <Smartphone className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Scrollable Real Storefront Frame */}
                    <div
                      className={`h-[calc(100vh-150px)] min-h-[480px] overflow-y-auto overflow-x-hidden ${
                        studioPreviewDevice === 'mobile' ? 'bg-[#E2E8F0] py-6 px-3' : 'bg-white'
                      }`}
                    >
                      <div
                        className={
                          studioPreviewDevice === 'mobile'
                            ? 'max-w-[390px] mx-auto bg-white rounded-[32px] border-4 border-[#0F172A] overflow-hidden shadow-xl'
                            : 'w-full'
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
              </div>
            )}
          </>
        )}
      </main>

      {/* Template Full Zoom Modal */}
      {previewModalTemplate && (
        <div
          onClick={() => setPreviewModalTemplate(null)}
          className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white border-2 border-[#003366] text-[#003366] rounded-[8px] max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="px-5 py-3.5 bg-[#003366] text-white flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-bold text-sm text-white truncate">
                  {getTemplateMeta(previewModalTemplate).name}
                </h3>
                <p className="text-xs text-[#FFB53F] truncate">
                  {getTemplateMeta(previewModalTemplate).englishName}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTemplateId(previewModalTemplate);
                    setPreviewModalTemplate(null);
                    setCurrentStep(2);
                  }}
                  className="bg-[#FD7F30] hover:bg-white hover:text-[#003366] text-white text-xs font-bold px-3.5 py-1.5 rounded-[5px] transition-colors cursor-pointer whitespace-nowrap shadow-xs"
                >
                  এই ডিজাইন নিন
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewModalTemplate(null)}
                  className="p-1.5 text-white/80 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto bg-[#F8FAFC] p-4">
              <img
                src={getTemplateMeta(previewModalTemplate).previewImage}
                alt={getTemplateMeta(previewModalTemplate).name}
                className="w-full h-auto rounded-lg shadow"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
