import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Monitor,
  Smartphone,
  Download,
  Eye,
  Save,
  MousePointerClick,
  LayoutTemplate,
  SlidersHorizontal,
  Upload,
  RotateCcw,
  EyeOff,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Check,
  X,
  Banknote,
  Minus,
  Plus,
  Pencil,
  Settings,
  Crop,
  Eye as EyeIcon,
  Search,
  Loader2,
} from 'lucide-react';
import {
  GeneratedEcommerceLandingPage,
  InlineElementOverride,
  LandingPageData,
} from './GeneratedEcommerceLandingPage';
import {
  EditableTemplateCanvas,
  SelectedEditableElement,
} from './EditableTemplateCanvas';
import {
  LANDING_TEMPLATES,
  LandingTemplateId,
  getTemplateMeta,
  normalizeTemplateId,
} from '../data/landingTemplates';
import { downloadSingleHtmlFile } from '../utils/exportLandingPageHtml';

interface VisualPageEditorProps {
  isOpen: boolean;
  onClose: () => void;
  initialData: LandingPageData;
  preselectedTemplateId?: LandingTemplateId | null;
  isEditingExisting?: boolean;
  onSave: (data: LandingPageData) => void;
  onOpenLivePage: (data: LandingPageData) => void;
}

type SidebarTab = 'edit' | 'templates' | 'settings';

const COLOR_SWATCHES = [
  '#ffffff',
  '#0f172a',
  '#1d56db',
  '#16a34a',
  '#1e3a8a',
  '#dc2626',
  '#eab308',
  '#ea580c',
];

function getComponentCode(el: SelectedEditableElement): string {
  if (el.isButton) return 'BTN // 01';
  if (el.isImage) return 'IMG // 01';
  if (el.tag === 'h1' || el.tag === 'h2') return 'HDG // 01';
  return 'TXT // 01';
}

const TEMPLATE_IMAGES_POOL = [
  '/assets/templates8/images/kalojira_honey_jars_1798420579624.jpg',
  '/assets/templates8/images/patali_gur_hero_1798435082261.jpg',
  '/assets/templates8/images/beetroot_jar_podium_1798435084139.jpg',
  '/assets/templates8/images/nogas_powder_jar_1798435084618.jpg',
  '/assets/templates8/images/vitality_spray_product_1798435082688.jpg',
];

function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Read failed'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image'));
      img.onload = () => {
        const maxWidth = 1000;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

const toBnNum = (val: number | string) =>
  String(val).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);

function buildTemplatePreviewData(tplId: LandingTemplateId): LandingPageData {
  const meta = getTemplateMeta(tplId);
  const tplNum = parseInt(tplId.replace('template-', ''), 10) || 1;
  const isBuiltInTemplate = tplNum >= 9;
  const sample = meta.defaultSample;

  return {
    templateId: tplId,
    productTitle: isBuiltInTemplate ? 'আপনার পণ্য' : sample?.productTitle || meta.name,
    productCategory: sample?.category || 'অনলাইন স্টোর',
    brandName: isBuiltInTemplate ? '' : 'OFFICIAL BD STORE',
    heroBadgeTag: isBuiltInTemplate ? '' : sample?.category || '১০০% অরিজিনাল পণ্য',
    unitLabel: sample?.unitLabel || 'পিস',
    regularPrice: isBuiltInTemplate ? 0 : sample?.regularPrice || 1200,
    offerPrice: isBuiltInTemplate ? 0 : sample?.offerPrice || 960,
    applyOffer: !isBuiltInTemplate,
    whatsappNumber: '01804983626',
    productImages: [],
    customPackages: [],
  };
}

function buildStarterDataForTemplate(
  templateId: LandingTemplateId,
  existing?: LandingPageData
): LandingPageData {
  const meta = getTemplateMeta(templateId);
  const sample = meta.defaultSample;
  return {
    templateId,
    productTitle: existing?.productTitle?.trim() || sample?.productTitle || 'আপনার পণ্য',
    brandName: existing?.brandName?.trim() || sample?.brandName || 'OFFICIAL BD STORE',
    productCategory: existing?.productCategory?.trim() || sample?.category || 'অনলাইন স্টোর',
    heroBadgeTag: existing?.heroBadgeTag?.trim() || sample?.badge || '',
    unitLabel: existing?.unitLabel?.trim() || sample?.unitLabel || 'পিস',
    regularPrice:
      existing?.regularPrice && existing.regularPrice > 0
        ? existing.regularPrice
        : sample?.regularPrice || 1200,
    offerPrice:
      existing?.offerPrice && existing.offerPrice > 0
        ? existing.offerPrice
        : sample?.offerPrice || 960,
    applyOffer: existing?.applyOffer ?? true,
    insideDhakaCharge: existing?.insideDhakaCharge ?? 70,
    outsideDhakaCharge: existing?.outsideDhakaCharge ?? 120,
    whatsappNumber: existing?.whatsappNumber || '01869721691',
    countdownDays: existing?.countdownDays ?? 0,
    countdownHours: existing?.countdownHours ?? 11,
    paymentMethods: existing?.paymentMethods || { bkash: true, nagad: true, cod: true },
    sections: existing?.sections || {
      showReviews: false,
      showPackages: false,
      showCheckout: true,
    },
    productImages: Array.isArray(existing?.productImages) ? existing.productImages : [],
    customReviews: Array.isArray(existing?.customReviews) ? existing.customReviews : undefined,
    customPackages: Array.isArray(existing?.customPackages) ? existing.customPackages : undefined,
    customSlug: existing?.customSlug || '',
    inlineEdits: existing?.inlineEdits || {},
  };
}

export const VisualPageEditor: React.FC<VisualPageEditorProps> = ({
  isOpen,
  onClose,
  initialData,
  preselectedTemplateId,
  isEditingExisting = false,
  onSave,
  onOpenLivePage,
}) => {
  const [draft, setDraft] = useState<LandingPageData>(() =>
    buildStarterDataForTemplate(
      normalizeTemplateId(preselectedTemplateId || initialData?.templateId),
      initialData
    )
  );
  const [hasPickedTemplate, setHasPickedTemplate] = useState<boolean>(
    Boolean(isEditingExisting || preselectedTemplateId)
  );
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [activeTab, setActiveTab] = useState<SidebarTab>('edit');
  const [selectedEl, setSelectedEl] = useState<SelectedEditableElement | null>(null);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState(false);
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [imageDims, setImageDims] = useState<{ w: number; h: number } | null>(null);
  const [imageMode, setImageMode] = useState<'ai' | 'upload'>('ai');
  const [aiImgQuery, setAiImgQuery] = useState('');
  const [aiImgResults, setAiImgResults] = useState<
    Array<{ id: number | string; url: string; thumbUrl: string; alt: string }>
  >([]);
  const [aiImgLoading, setAiImgLoading] = useState(false);
  const [aiImgError, setAiImgError] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [previewModalTemplate, setPreviewModalTemplate] = useState<LandingTemplateId | null>(null);
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const textInputRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const shouldStartWithPicker = !isEditingExisting && !preselectedTemplateId;
    setHasPickedTemplate(!shouldStartWithPicker);
    const tplId = normalizeTemplateId(
      preselectedTemplateId || initialData?.templateId || 'template-1'
    );
    const base = isEditingExisting
      ? buildStarterDataForTemplate(tplId, initialData)
      : buildStarterDataForTemplate(tplId);
    setDraft(base);
    setSelectedEl(null);
    setActiveTab('edit');
    setMobileSheetOpen(false);
    setSaveFeedback(false);
    setPreviewModalTemplate(null);
  }, [isOpen, preselectedTemplateId, initialData, isEditingExisting]);

  useEffect(() => {
    if (selectedEl && !selectedEl.isImage && window.innerWidth >= 1024) {
      window.setTimeout(() => textInputRef.current?.focus(), 60);
    }
  }, [selectedEl?.key]);

  if (!isOpen) return null;

  const activeTemplateId = normalizeTemplateId(draft.templateId);
  const activeTemplateMeta = getTemplateMeta(activeTemplateId);
  const currentOverride: InlineElementOverride = selectedEl
    ? draft.inlineEdits?.[selectedEl.key] || {}
    : {};

  const updateOverride = (key: string, patch: Partial<InlineElementOverride>) => {
    setDraft((prev) => {
      const nextEdits = { ...(prev.inlineEdits || {}) };
      nextEdits[key] = { ...(nextEdits[key] || {}), ...patch };
      return { ...prev, inlineEdits: nextEdits };
    });
  };

  const resetSelectedElement = () => {
    if (!selectedEl) return;
    setDraft((prev) => {
      const nextEdits = { ...(prev.inlineEdits || {}) };
      delete nextEdits[selectedEl.key];
      return { ...prev, inlineEdits: nextEdits };
    });
    setSelectedEl((prev) =>
      prev
        ? {
            ...prev,
            currentText: prev.origText,
            currentSrc: prev.origSrc,
            isHidden: false,
          }
        : null
    );
  };

  const handleSelectTemplate = (tplId: LandingTemplateId) => {
    const meta = getTemplateMeta(tplId);
    const sample = meta.defaultSample;
    setSelectedEl(null);
    setHasPickedTemplate(true);
    setActiveTab('edit');
    setDraft((prev) => ({
      ...prev,
      templateId: tplId,
      productTitle: isEditingExisting ? prev.productTitle : sample?.productTitle || prev.productTitle,
      brandName: isEditingExisting ? prev.brandName : sample?.brandName || prev.brandName,
      regularPrice: isEditingExisting
        ? prev.regularPrice
        : sample?.regularPrice || prev.regularPrice,
      offerPrice: isEditingExisting ? prev.offerPrice : sample?.offerPrice || prev.offerPrice,
      heroBadgeTag: isEditingExisting ? prev.heroBadgeTag : sample?.badge || '',
    }));
  };

  const handleSelectElement = (el: SelectedEditableElement | null) => {
    setSelectedEl(el);
    setImageDims(null);
    if (el) {
      setImageUrlInput(el.isImage ? el.currentSrc : '');
      setActiveTab('edit');
      setMobileSheetOpen(true);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedEl) return;
    setIsUploading(true);
    try {
      const dataUrl = await compressImageToDataUrl(file);
      updateOverride(selectedEl.key, { src: dataUrl });
      setSelectedEl((prev) => (prev ? { ...prev, currentSrc: dataUrl } : null));
      setImageUrlInput(dataUrl);
      // Also push into productImages pool so HTML export and order form can reuse it
      setDraft((prev) => {
        const imgs = Array.isArray(prev.productImages) ? prev.productImages : [];
        return {
          ...prev,
          productImages: [dataUrl, ...imgs.filter((s) => s !== dataUrl)].slice(0, 6),
        };
      });
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  const handleApplyImageUrl = (url: string) => {
    const clean = url.trim();
    if (!clean || !selectedEl) return;
    updateOverride(selectedEl.key, { src: clean });
    setSelectedEl((prev) => (prev ? { ...prev, currentSrc: clean } : null));
    setImageUrlInput(clean);
    setDraft((prev) => {
      const imgs = Array.isArray(prev.productImages) ? prev.productImages : [];
      return {
        ...prev,
        productImages: [clean, ...imgs.filter((s) => s !== clean)].slice(0, 6),
      };
    });
  };

  const handleAiImageSearch = async () => {
    const q = aiImgQuery.trim();
    if (!q) {
      setAiImgError('ছবির বৈশিষ্ট্য লিখুন।');
      return;
    }
    setAiImgLoading(true);
    setAiImgError('');
    try {
      const resp = await fetch('/api/ai-product-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productTitle: q,
          productCategory: '',
          promptNote: q,
          count: 6,
        }),
      });
      const payload = (await resp.json().catch(() => ({}))) as {
        photos?: Array<{ id: number | string; url: string; thumbUrl: string; alt: string }>;
        error?: string;
      };
      if (!resp.ok || !payload.photos?.length) {
        setAiImgResults([]);
        setAiImgError(payload.error || 'এই বর্ণনায় কোনো ছবি পাওয়া যায়নি।');
        return;
      }
      setAiImgResults(payload.photos);
    } catch {
      setAiImgResults([]);
      setAiImgError('ছবি খুঁজতে নেটওয়ার্ক সমস্যা হয়েছে।');
    } finally {
      setAiImgLoading(false);
    }
  };

  const handleSaveDraft = () => {
    onSave(draft);
    setSaveFeedback(true);
    window.setTimeout(() => setSaveFeedback(false), 2000);
  };

  const handlePublishLive = () => {
    onSave(draft);
    onOpenLivePage(draft);
  };

  const togglePayment = (key: 'bkash' | 'nagad' | 'cod') => {
    setDraft((prev) => {
      const curr = prev.paymentMethods || { bkash: true, nagad: true, cod: true };
      const next = { ...curr, [key]: !curr[key] };
      if (!next.bkash && !next.nagad && !next.cod) {
        return prev;
      }
      return { ...prev, paymentMethods: next };
    });
  };

  const toggleSection = (key: 'showReviews' | 'showPackages' | 'showCheckout') => {
    setDraft((prev) => ({
      ...prev,
      sections: {
        showReviews: prev.sections?.showReviews ?? false,
        showPackages: prev.sections?.showPackages ?? false,
        showCheckout: prev.sections?.showCheckout ?? true,
        [key]: !(prev.sections?.[key] ?? (key === 'showCheckout')),
      },
    }));
  };

  const currentEditCount = Object.keys(draft.inlineEdits || {}).length;

  const renderInspectorContent = () => {
    if (activeTab === 'templates') {
      return (
        <div className="p-4 space-y-4">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-[#0F172A]">টেমপ্লেট বেছে নিন</h3>
            <p className="text-xs text-[#64748B] leading-relaxed">
              যেকোনো একটি ডিজাইনে ক্লিক করে সরাসরি লেখা ও ছবি এডিট করুন।
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {LANDING_TEMPLATES.map((tpl, idx) => {
              const isSelected = tpl.id === activeTemplateId;
              const bnIndex = toBnNum(String(idx + 1).padStart(2, '0'));
              return (
                <div
                  key={tpl.id}
                  onClick={() => handleSelectTemplate(tpl.id)}
                  className={`group text-left bg-white rounded-[2px] overflow-hidden border-[1.5px] transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#1D56DB] ring-1 ring-[#1D56DB]/30'
                      : 'border-[#0F172A] hover:border-[#1D56DB]'
                  }`}
                >
                  <div className="relative aspect-[2/3] bg-[#F1F5F9] overflow-hidden">
                    <img
                      src={tpl.previewImage}
                      alt={tpl.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top block group-hover:scale-[1.03] transition-transform duration-200"
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setPreviewModalTemplate(tpl.id);
                      }}
                      className="absolute top-1 right-1 w-6 h-6 bg-white/95 hover:bg-[#0F172A] text-[#0F172A] hover:text-white border border-[#0F172A] inline-flex items-center justify-center rounded-[2px] shadow-sm cursor-pointer transition-colors"
                      title="পুরো সাইট দেখুন"
                      aria-label={`${tpl.name} পুরো সাইট দেখুন`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                    {isSelected && (
                      <span className="absolute top-1 left-1 w-5 h-5 bg-[#1D56DB] text-white rounded-[2px] flex items-center justify-center">
                        <Check className="w-3 h-3" strokeWidth={2.5} />
                      </span>
                    )}
                  </div>
                  <div className="px-1.5 py-1.5 flex items-center gap-1 min-w-0">
                    <span className="font-mono text-[10px] font-black text-[#1D56DB] shrink-0">
                      {bnIndex}
                    </span>
                    <p className="text-[11px] font-bold text-[#0F172A] truncate">
                      {tpl.name}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    if (activeTab === 'settings') {
      const pm = draft.paymentMethods || { bkash: true, nagad: true, cod: true };
      const sec = draft.sections || {
        showReviews: false,
        showPackages: false,
        showCheckout: true,
      };
      return (
        <div className="p-4 space-y-5">
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-[#475569] tracking-wide border-b border-[#E2E8F0] pb-2">
              পণ্য ও দাম
            </h3>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-[#0F172A]">পণ্যের নাম</label>
              <input
                type="text"
                value={draft.productTitle}
                onChange={(e) => setDraft((p) => ({ ...p, productTitle: e.target.value }))}
                className="w-full h-9 px-3 rounded-[3px] bg-white border border-[#CBD5E1] focus:border-[#2563EB] text-sm text-[#0F172A] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-[#0F172A]">ব্র্যান্ড / শপ নাম</label>
              <input
                type="text"
                value={draft.brandName || ''}
                onChange={(e) => setDraft((p) => ({ ...p, brandName: e.target.value }))}
                className="w-full h-9 px-3 rounded-[3px] bg-white border border-[#CBD5E1] focus:border-[#2563EB] text-sm text-[#0F172A] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#0F172A]">রেগুলার দাম</label>
                <input
                  type="number"
                  min={1}
                  value={draft.regularPrice || ''}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, regularPrice: Number(e.target.value) || 0 }))
                  }
                  className="w-full h-9 px-2.5 rounded-[3px] bg-white border border-[#CBD5E1] focus:border-[#2563EB] text-sm tabular-nums text-[#0F172A] focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#0F172A]">অফার দাম</label>
                <input
                  type="number"
                  min={1}
                  value={draft.offerPrice || ''}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, offerPrice: Number(e.target.value) || 0 }))
                  }
                  className="w-full h-9 px-2.5 rounded-[3px] bg-white border border-[#CBD5E1] focus:border-[#2563EB] text-sm tabular-nums text-[#0F172A] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#0F172A]">ঢাকার ভিতরে (৳)</label>
                <input
                  type="number"
                  min={0}
                  value={draft.insideDhakaCharge ?? 70}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, insideDhakaCharge: Number(e.target.value) || 0 }))
                  }
                  className="w-full h-9 px-2.5 rounded-[3px] bg-white border border-[#CBD5E1] focus:border-[#2563EB] text-sm tabular-nums text-[#0F172A] focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#0F172A]">ঢাকার বাইরে (৳)</label>
                <input
                  type="number"
                  min={0}
                  value={draft.outsideDhakaCharge ?? 120}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, outsideDhakaCharge: Number(e.target.value) || 0 }))
                  }
                  className="w-full h-9 px-2.5 rounded-[3px] bg-white border border-[#CBD5E1] focus:border-[#2563EB] text-sm tabular-nums text-[#0F172A] focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-[#0F172A]">WhatsApp / ফোন নম্বর</label>
              <input
                type="tel"
                value={draft.whatsappNumber || ''}
                onChange={(e) => setDraft((p) => ({ ...p, whatsappNumber: e.target.value }))}
                placeholder="01XXXXXXXXX"
                className="w-full h-9 px-3 rounded-[3px] bg-white border border-[#CBD5E1] focus:border-[#2563EB] text-sm font-mono tabular-nums text-[#0F172A] focus:outline-none"
              />
            </div>
          </div>

          {/* Payment Methods */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold text-[#475569] border-b border-[#E2E8F0] pb-2">
              পেমেন্ট মাধ্যম
            </h3>
            <div className="space-y-2">
              {(
                [
                  { key: 'bkash', label: 'bKash', logo: '/assets/payments/bkash.svg' },
                  { key: 'nagad', label: 'Nagad', logo: '/assets/payments/nagad.svg' },
                  { key: 'cod', label: 'Cash on Delivery', logo: null },
                ] as const
              ).map((item) => {
                const checked = Boolean(pm[item.key]);
                return (
                  <button
                    key={item.key}
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => togglePayment(item.key)}
                    className={`w-full min-h-[40px] px-3 py-2 rounded-[3px] border flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${
                      checked
                        ? 'bg-[#EFF6FF] border-[#2563EB] text-[#0F172A]'
                        : 'bg-white border-[#CBD5E1] text-[#64748B]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className={`w-4 h-4 rounded-[2px] border flex items-center justify-center shrink-0 ${
                          checked
                            ? 'bg-[#2563EB] border-[#2563EB] text-white'
                            : 'bg-white border-[#94A3B8]'
                        }`}
                      >
                        {checked && <Check className="w-3 h-3" strokeWidth={3} />}
                      </span>
                      <span className="text-xs font-semibold">{item.label}</span>
                    </span>
                    {item.logo ? (
                      <img
                        src={item.logo}
                        alt={item.label}
                        className="h-5 w-auto max-w-[56px] object-contain shrink-0"
                        draggable={false}
                      />
                    ) : (
                      <Banknote className="w-4 h-4 text-[#16A34A] shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section Toggles */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold text-[#475569] border-b border-[#E2E8F0] pb-2">
              সেকশন দেখান / লুকান
            </h3>
            <div className="space-y-2">
              {(
                [
                  { key: 'showReviews', label: 'কাস্টমার রিভিউ সেকশন' },
                  { key: 'showPackages', label: 'অফার প্যাকেজ সেকশন' },
                  { key: 'showCheckout', label: 'অর্ডার ফর্ম সেকশন' },
                ] as const
              ).map((item) => {
                const checked = Boolean(sec[item.key]);
                return (
                  <button
                    key={item.key}
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => toggleSection(item.key)}
                    className={`w-full min-h-[40px] px-3 py-2 rounded-[3px] border flex items-center gap-2.5 text-left transition-colors cursor-pointer ${
                      checked
                        ? 'bg-[#EFF6FF] border-[#2563EB] text-[#0F172A]'
                        : 'bg-white border-[#CBD5E1] text-[#64748B]'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-[2px] border flex items-center justify-center shrink-0 ${
                        checked
                          ? 'bg-[#2563EB] border-[#2563EB] text-white'
                          : 'bg-white border-[#94A3B8]'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3" strokeWidth={3} />}
                    </span>
                    <span className="text-xs font-semibold">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {currentEditCount > 0 && (
            <button
              type="button"
              onClick={() => {
                setSelectedEl(null);
                setDraft((prev) => ({ ...prev, inlineEdits: {} }));
              }}
              className="w-full h-9 px-3 border border-[#CBD5E1] rounded-[3px] bg-white hover:bg-rose-50 hover:border-rose-300 text-xs font-semibold text-[#475569] hover:text-rose-700 inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>সব এডিট রিসেট ({currentEditCount})</span>
            </button>
          )}
        </div>
      );
    }

    // Active Tab: 'edit'
    if (!selectedEl) {
      return (
        <div className="p-5 space-y-5">
          <div className="bg-white border border-[#E2E8F0] rounded-[3px] p-4 space-y-2.5 text-center">
            <div className="w-10 h-10 mx-auto rounded-[3px] bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
              <MousePointerClick className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-[#0F172A]">সরাসরি ক্লিক করে এডিট করুন</h3>
            <p className="text-xs text-[#64748B] leading-relaxed">
              ডানপাশের পেজের যেকোনো লেখা, শিরোনাম, ছবি বা বাটনে ক্লিক করলেই এখানে এডিট করার অপশন আসবে।
            </p>
          </div>

          <div className="space-y-2">
            <button
              type="button"
              onClick={() => setActiveTab('templates')}
              className="w-full h-10 px-3 rounded-[3px] border border-[#CBD5E1] bg-white hover:border-[#2563EB] text-xs font-semibold text-[#0F172A] flex items-center justify-between cursor-pointer transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <LayoutTemplate className="w-4 h-4 text-[#2563EB]" />
                <span>অন্য টেমপ্লেট দেখুন</span>
              </span>
              <span className="text-[#64748B] tabular-nums">{LANDING_TEMPLATES.length}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('settings')}
              className="w-full h-10 px-3 rounded-[3px] border border-[#CBD5E1] bg-white hover:border-[#2563EB] text-xs font-semibold text-[#0F172A] flex items-center justify-between cursor-pointer transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#2563EB]" />
                <span>দাম, ডেলিভারি ও পেমেন্ট</span>
              </span>
              <span className="text-[#64748B] tabular-nums">৳{draft.offerPrice || draft.regularPrice}</span>
            </button>
          </div>
        </div>
      );
    }

    const activeTextVal =
      currentOverride.text !== undefined ? currentOverride.text : selectedEl.currentText;
    const activeSrcVal = currentOverride.src || selectedEl.currentSrc;
    const activeSize = currentOverride.fontSize || selectedEl.currentFontSize;
    const activeAlign = currentOverride.textAlign || selectedEl.currentTextAlign;
    const activeHidden = Boolean(currentOverride.hidden);
    const activeTextColor = currentOverride.color || selectedEl.currentColor || '#0f172a';
    const activeBgColor = currentOverride.bgColor || selectedEl.currentBgColor || '#1d56db';
    const compCode = getComponentCode(selectedEl);

    const activeImageFit = currentOverride.objectFit || 'cover';

    return (
      <div className="bg-white divide-y divide-[#CBD5E1]">
        {/* Desktop Inspector Component Header (mobile sheet shows the same header bar fixed above scroll) */}
        <div className="hidden lg:flex items-center justify-between gap-2 px-3 py-2 bg-white">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="font-mono text-[10px] font-bold tracking-[0.04em] text-[#0F172A] whitespace-nowrap shrink-0">
              {compCode}
            </span>
            <span className="text-[11px] font-bold text-[#334155] truncate">
              • {selectedEl.label}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setSelectedEl(null)}
            className="h-7 px-2.5 bg-[#1D56DB] hover:bg-[#1746B5] text-white text-[11px] font-bold rounded-[2px] inline-flex items-center gap-1 cursor-pointer transition-colors shrink-0"
          >
            <span>সম্পন্ন</span>
            <Check className="w-3 h-3" strokeWidth={2.5} />
          </button>
        </div>

        {selectedEl.isImage ? (
          <div className="p-3.5 space-y-3.5 bg-white">
            {/* Hidden File Input shared across Upload mode */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />

            {/* Compact Current Image Strip */}
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-12 h-12 border border-[#0F172A] bg-[#F8FAFC] overflow-hidden shrink-0">
                  <img
                    src={activeSrcVal}
                    alt="বর্তমান ছবি"
                    referrerPolicy="no-referrer"
                    onLoad={(e) => {
                      const img = e.currentTarget;
                      if (img.naturalWidth > 0 && img.naturalHeight > 0) {
                        setImageDims({ w: img.naturalWidth, h: img.naturalHeight });
                      }
                    }}
                    className={`w-full h-full block ${
                      activeImageFit === 'contain' ? 'object-contain' : 'object-cover'
                    }`}
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[12.5px] font-extrabold text-[#0F172A] leading-tight">
                    বর্তমান ছবি
                  </p>
                  {imageDims && (
                    <p className="font-mono text-[10.5px] font-bold text-[#64748B] tabular-nums mt-0.5">
                      {imageDims.w} × {imageDims.h} px
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  updateOverride(selectedEl.key, {
                    objectFit: activeImageFit === 'cover' ? 'contain' : 'cover',
                  })
                }
                className={`h-8 px-2.5 border rounded-[2px] text-[11.5px] font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                  activeImageFit === 'contain'
                    ? 'bg-[#EFF6FF] border-[#1D56DB] text-[#1D56DB]'
                    : 'bg-white border-[#CBD5E1] text-[#0F172A] hover:border-[#0F172A]'
                }`}
              >
                <Crop className="w-3.5 h-3.5 shrink-0" />
                <span>{activeImageFit === 'contain' ? 'ফিট' : 'কভার'}</span>
              </button>
            </div>

            {/* Clean 2-Mode Switch: AI দিয়ে খুঁজুন | নিজে আপলোড */}
            <div className="grid grid-cols-2 border-[1.5px] border-[#0F172A] bg-[#F8FAFC] p-[3px] gap-[3px] rounded-[2px]">
              <button
                type="button"
                onClick={() => setImageMode('ai')}
                className={`h-9 text-[12.5px] font-extrabold rounded-[2px] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                  imageMode === 'ai'
                    ? 'bg-[#1D56DB] text-white'
                    : 'bg-transparent text-[#0F172A] hover:bg-white'
                }`}
              >
                <Search className="w-3.5 h-3.5 shrink-0" />
                <span>AI দিয়ে খুঁজুন</span>
              </button>
              <button
                type="button"
                onClick={() => setImageMode('upload')}
                className={`h-9 text-[12.5px] font-extrabold rounded-[2px] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                  imageMode === 'upload'
                    ? 'bg-[#0F172A] text-white'
                    : 'bg-transparent text-[#0F172A] hover:bg-white'
                }`}
              >
                <Upload className="w-3.5 h-3.5 shrink-0" />
                <span>নিজে আপলোড</span>
              </button>
            </div>

            {imageMode === 'ai' ? (
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor="vpe-ai-img-query"
                    className="block text-[13px] font-extrabold text-[#0F172A]"
                  >
                    ছবির বৈশিষ্ট্য লিখুন
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="vpe-ai-img-query"
                      type="text"
                      value={aiImgQuery}
                      onChange={(e) => setAiImgQuery(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAiImageSearch();
                        }
                      }}
                      className="flex-1 min-w-0 h-11 px-3 border-[1.5px] border-[#0F172A] focus:border-[#1D56DB] bg-white text-[14px] text-[#0F172A] rounded-[2px] focus:outline-none"
                    />
                    <button
                      type="button"
                      disabled={aiImgLoading}
                      onClick={handleAiImageSearch}
                      className="h-11 px-4 bg-[#1D56DB] hover:bg-[#0F172A] text-white rounded-[2px] text-[13px] font-bold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer transition-colors whitespace-nowrap disabled:opacity-60"
                    >
                      {aiImgLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                      ) : (
                        <Search className="w-4 h-4 shrink-0" />
                      )}
                      <span>খুঁজুন</span>
                    </button>
                  </div>
                </div>

                {aiImgError && (
                  <p className="text-[12.5px] font-bold text-[#DC2626] bg-[#FEF2F2] border border-[#FECACA] px-3 py-2 rounded-[2px]">
                    {aiImgError}
                  </p>
                )}

                {aiImgLoading && (
                  <div className="py-6 flex items-center justify-center gap-2 text-[13px] font-bold text-[#1D56DB]">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>ছবি খোঁজা হচ্ছে...</span>
                  </div>
                )}

                {!aiImgLoading && aiImgResults.length > 0 && (
                  <div className="grid grid-cols-3 gap-2">
                    {aiImgResults.map((photo) => {
                      const isPicked = activeSrcVal === photo.url;
                      return (
                        <button
                          key={photo.id}
                          type="button"
                          onClick={() => handleApplyImageUrl(photo.url)}
                          className={`relative aspect-square overflow-hidden rounded-[2px] bg-[#F1F5F9] cursor-pointer transition-all ${
                            isPicked
                              ? 'border-2 border-[#1D56DB] ring-2 ring-[#1D56DB]/25'
                              : 'border border-[#CBD5E1] hover:border-[#1D56DB]'
                          }`}
                        >
                          <img
                            src={photo.thumbUrl || photo.url}
                            alt={photo.alt}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover block"
                          />
                          {isPicked && (
                            <span className="absolute top-1 right-1 w-5 h-5 bg-[#1D56DB] text-white flex items-center justify-center rounded-[2px]">
                              <Check className="w-3 h-3" strokeWidth={3} />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {!aiImgLoading &&
                  aiImgResults.length === 0 &&
                  !aiImgError &&
                  Array.isArray(draft.productImages) &&
                  draft.productImages.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      <p className="text-[12px] font-extrabold text-[#475569]">আগের ছবি</p>
                      <div className="grid grid-cols-4 gap-2">
                        {draft.productImages.slice(0, 4).map((src, i) => {
                          const isPicked = activeSrcVal === src;
                          return (
                            <button
                              key={i}
                              type="button"
                              onClick={() => handleApplyImageUrl(src)}
                              className={`relative aspect-square overflow-hidden rounded-[2px] bg-[#F8FAFC] cursor-pointer ${
                                isPicked
                                  ? 'border-2 border-[#1D56DB]'
                                  : 'border border-[#CBD5E1] hover:border-[#1D56DB]'
                              }`}
                            >
                              <img src={src} alt="" className="w-full h-full object-cover block" />
                              {isPicked && (
                                <span className="absolute top-0.5 right-0.5 w-4 h-4 bg-[#1D56DB] text-white flex items-center justify-center">
                                  <Check className="w-2.5 h-2.5" strokeWidth={3} />
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
              </div>
            ) : (
              <div className="space-y-3">
                <button
                  type="button"
                  disabled={isUploading}
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full min-h-[120px] px-4 py-5 border-[1.5px] border-dashed border-[#0F172A] hover:border-[#1D56DB] hover:bg-[#EFF6FF] bg-[#F8FAFC] rounded-[2px] flex flex-col items-center justify-center gap-2.5 transition-colors cursor-pointer disabled:opacity-60"
                >
                  <span className="w-10 h-10 bg-[#1D56DB] text-white rounded-[2px] flex items-center justify-center">
                    {isUploading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <Upload className="w-5 h-5" />
                    )}
                  </span>
                  <span className="text-[13.5px] font-extrabold text-[#0F172A]">
                    {isUploading ? 'আপলোড হচ্ছে...' : 'ফোন বা কম্পিউটার থেকে ছবি বেছে নিন'}
                  </span>
                </button>

                <div className="space-y-1.5">
                  <label
                    htmlFor="vpe-img-url"
                    className="block text-[12.5px] font-extrabold text-[#0F172A]"
                  >
                    ছবির লিংক
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="vpe-img-url"
                      type="url"
                      value={imageUrlInput}
                      onChange={(e) => setImageUrlInput(e.target.value)}
                      className="flex-1 min-w-0 h-10 px-3 bg-white border-[1.5px] border-[#0F172A] focus:border-[#1D56DB] text-[13px] font-mono text-[#0F172A] focus:outline-none rounded-[2px]"
                    />
                    <button
                      type="button"
                      onClick={() => handleApplyImageUrl(imageUrlInput)}
                      className="h-10 px-4 border-[1.5px] border-[#0F172A] bg-white hover:bg-[#0F172A] hover:text-white text-[13px] font-bold text-[#0F172A] cursor-pointer whitespace-nowrap rounded-[2px] transition-colors"
                    >
                      বসান
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="divide-y divide-[#CBD5E1]">
            {/* Row 1: Text / Button Text Input */}
            <div className="px-3.5 py-2.5 space-y-1.5">
              <label className="block text-[11.5px] font-bold text-[#0F172A]">
                {selectedEl.isButton ? 'বাটন টেক্সট' : 'লেখা'}
              </label>
              <div className="flex items-start gap-2 border border-[#CBD5E1] focus-within:border-[#1D56DB] bg-white px-2.5 py-2">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1D56DB] shrink-0" />
                <textarea
                  ref={textInputRef}
                  rows={activeTextVal.length > 52 ? 2 : 1}
                  value={activeTextVal}
                  onChange={(e) => {
                    const val = e.target.value;
                    updateOverride(selectedEl.key, { text: val });
                    setSelectedEl((prev) => (prev ? { ...prev, currentText: val } : null));
                  }}
                  className="flex-1 min-w-0 bg-transparent text-[13px] font-semibold leading-snug text-[#0F172A] focus:outline-none resize-none"
                />
                <Pencil className="mt-0.5 w-3.5 h-3.5 text-[#64748B] shrink-0" />
              </div>
            </div>

            {/* Row 2: Size Stepper + Live Preview */}
            <div className="grid grid-cols-2 divide-x divide-[#CBD5E1]">
              <div className="px-3.5 py-2.5 space-y-1.5">
                <span className="block text-[11.5px] font-bold text-[#0F172A]">সাইজ</span>
                <div className="flex items-center border border-[#CBD5E1] bg-white h-9 divide-x divide-[#CBD5E1]">
                  <button
                    type="button"
                    aria-label="ছোট করুন"
                    onClick={() => {
                      const next = Math.max(10, activeSize - 2);
                      updateOverride(selectedEl.key, { fontSize: next });
                    }}
                    className="w-9 h-full flex items-center justify-center text-[#0F172A] hover:bg-[#EFF6FF] hover:text-[#1D56DB] cursor-pointer shrink-0"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="flex-1 text-center font-mono text-[12px] font-bold text-[#0F172A] tabular-nums">
                    {activeSize}px
                  </span>
                  <button
                    type="button"
                    aria-label="বড় করুন"
                    onClick={() => {
                      const next = Math.min(72, activeSize + 2);
                      updateOverride(selectedEl.key, { fontSize: next });
                    }}
                    className="w-9 h-full flex items-center justify-center text-[#0F172A] hover:bg-[#EFF6FF] hover:text-[#1D56DB] cursor-pointer shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="px-3.5 py-2.5 space-y-1.5 min-w-0">
                <span className="block text-[11.5px] font-bold text-[#0F172A]">লাইভ প্রিভিউ</span>
                <div className="h-9 flex items-center justify-center overflow-hidden px-1">
                  {selectedEl.isButton ? (
                    <span
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-[11px] font-bold rounded-[2px] border border-[#CBD5E1]/60 truncate max-w-full"
                      style={{
                        backgroundColor: activeBgColor,
                        color: activeTextColor,
                      }}
                    >
                      <span className="truncate">{activeTextVal || 'বাটন'}</span>
                      <span aria-hidden="true">→</span>
                    </span>
                  ) : (
                    <span
                      className="text-[12px] font-bold truncate max-w-full px-1.5 py-0.5 border border-[#E2E8F0] bg-[#F8FAFC]"
                      style={{ color: activeTextColor, textAlign: activeAlign }}
                    >
                      {activeTextVal || 'নমুনা লেখা'}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Row 3: Text Color + Button Color / Alignment */}
            <div className="grid grid-cols-2 divide-x divide-[#CBD5E1]">
              <div className="px-3.5 py-2.5 space-y-1.5">
                <span className="block text-[11.5px] font-bold text-[#0F172A]">লেখার রঙ</span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {COLOR_SWATCHES.map((hex) => {
                    const isPicked =
                      (currentOverride.color || '').toLowerCase() === hex.toLowerCase();
                    return (
                      <button
                        key={hex}
                        type="button"
                        aria-label={hex}
                        onClick={() => updateOverride(selectedEl.key, { color: hex })}
                        className={`w-[20px] h-[20px] rounded-none border cursor-pointer shrink-0 ${
                          isPicked
                            ? 'border-[#1D56DB] ring-2 ring-[#1D56DB] ring-offset-1'
                            : hex === '#ffffff'
                            ? 'border-[#94A3B8]'
                            : 'border-transparent'
                        }`}
                        style={{ backgroundColor: hex }}
                      />
                    );
                  })}
                  <input
                    type="color"
                    aria-label="অন্য রঙ"
                    value={activeTextColor}
                    onChange={(e) => updateOverride(selectedEl.key, { color: e.target.value })}
                    className="w-[20px] h-[20px] p-0 border border-[#94A3B8] rounded-none cursor-pointer bg-white shrink-0"
                  />
                </div>
              </div>

              {selectedEl.isButton ? (
                <div className="px-3.5 py-2.5 space-y-1.5">
                  <span className="block text-[11.5px] font-bold text-[#0F172A]">বাটনের রঙ</span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {COLOR_SWATCHES.map((hex) => {
                      const isPicked =
                        (currentOverride.bgColor || '').toLowerCase() === hex.toLowerCase();
                      return (
                        <button
                          key={`bg-${hex}`}
                          type="button"
                          aria-label={`Background ${hex}`}
                          onClick={() => updateOverride(selectedEl.key, { bgColor: hex })}
                          className={`w-[20px] h-[20px] rounded-none border cursor-pointer shrink-0 ${
                            isPicked
                              ? 'border-[#1D56DB] ring-2 ring-[#1D56DB] ring-offset-1'
                              : hex === '#ffffff'
                              ? 'border-[#94A3B8]'
                              : 'border-transparent'
                          }`}
                          style={{ backgroundColor: hex }}
                        />
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="px-3.5 py-2.5 space-y-1.5">
                  <span className="block text-[11.5px] font-bold text-[#0F172A]">অ্যালাইনমেন্ট</span>
                  <div className="grid grid-cols-3 border border-[#CBD5E1] divide-x divide-[#CBD5E1] h-8">
                    {(
                      [
                        { id: 'left', icon: AlignLeft, label: 'বামে' },
                        { id: 'center', icon: AlignCenter, label: 'মাঝে' },
                        { id: 'right', icon: AlignRight, label: 'ডানে' },
                      ] as const
                    ).map((al) => {
                      const Icon = al.icon;
                      const isActive = activeAlign === al.id;
                      return (
                        <button
                          key={al.id}
                          type="button"
                          aria-label={al.label}
                          onClick={() => updateOverride(selectedEl.key, { textAlign: al.id })}
                          className={`flex items-center justify-center cursor-pointer ${
                            isActive
                              ? 'bg-[#EFF6FF] text-[#1D56DB]'
                              : 'bg-white text-[#475569] hover:text-[#0F172A]'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Row 4: Hide/Show & Reset Action Split */}
        <div className="grid grid-cols-2 divide-x divide-[#94A3B8] bg-white">
          <button
            type="button"
            onClick={() => updateOverride(selectedEl.key, { hidden: !activeHidden })}
            className={`h-9 sm:h-10 px-2 text-[12px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              activeHidden
                ? 'bg-[#EFF6FF] text-[#1D56DB]'
                : 'text-[#0F172A] hover:bg-[#EFF6FF] hover:text-[#1D56DB]'
            }`}
          >
            {activeHidden ? (
              <EyeIcon className="w-3.5 h-3.5 shrink-0" />
            ) : (
              <EyeOff className="w-3.5 h-3.5 shrink-0" />
            )}
            <span>{activeHidden ? 'আবার দেখান' : 'লুকান'}</span>
          </button>
          <button
            type="button"
            onClick={resetSelectedElement}
            className="h-9 sm:h-10 px-2 text-[12px] font-bold text-[#0F172A] hover:bg-[#EFF6FF] hover:text-[#1D56DB] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" />
            <span>রিসেট</span>
          </button>
        </div>
      </div>
    );
  };

  const renderLivePreviewModal = () => {
    if (!previewModalTemplate) return null;
    return (
      <div
        onClick={() => setPreviewModalTemplate(null)}
        className="fixed inset-0 z-[95] bg-black/70 backdrop-blur-xs flex items-center justify-center p-1.5 sm:p-4"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="bg-white border border-[#0F172A] text-[#0F172A] rounded-[2px] w-full max-w-5xl h-[94vh] flex flex-col overflow-hidden shadow-2xl"
        >
          <div className="px-3 sm:px-4 py-2.5 bg-[#F8FAFC] border-b border-[#0F172A] flex items-center justify-between gap-2">
            <div className="min-w-0 flex items-center gap-2">
              <Eye className="w-4 h-4 text-[#1D56DB] shrink-0" />
              <h3 className="font-extrabold text-xs sm:text-sm text-[#0F172A] truncate">
                {getTemplateMeta(previewModalTemplate).name}
              </h3>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <div className="hidden sm:flex items-center border border-[#0F172A] bg-white rounded-[2px] p-0.5">
                <button
                  type="button"
                  onClick={() => setPreviewDevice('desktop')}
                  className={`p-1.5 rounded-[1px] cursor-pointer ${
                    previewDevice === 'desktop'
                      ? 'bg-[#1D56DB] text-white'
                      : 'text-[#64748B] hover:text-[#0F172A]'
                  }`}
                  title="Desktop"
                >
                  <Monitor className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewDevice('mobile')}
                  className={`p-1.5 rounded-[1px] cursor-pointer ${
                    previewDevice === 'mobile'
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
                onClick={() => {
                  const picked = previewModalTemplate;
                  setPreviewModalTemplate(null);
                  handleSelectTemplate(picked);
                }}
                className="h-8 bg-[#1D56DB] hover:bg-[#0F172A] text-white text-[11px] sm:text-xs font-bold px-2.5 sm:px-3.5 rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
              >
                এই ডিজাইন নিন →
              </button>
              <button
                type="button"
                onClick={() => setPreviewModalTemplate(null)}
                className="w-8 h-8 border border-[#0F172A] bg-white hover:bg-[#0F172A] hover:text-white rounded-[2px] text-[#0F172A] flex items-center justify-center cursor-pointer transition-colors"
                aria-label="প্রিভিউ বন্ধ করুন"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            className={`flex-1 overflow-y-auto overflow-x-hidden ${
              previewDevice === 'mobile' ? 'bg-[#E2E8F0] py-4 px-2' : 'bg-white'
            }`}
          >
            <div
              className={
                previewDevice === 'mobile'
                  ? 'max-w-[390px] mx-auto bg-white rounded-[28px] border-4 border-[#0F172A] overflow-hidden shadow-xl'
                  : 'w-full'
              }
            >
              <GeneratedEcommerceLandingPage
                data={buildTemplatePreviewData(previewModalTemplate)}
                isMobilePreview={previewDevice === 'mobile'}
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (!hasPickedTemplate) {
    return (
      <div className="fixed inset-0 z-[80] bg-white text-[#0F172A] flex flex-col font-sans">
        <header className="w-full bg-white border-b border-[#0F172A] shrink-0">
          <div className="w-full max-w-[840px] mx-auto px-3 sm:px-6 h-12 sm:h-14 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-[#0F172A] hover:text-[#1D56DB] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>হোম</span>
            </button>

            <span className="font-mono text-[11px] font-bold tracking-[0.08em] text-[#64748B] whitespace-nowrap">
              {toBnNum(LANDING_TEMPLATES.length)}টি টেমপ্লেট
            </span>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto overflow-x-hidden">
          <div className="w-full max-w-[840px] mx-auto px-3 sm:px-6 py-5 sm:py-8 space-y-4 sm:space-y-6 pb-10">
            <div className="text-center space-y-1">
              <h1 className="text-[20px] sm:text-[26px] font-black text-[#0F172A] tracking-tight leading-tight">
                টেমপ্লেট নির্বাচন করুন
              </h1>
              <p className="text-[12px] sm:text-[13.5px] font-medium text-[#475569]">
                ডিজাইনে ট্যাপ করে এডিট শুরু করুন, অথবা চোখের আইকনে ট্যাপ করে পুরো সাইট দেখুন।
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-3.5 md:gap-4">
              {LANDING_TEMPLATES.map((tpl, idx) => {
                const bnIndex = toBnNum(String(idx + 1).padStart(2, '0'));
                return (
                  <div
                    key={tpl.id}
                    onClick={() => handleSelectTemplate(tpl.id)}
                    className="border-[1.5px] border-[#0F172A] hover:border-[#1D56DB] rounded-[2px] p-1 sm:p-1.5 bg-white flex flex-col gap-1 sm:gap-1.5 cursor-pointer transition-colors group"
                  >
                    <div className="relative aspect-[2/3] w-full bg-[#F8FAFC] border border-[#CBD5E1] overflow-hidden">
                      <img
                        src={tpl.previewImage}
                        alt={tpl.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPreviewModalTemplate(tpl.id);
                        }}
                        className="absolute top-1.5 right-1.5 w-6 h-6 sm:w-7 sm:h-7 bg-white/95 hover:bg-[#0F172A] text-[#0F172A] hover:text-white border border-[#0F172A] inline-flex items-center justify-center rounded-[2px] shadow-sm cursor-pointer transition-colors"
                        title="পুরো সাইট দেখুন"
                        aria-label={`${tpl.name} পুরো সাইট দেখুন`}
                      >
                        <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </button>
                    </div>

                    <div className="min-w-0 flex items-center gap-1 px-0.5 py-0.5">
                      <span className="font-mono text-[9.5px] sm:text-[11px] font-black text-[#1D56DB] shrink-0">
                        {bnIndex}
                      </span>
                      <span className="text-[10.5px] sm:text-[12.5px] font-extrabold text-[#0F172A] truncate leading-tight">
                        {tpl.name}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </main>

        {renderLivePreviewModal()}
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[80] bg-[#F8FAFC] text-[#0F172A] flex flex-col font-sans">
      {/* Top 3-Band Blueprint Studio Chrome */}
      <header className="shrink-0 bg-white">
        {/* Band 1: Centered Micro-Label */}
        <div className="w-full py-1 border-b border-[#CBD5E1] text-center bg-white">
          <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#334155]">
            CODE KARIGOR // EDITOR
          </span>
        </div>

        {/* Band 2: Main Action Toolbar */}
        <div className="h-[50px] sm:h-[54px] px-2.5 sm:px-4 border-b border-[#CBD5E1] flex items-center justify-between gap-2 sm:gap-3 bg-white">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={onClose}
              aria-label="ফিরে যান"
              className="w-8 h-8 border border-transparent hover:border-[#CBD5E1] hover:bg-[#F8FAFC] text-[#0F172A] flex items-center justify-center shrink-0 cursor-pointer transition-colors rounded-[2px]"
            >
              <ArrowLeft className="w-[18px] h-[18px]" strokeWidth={2} />
            </button>

            <input
              type="text"
              value={draft.productTitle}
              onChange={(e) => setDraft((p) => ({ ...p, productTitle: e.target.value }))}
              aria-label="পেজের নাম"
              className="min-w-0 w-32 sm:w-56 h-8 px-1.5 rounded-[2px] border border-transparent hover:border-[#CBD5E1] focus:border-[#1D56DB] bg-transparent focus:bg-white text-[14px] sm:text-[15px] font-extrabold text-[#0F172A] focus:outline-none truncate"
            />

            <span className="hidden xl:inline font-mono text-[10.5px] font-bold uppercase text-[#64748B] whitespace-nowrap truncate max-w-[160px]">
              {activeTemplateMeta.englishName}
            </span>
          </div>

          {/* Center: Viewport Switch (Desktop only) */}
          <div className="hidden lg:flex items-center border border-[#94A3B8] rounded-[2px] divide-x divide-[#CBD5E1] shrink-0 overflow-hidden">
            <button
              type="button"
              onClick={() => setViewport('desktop')}
              aria-label="Desktop view"
              className={`h-8 px-3 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition-colors ${
                viewport === 'desktop'
                  ? 'bg-[#EFF6FF] text-[#1D56DB]'
                  : 'bg-white text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>ডেস্কটপ</span>
            </button>
            <button
              type="button"
              onClick={() => setViewport('mobile')}
              aria-label="Mobile view"
              className={`h-8 px-3 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition-colors ${
                viewport === 'mobile'
                  ? 'bg-[#EFF6FF] text-[#1D56DB]'
                  : 'bg-white text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>মোবাইল</span>
            </button>
          </div>

          {/* Right Actions: ডাউনলোড | সেভ | লাইভ দেখুন → */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => downloadSingleHtmlFile(draft)}
              title="HTML ডাউনলোড"
              className="h-8 sm:h-9 px-2 sm:px-3 rounded-[2px] border border-[#94A3B8] bg-white hover:bg-[#F8FAFC] text-[#0F172A] text-[12px] font-bold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap transition-colors"
            >
              <Download className="w-3.5 h-3.5 sm:hidden" />
              <span className="hidden sm:inline">ডাউনলোড</span>
            </button>

            <button
              type="button"
              onClick={handleSaveDraft}
              className="h-8 sm:h-9 px-2.5 sm:px-3 rounded-[2px] border border-[#94A3B8] bg-white hover:bg-[#F8FAFC] text-[#0F172A] text-[12px] font-bold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap transition-colors"
            >
              {saveFeedback ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#16A34A]" />
                  <span>সেভ</span>
                </>
              ) : (
                <span>সেভ</span>
              )}
            </button>

            <button
              type="button"
              onClick={handlePublishLive}
              className="h-8 sm:h-9 px-2.5 sm:px-3.5 rounded-[2px] bg-[#1D56DB] hover:bg-[#1746B5] border border-[#1D56DB] text-white text-[12px] font-bold inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>লাইভ দেখুন</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        {/* Band 3: Crisp Helper Strip */}
        <div className="px-3 sm:px-4 py-1.5 bg-[#F8FAFC] border-b border-[#CBD5E1] flex items-center justify-between gap-2 text-[11px] sm:text-[12px] font-medium text-[#334155]">
          <span className="truncate">
            পেজের যেকোনো লেখা, ছবি বা বাটনে ক্লিক করে সরাসরি পরিবর্তন করুন।
          </span>
          {currentEditCount > 0 && (
            <span className="font-mono tabular-nums text-[#1D56DB] font-bold whitespace-nowrap shrink-0">
              {currentEditCount}টি পরিবর্তন
            </span>
          )}
        </div>
      </header>

      {/* Main Editor Body */}
      <div className="flex-1 flex min-h-0 overflow-hidden relative">
        {/* Desktop Left Sidebar */}
        <aside className="hidden lg:flex flex-col w-[336px] shrink-0 bg-white border-r border-[#94A3B8] min-h-0">
          {/* 3 Clean Blueprint Tabs with Top Blue Active Indicator */}
          <div className="grid grid-cols-3 border-b border-[#CBD5E1] bg-white shrink-0 divide-x divide-[#CBD5E1]">
            {(
              [
                { id: 'edit', label: 'এডিট', icon: Pencil },
                { id: 'templates', label: 'টেমপ্লেট', icon: LayoutTemplate },
                { id: 'settings', label: 'সেটিংস', icon: Settings },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`h-11 px-2 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap border-t-[3px] ${
                    isActive
                      ? 'border-t-[#1D56DB] text-[#1D56DB] bg-white'
                      : 'border-t-transparent text-[#334155] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex-1 overflow-y-auto">{renderInspectorContent()}</div>
        </aside>

        {/* Center Live Canvas with Architectural + Registration Crosshairs */}
        <main
          className={`flex-1 overflow-y-auto bg-[#F8FAFC] px-3 sm:px-6 pt-4 sm:pt-6 ${
            mobileSheetOpen ? 'pb-[360px] lg:pb-8' : 'pb-20 lg:pb-8'
          }`}
        >
          <div
            className={`relative mx-auto transition-all duration-200 ${
              viewport === 'mobile' ? 'w-[390px] max-w-full' : 'w-full max-w-[1040px]'
            }`}
          >
            {/* Outer Blueprint Registration Lines + Symmetrical + Crop Marks */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2.5 -bottom-2.5 left-0 w-px bg-[#94A3B8]/80 z-10"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2.5 -bottom-2.5 right-0 w-px bg-[#94A3B8]/80 z-10"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 -left-2.5 -right-2.5 h-px bg-[#94A3B8]/80 z-10"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 -left-2.5 -right-2.5 h-px bg-[#94A3B8]/80 z-10"
            />

            <div className="bg-white overflow-hidden">
              <EditableTemplateCanvas
                data={draft}
                isEditing={true}
                isMobilePreview={viewport === 'mobile'}
                selectedKey={selectedEl?.key || null}
                onSelectElement={handleSelectElement}
              />
            </div>
          </div>
        </main>

        {/* Mobile Bottom Hairline Inspector Sheet */}
        {mobileSheetOpen && (
          <div className="lg:hidden fixed inset-x-0 bottom-[52px] z-50 bg-white border-t-[1.5px] border-[#64748B] shadow-[0_-8px_24px_rgba(15,23,42,0.12)] max-h-[66vh] flex flex-col">
            <div className="flex items-center justify-between gap-2 px-3 py-2 bg-white border-b border-[#94A3B8] shrink-0">
              <div className="flex items-center gap-1.5 min-w-0">
                {activeTab === 'edit' && selectedEl ? (
                  <>
                    <span className="font-mono text-[10px] font-bold tracking-[0.04em] text-[#0F172A] whitespace-nowrap shrink-0">
                      {getComponentCode(selectedEl)}
                    </span>
                    <span className="text-[11px] font-bold text-[#334155] truncate">
                      • {selectedEl.label}
                    </span>
                  </>
                ) : (
                  <span className="text-xs font-extrabold text-[#0F172A] truncate">
                    {activeTab === 'edit'
                      ? 'এডিট'
                      : activeTab === 'templates'
                      ? 'টেমপ্লেট বদলান'
                      : 'সেটিংস'}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                className="h-7 px-3 rounded-[2px] bg-[#1D56DB] hover:bg-[#1746B5] text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors shrink-0"
              >
                <span>সম্পন্ন</span>
                <Check className="w-3 h-3" strokeWidth={2.5} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">{renderInspectorContent()}</div>
          </div>
        )}

        {/* Mobile Bottom 3-Tab Dock Bar with Top Royal Blue Active Rule */}
        <nav className="lg:hidden fixed inset-x-0 bottom-0 h-[52px] z-50 bg-white border-t border-[#94A3B8] grid grid-cols-3 divide-x divide-[#CBD5E1]">
          {(
            [
              { id: 'edit', label: 'এডিট', icon: Pencil },
              { id: 'templates', label: 'টেমপ্লেট', icon: LayoutTemplate },
              { id: 'settings', label: 'সেটিংস', icon: Settings },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  if (mobileSheetOpen && activeTab === tab.id) {
                    setMobileSheetOpen(false);
                  } else {
                    setActiveTab(tab.id);
                    setMobileSheetOpen(true);
                  }
                }}
                className={`inline-flex items-center justify-center gap-1.5 text-[13px] font-bold cursor-pointer transition-colors border-t-[3px] -mt-px ${
                  isActive
                    ? 'border-t-[#1D56DB] text-[#1D56DB] bg-white'
                    : 'border-t-transparent text-[#334155] hover:text-[#0F172A] bg-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" strokeWidth={1.9} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {renderLivePreviewModal()}
    </div>
  );
};
