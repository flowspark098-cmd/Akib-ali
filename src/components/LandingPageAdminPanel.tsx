import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  ExternalLink,
  GitBranch,
  Loader2,
  MessageCircle,
  Phone,
  Printer,
  Save,
  Search,
  ShoppingBag,
  Trash2,
  X,
  AlertCircle,
  CheckCircle2,
  FileArchive,
} from 'lucide-react';
import { LandingPageData } from './GeneratedEcommerceLandingPage';
import { downloadSingleHtmlFile, downloadWebsiteZipPackage } from '../utils/exportLandingPageHtml';
import { LANDING_TEMPLATES, LandingTemplateId } from '../data/landingTemplates';
import { PlanUpgradeRequest, ClientPlanState } from '../utils/subscriptionState';
import {
  FormField,
  FormSectionHeader,
  FormActionBar,
  FORM_PANEL_CLS,
  FORM_INPUT_CLS,
  FORM_SELECT_CLS,
  FORM_PRIMARY_BTN_CLS,
} from './FormPrimitives';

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

export interface LivePublishRequest {
  id: string;
  clientName: string;
  clientPhone: string;
  brandName?: string;
  selectedPlan?: 'monthly' | 'permanent';
  planAmount?: number;
  hasDomain?: 'yes' | 'no';
  domainPreference?: string;
  facebookPageUrl?: string;
  pixelId?: string;
  paymentMethod?: 'bkash' | 'nagad' | 'later';
  paymentSender?: string;
  paymentTrxId?: string;
  note?: string;
  productTitle: string;
  templateId: LandingTemplateId;
  customSlug: string;
  createdAt: string;
  status: 'pending' | 'pushed_github';
  githubUrl?: string;
  liveUrl?: string;
  filePath?: string;
  pageData: LandingPageData;
  htmlContent: string;
}

export interface LandingPageAdminPanelProps {
  pageData: LandingPageData;
  onUpdatePageData: (newData: LandingPageData) => void;
  orders: OrderRecord[];
  onUpdateOrders: (orders: OrderRecord[]) => void;
  liveRequests?: LivePublishRequest[];
  onUpdateLiveRequests?: (requests: LivePublishRequest[]) => void;
  planRequests?: PlanUpgradeRequest[];
  onApprovePlanRequest?: (reqId: string) => void;
  clientPlan?: ClientPlanState;
  onViewLivePage: () => void;
  onExitToMainSite: () => void;
}

type AdminTab = 'orders' | 'edit' | 'requests';
type StatusFilter = 'all' | 'pending' | 'confirmed' | 'delivered' | 'cancelled';

const STATUS_META: Record<OrderRecord['status'], { label: string; cls: string }> = {
  pending: { label: 'পেন্ডিং', cls: 'bg-amber-50 text-amber-800 border-amber-400' },
  confirmed: { label: 'কনফার্মড', cls: 'bg-blue-50 text-blue-800 border-blue-400' },
  processing: { label: 'প্রসেসিং', cls: 'bg-indigo-50 text-indigo-800 border-indigo-400' },
  shipped: { label: 'শিপ্ড', cls: 'bg-sky-50 text-sky-800 border-sky-400' },
  delivered: { label: 'ডেলিভার্ড', cls: 'bg-emerald-50 text-emerald-800 border-emerald-400' },
  cancelled: { label: 'বাতিল', cls: 'bg-rose-50 text-rose-800 border-rose-400' },
};

const PAYMENT_LABEL: Record<OrderRecord['paymentMethod'], string> = {
  cod: 'COD',
  bkash: 'bKash',
  nagad: 'Nagad',
};

const FILTER_OPTIONS: { id: StatusFilter; label: string }[] = [
  { id: 'all', label: 'সব' },
  { id: 'pending', label: 'পেন্ডিং' },
  { id: 'confirmed', label: 'কনফার্মড' },
  { id: 'delivered', label: 'ডেলিভার্ড' },
  { id: 'cancelled', label: 'বাতিল' },
];

export const LandingPageAdminPanel: React.FC<LandingPageAdminPanelProps> = ({
  pageData,
  onUpdatePageData,
  orders,
  onUpdateOrders,
  liveRequests = [],
  onUpdateLiveRequests,
  planRequests = [],
  onApprovePlanRequest,
  onViewLivePage,
  onExitToMainSite,
}) => {
  const hasRequests = liveRequests.length > 0 || planRequests.length > 0;
  const [activeTab, setActiveTab] = useState<AdminTab>('orders');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [invoiceOrder, setInvoiceOrder] = useState<OrderRecord | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [pushingRequestId, setPushingRequestId] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Compact single-page editor state
  const [productTitle, setProductTitle] = useState(pageData.productTitle || '');
  const [regularPrice, setRegularPrice] = useState(String(pageData.regularPrice ?? 0));
  const [offerPrice, setOfferPrice] = useState(String(pageData.offerPrice ?? 0));
  const [insideDhaka, setInsideDhaka] = useState(String(pageData.insideDhakaCharge ?? 70));
  const [outsideDhaka, setOutsideDhaka] = useState(String(pageData.outsideDhakaCharge ?? 120));
  const [whatsappNumber, setWhatsappNumber] = useState(pageData.whatsappNumber || '');
  const [templateId, setTemplateId] = useState<LandingTemplateId>(
    pageData.templateId || 'template-1'
  );

  useEffect(() => {
    setProductTitle(pageData.productTitle || '');
    setRegularPrice(String(pageData.regularPrice ?? 0));
    setOfferPrice(String(pageData.offerPrice ?? 0));
    setInsideDhaka(String(pageData.insideDhakaCharge ?? 70));
    setOutsideDhaka(String(pageData.outsideDhakaCharge ?? 120));
    setWhatsappNumber(pageData.whatsappNumber || '');
    setTemplateId(pageData.templateId || 'template-1');
  }, [pageData]);

  useEffect(() => {
    if (activeTab === 'requests' && !hasRequests) {
      setActiveTab('orders');
    }
  }, [activeTab, hasRequests]);

  const showNotice = (type: 'ok' | 'err', text: string) => {
    setNotice({ type, text });
    window.setTimeout(() => {
      setNotice((prev) => (prev?.text === text ? null : prev));
    }, 3200);
  };

  // Real metrics derived strictly from orders
  const activeOrders = orders.filter((o) => o.status !== 'cancelled');
  const totalRevenue = activeOrders.reduce((sum, o) => sum + (o.grandTotal || 0), 0);
  const pendingCount = orders.filter((o) => o.status === 'pending').length;
  const pendingRequestsCount =
    liveRequests.filter((r) => r.status === 'pending').length +
    planRequests.filter((r) => r.status === 'pending').length;

  const filteredOrders = orders.filter((o) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      o.customerName.toLowerCase().includes(q) ||
      o.customerPhone.toLowerCase().includes(q) ||
      o.id.toLowerCase().includes(q);
    if (!matchesQuery) return false;
    if (statusFilter === 'all') return true;
    return o.status === statusFilter;
  });

  const handleStatusChange = (orderId: string, nextStatus: OrderRecord['status']) => {
    onUpdateOrders(orders.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o)));
    showNotice('ok', `অর্ডার #${orderId} আপডেট হয়েছে`);
  };

  const handleDeleteOrder = (orderId: string) => {
    onUpdateOrders(orders.filter((o) => o.id !== orderId));
    setConfirmDeleteId(null);
    showNotice('ok', `অর্ডার #${orderId} মুছে ফেলা হয়েছে`);
  };

  const handleSaveQuickEdit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = productTitle.trim();
    if (!cleanTitle) {
      showNotice('err', 'পণ্যের নাম লিখুন');
      return;
    }
    const nextReg = Math.max(0, parseInt(regularPrice, 10) || 0);
    const nextOffer = Math.max(0, parseInt(offerPrice, 10) || nextReg);
    onUpdatePageData({
      ...pageData,
      productTitle: cleanTitle,
      regularPrice: nextReg,
      offerPrice: nextOffer,
      insideDhakaCharge: Math.max(0, parseInt(insideDhaka, 10) || 0),
      outsideDhakaCharge: Math.max(0, parseInt(outsideDhaka, 10) || 0),
      whatsappNumber: whatsappNumber.trim(),
      templateId,
    });
    showNotice('ok', 'পেজের তথ্য সেভ হয়েছে');
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      showNotice('ok', 'লিংক কপি হয়েছে');
      window.setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      showNotice('err', 'লিংক কপি করা যায়নি');
    }
  };

  const handlePushRequestToGitHub = async (reqItem: LivePublishRequest) => {
    setPushingRequestId(reqItem.id);
    try {
      const res = await fetch('/api/github/push-landing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug: reqItem.customSlug,
          productTitle: reqItem.productTitle,
          clientName: reqItem.clientName,
          htmlContent: reqItem.htmlContent,
          pageData: reqItem.pageData,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        showNotice('err', payload.error || 'GitHub-এ পুশ করা সম্ভব হয়নি');
        return;
      }
      if (onUpdateLiveRequests) {
        onUpdateLiveRequests(
          liveRequests.map((item) =>
            item.id === reqItem.id
              ? {
                  ...item,
                  status: 'pushed_github',
                  githubUrl: payload.fileUrl,
                  liveUrl: payload.liveUrl,
                  filePath: payload.filePath,
                }
              : item
          )
        );
      }
      showNotice('ok', `GitHub-এ পুশ সম্পন্ন (${payload.filePath})`);
    } catch {
      showNotice('err', 'সার্ভারের সাথে সংযোগ হয়নি');
    } finally {
      setPushingRequestId(null);
    }
  };

  const formatPhoneForWa = (raw: string) => {
    const digits = raw.replace(/\D/g, '');
    if (digits.startsWith('88')) return digits;
    if (digits.startsWith('0')) return `88${digits}`;
    return digits;
  };

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] text-[#0F172A] overflow-x-hidden">
      {/* Compact Sticky Top Bar with Blueprint Accent */}
      <header className="sticky top-0 z-30 bg-white border-b-[1.5px] border-[#0F172A]">
        <div className="h-[4px] w-full bg-[#1D56DB]" />
        <div className="max-w-[780px] mx-auto px-3 sm:px-5 h-[58px] flex items-center gap-2">
          <button
            type="button"
            onClick={onExitToMainSite}
            className="h-9 px-2.5 sm:px-3 border-[1.5px] border-[#0F172A] rounded-[2px] bg-white hover:bg-[#0F172A] hover:text-white text-[12.5px] font-bold flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">ফিরে যান</span>
          </button>

          <div className="flex-1 min-w-0 px-1">
            <span className="font-mono text-[10px] font-bold tracking-[0.08em] text-[#1D56DB] block leading-none mb-0.5">
              ADMIN // PANEL
            </span>
            <h1 className="text-[15px] sm:text-[16px] font-black leading-tight truncate text-[#0F172A]">
              {pageData.productTitle || 'অ্যাডমিন প্যানেল'}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => downloadSingleHtmlFile(pageData)}
            title="HTML ডাউনলোড"
            className="h-9 px-2.5 border-[1.5px] border-[#0F172A] rounded-[2px] bg-white hover:bg-[#0F172A] hover:text-white text-[12px] font-bold flex items-center gap-1 shrink-0 cursor-pointer transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">HTML</span>
          </button>

          <button
            type="button"
            onClick={onViewLivePage}
            className="h-9 px-3 border-[1.5px] border-[#1D56DB] rounded-[2px] bg-[#1D56DB] hover:bg-[#0F172A] hover:border-[#0F172A] text-white text-[12px] font-bold flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>লাইভ পেজ</span>
          </button>
        </div>
      </header>

      {/* Main Centered Container */}
      <main className="max-w-[780px] mx-auto px-3 sm:px-5 py-4 sm:py-6 space-y-4">
        {/* Inline Toast Notice */}
        {notice && (
          <div
            className={`px-3 py-2.5 border-[1.5px] rounded-[2px] text-xs sm:text-sm font-bold flex items-center gap-2 ${
              notice.type === 'ok'
                ? 'bg-[#EFF6FF] border-[#1D56DB] text-[#1D56DB]'
                : 'bg-[#FEF2F2] border-[#DC2626] text-[#DC2626]'
            }`}
          >
            {notice.type === 'ok' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span className="flex-1 min-w-0">{notice.text}</span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="p-0.5 cursor-pointer"
              aria-label="বন্ধ করুন"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* 3-Stat Summary Strip */}
        <section className="grid grid-cols-3 bg-white border-[1.5px] border-[#0F172A] rounded-[2px] divide-x divide-[#0F172A]">
          <div className="px-3 py-3 sm:py-3.5">
            <p className="text-[11.5px] font-bold text-[#475569]">মোট অর্ডার</p>
            <p className="text-xl sm:text-2xl font-black tracking-tight mt-0.5 text-[#0F172A]">
              {orders.length}
            </p>
          </div>
          <div className="px-3 py-3 sm:py-3.5">
            <p className="text-[11.5px] font-bold text-[#475569]">পেন্ডিং</p>
            <p className="text-xl sm:text-2xl font-black tracking-tight text-amber-700 mt-0.5">
              {pendingCount}
            </p>
          </div>
          <div className="px-3 py-3 sm:py-3.5">
            <p className="text-[11.5px] font-bold text-[#475569]">মোট বিক্রি</p>
            <p className="text-lg sm:text-2xl font-black tracking-tight text-[#1D56DB] mt-0.5 truncate">
              ৳{totalRevenue.toLocaleString('en-US')}
            </p>
          </div>
        </section>

        {/* Simple Segmented Tabs */}
        <nav
          aria-label="অ্যাডমিন ট্যাব"
          className={`grid ${hasRequests ? 'grid-cols-3' : 'grid-cols-2'} border-[1.5px] border-[#0F172A] rounded-[2px] bg-white overflow-hidden`}
        >
          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`min-h-[44px] px-3 text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1.5 cursor-pointer transition-colors border-r border-[#0F172A] ${
              activeTab === 'orders'
                ? 'bg-[#1D56DB] text-white'
                : 'bg-white text-[#0F172A] hover:bg-[#F8FAFC]'
            }`}
          >
            <span>অর্ডার</span>
            {pendingCount > 0 && (
              <span
                className={`text-[10px] font-black px-1.5 py-0.5 rounded-[2px] ${
                  activeTab === 'orders'
                    ? 'bg-white text-[#1D56DB]'
                    : 'bg-amber-100 text-amber-800 border border-amber-400'
                }`}
              >
                {pendingCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('edit')}
            className={`min-h-[44px] px-3 text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              hasRequests ? 'border-r border-[#0F172A]' : ''
            } ${
              activeTab === 'edit'
                ? 'bg-[#1D56DB] text-white'
                : 'bg-white text-[#0F172A] hover:bg-[#F8FAFC]'
            }`}
          >
            <span>পেজ ও দাম</span>
          </button>

          {hasRequests && (
            <button
              type="button"
              onClick={() => setActiveTab('requests')}
              className={`min-h-[44px] px-3 text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                activeTab === 'requests'
                  ? 'bg-[#1D56DB] text-white'
                  : 'bg-white text-[#0F172A] hover:bg-[#F8FAFC]'
              }`}
            >
              <span>রিকোয়েস্ট</span>
              {pendingRequestsCount > 0 && (
                <span
                  className={`text-[10px] font-black px-1.5 py-0.5 rounded-[2px] ${
                    activeTab === 'requests'
                      ? 'bg-white text-[#1D56DB]'
                      : 'bg-rose-100 text-rose-800 border border-rose-400'
                  }`}
                >
                  {pendingRequestsCount}
                </span>
              )}
            </button>
          )}
        </nav>

        {/* TAB 1: ORDERS */}
        {activeTab === 'orders' && (
          <section className="space-y-3">
            {/* Search & Status Filter */}
            <div className="bg-white border border-[#111827] rounded-[2px] p-3 space-y-2.5">
              <div className="relative">
                <Search className="w-4 h-4 text-[var(--form-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="নাম, ফোন বা অর্ডার আইডি দিয়ে খুঁজুন..."
                  className={`${FORM_INPUT_CLS} pl-10`}
                />
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                {FILTER_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setStatusFilter(opt.id)}
                    className={`min-h-[34px] px-3 text-xs font-bold border rounded-[2px] shrink-0 cursor-pointer transition-colors ${
                      statusFilter === opt.id
                        ? 'bg-[#111827] text-white border-[#111827]'
                        : 'bg-white text-[#111827] border-[#D1D5DB] hover:border-[#111827]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Order List */}
            {filteredOrders.length === 0 ? (
              <div className="bg-white border border-[#111827] rounded-[2px] px-4 py-12 text-center space-y-3">
                <div className="w-11 h-11 mx-auto border border-[#111827] rounded-[2px] bg-[#F3F4F6] flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-[#4B5563]" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-extrabold">
                    {orders.length === 0
                      ? 'এখনো কোনো অর্ডার আসেনি'
                      : 'খুঁজে পাওয়া যায়নি'}
                  </p>
                  <p className="text-xs text-[#4B5563]">
                    {orders.length === 0
                      ? 'লাইভ পেজ থেকে কাস্টমার অর্ডার করলে এখানে দেখা যাবে।'
                      : 'অন্য নাম, ফোন বা ফিল্টার দিয়ে চেষ্টা করুন।'}
                  </p>
                </div>
                {orders.length === 0 && (
                  <button
                    type="button"
                    onClick={onViewLivePage}
                    className="min-h-[42px] px-4 border-[1.5px] border-[#0F172A] rounded-[2px] bg-[#1D56DB] hover:bg-[#1746B5] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>লাইভ পেজ দেখুন</span>
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredOrders.map((order) => {
                  const statusInfo = STATUS_META[order.status];
                  const waNumber = formatPhoneForWa(order.customerPhone);
                  return (
                    <article
                      key={order.id}
                      className="bg-white border border-[#111827] rounded-[2px] overflow-hidden"
                    >
                      {/* Top row */}
                      <div className="px-3.5 py-2.5 bg-[#F9FAFB] border-b border-[#E5E7EB] flex items-center justify-between gap-2">
                        <div className="min-w-0 flex items-center gap-2">
                          <span className="text-xs font-black">#{order.id}</span>
                          <span className="text-[11px] font-bold px-1.5 py-0.5 border border-[#D1D5DB] bg-white rounded-[2px]">
                            {PAYMENT_LABEL[order.paymentMethod]}
                          </span>
                          <span className="text-[11px] text-[#6B7280] truncate hidden sm:inline">
                            {order.createdAt}
                          </span>
                        </div>
                        <span className="text-sm font-black text-[#111827] shrink-0">
                          ৳{order.grandTotal.toLocaleString('en-US')}
                        </span>
                      </div>

                      {/* Body */}
                      <div className="p-3.5 space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-sm font-extrabold truncate">{order.customerName}</p>
                            <p className="text-xs text-[#4B5563] mt-0.5 leading-relaxed">
                              {order.customerAddress}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <a
                              href={`tel:${order.customerPhone}`}
                              title="কল করুন"
                              className="w-10 h-10 border border-[#111827] rounded-[2px] bg-white hover:bg-[#F3F4F6] flex items-center justify-center text-[#111827]"
                            >
                              <Phone className="w-4 h-4" />
                            </a>
                            <a
                              href={`https://wa.me/${waNumber}`}
                              target="_blank"
                              rel="noreferrer"
                              title="WhatsApp"
                              className="w-10 h-10 border border-emerald-700 rounded-[2px] bg-emerald-50 hover:bg-emerald-100 flex items-center justify-center text-emerald-800"
                            >
                              <MessageCircle className="w-4 h-4" />
                            </a>
                          </div>
                        </div>

                        <div className="text-xs bg-[#F9FAFB] border border-[#E5E7EB] rounded-[2px] px-2.5 py-2 flex flex-wrap items-center justify-between gap-1.5">
                          <span className="font-semibold text-[#111827]">
                            {order.packageTitle} × {order.quantity}
                          </span>
                          <span className="text-[#4B5563]">
                            {order.deliveryArea === 'inside' ? 'ঢাকার ভিতরে' : 'ঢাকার বাইরে'} · ডেলিভারি ৳{order.deliveryFee}
                          </span>
                        </div>

                        {order.notes && (
                          <p className="text-xs text-[#4B5563] italic">নোট: {order.notes}</p>
                        )}

                        {/* Actions */}
                        <div className="pt-1 flex items-center gap-2">
                          <select
                            aria-label="অর্ডার স্ট্যাটাস"
                            value={order.status}
                            onChange={(e) =>
                              handleStatusChange(
                                order.id,
                                e.target.value as OrderRecord['status']
                              )
                            }
                            className={`flex-1 min-w-0 min-h-[40px] px-2.5 text-xs font-bold border rounded-[2px] cursor-pointer focus:outline-none ${statusInfo.cls}`}
                          >
                            <option value="pending">পেন্ডিং</option>
                            <option value="confirmed">কনফার্মড</option>
                            <option value="processing">প্রসেসিং</option>
                            <option value="shipped">শিপ্ড</option>
                            <option value="delivered">ডেলিভার্ড</option>
                            <option value="cancelled">বাতিল</option>
                          </select>

                          <button
                            type="button"
                            onClick={() => setInvoiceOrder(order)}
                            title="ইনভয়েস"
                            className="min-h-[40px] px-3 border border-[#111827] rounded-[2px] bg-white hover:bg-[#F3F4F6] text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer"
                          >
                            <Printer className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">ইনভয়েস</span>
                          </button>

                          {confirmDeleteId === order.id ? (
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => handleDeleteOrder(order.id)}
                                className="min-h-[40px] px-2.5 border border-rose-700 bg-rose-600 text-white text-xs font-bold rounded-[2px] cursor-pointer"
                              >
                                মুছুন
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="min-h-[40px] px-2 border border-[#111827] bg-white text-xs font-bold rounded-[2px] cursor-pointer"
                                aria-label="বাতিল"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(order.id)}
                              title="মুছে ফেলুন"
                              className="w-10 h-10 border border-[#D1D5DB] hover:border-rose-600 hover:text-rose-700 rounded-[2px] bg-white flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* TAB 2: QUICK PAGE & PRICE EDIT */}
        {activeTab === 'edit' && (
          <section className="space-y-4">
            <form
              onSubmit={handleSaveQuickEdit}
              className={`${FORM_PANEL_CLS} space-y-5`}
            >
              <FormSectionHeader
                index="০১"
                title="পেজ ও মূল্য আপডেট"
              />

              <FormField
                id="quick-edit-product-title"
                label="পণ্যের নাম"
                required
              >
                <input
                  id="quick-edit-product-title"
                  type="text"
                  required
                  value={productTitle}
                  onChange={(e) => setProductTitle(e.target.value)}
                  className={FORM_INPUT_CLS}
                />
              </FormField>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  id="quick-edit-regular-price"
                  label="নিয়মিত দাম (৳)"
                >
                  <input
                    id="quick-edit-regular-price"
                    type="number"
                    min="0"
                    value={regularPrice}
                    onChange={(e) => setRegularPrice(e.target.value)}
                    className={FORM_INPUT_CLS}
                  />
                </FormField>
                <FormField
                  id="quick-edit-offer-price"
                  label="অফার দাম (৳)"
                  required
                >
                  <input
                    id="quick-edit-offer-price"
                    type="number"
                    min="0"
                    required
                    value={offerPrice}
                    onChange={(e) => setOfferPrice(e.target.value)}
                    className={`${FORM_INPUT_CLS} font-bold`}
                  />
                </FormField>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  id="quick-edit-inside-dhaka"
                  label="ডেলিভারি: ঢাকার ভিতরে (৳)"
                >
                  <input
                    id="quick-edit-inside-dhaka"
                    type="number"
                    min="0"
                    value={insideDhaka}
                    onChange={(e) => setInsideDhaka(e.target.value)}
                    className={FORM_INPUT_CLS}
                  />
                </FormField>
                <FormField
                  id="quick-edit-outside-dhaka"
                  label="ডেলিভারি: ঢাকার বাইরে (৳)"
                >
                  <input
                    id="quick-edit-outside-dhaka"
                    type="number"
                    min="0"
                    value={outsideDhaka}
                    onChange={(e) => setOutsideDhaka(e.target.value)}
                    className={FORM_INPUT_CLS}
                  />
                </FormField>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  id="quick-edit-whatsapp"
                  label="WhatsApp / ফোন নম্বর"
                  required
                >
                  <input
                    id="quick-edit-whatsapp"
                    type="tel"
                    required
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    className={FORM_INPUT_CLS}
                  />
                </FormField>
                <FormField
                  id="quick-edit-template"
                  label="পেজ ডিজাইন"
                >
                  <select
                    id="quick-edit-template"
                    value={templateId}
                    onChange={(e) => setTemplateId(e.target.value as LandingTemplateId)}
                    className={FORM_SELECT_CLS}
                  >
                    {LANDING_TEMPLATES.map((tpl) => (
                      <option key={tpl.id} value={tpl.id}>
                        {tpl.name}
                      </option>
                    ))}
                  </select>
                </FormField>
              </div>

              <FormActionBar
                right={
                  <button
                    type="submit"
                    className={`${FORM_PRIMARY_BTN_CLS} w-full sm:w-auto min-w-[160px]`}
                  >
                    <Save className="w-4 h-4" />
                    <span>সেভ করুন</span>
                  </button>
                }
              />
            </form>

            {/* Quick Export & Share */}
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={handleCopyLink}
                className="min-h-[44px] px-2 border border-[#111827] rounded-[2px] bg-white hover:bg-[#F3F4F6] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedLink ? 'কপি হয়েছে' : 'লিংক কপি'}</span>
              </button>
              <button
                type="button"
                onClick={() => downloadSingleHtmlFile(pageData)}
                className="min-h-[44px] px-2 border border-[#111827] rounded-[2px] bg-white hover:bg-[#F3F4F6] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>HTML</span>
              </button>
              <button
                type="button"
                onClick={() => downloadWebsiteZipPackage(pageData)}
                className="min-h-[44px] px-2 border border-[#111827] rounded-[2px] bg-white hover:bg-[#F3F4F6] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <FileArchive className="w-3.5 h-3.5" />
                <span>ZIP</span>
              </button>
            </div>
          </section>
        )}

        {/* TAB 3: REQUESTS (only shown when live/plan requests exist) */}
        {activeTab === 'requests' && hasRequests && (
          <section className="space-y-3">
            {planRequests.map((req) => (
              <div
                key={req.id}
                className="bg-white border border-[#111827] rounded-[2px] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0 space-y-0.5">
                  <p className="text-sm font-extrabold">
                    {req.clientName} · {req.requestedPlan === 'permanent' ? 'পার্মানেন্ট' : 'মাসিক'} (৳{req.amount})
                  </p>
                  <p className="text-xs text-[#4B5563]">
                    {req.clientPhone} · {req.paymentMethod.toUpperCase()} TrxID: {req.trxId}
                  </p>
                </div>
                {req.status === 'approved' ? (
                  <span className="text-xs font-bold px-2.5 py-1.5 border border-emerald-500 bg-emerald-50 text-emerald-800 rounded-[2px] shrink-0 self-start sm:self-center">
                    অ্যাপ্রুভড
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onApprovePlanRequest?.(req.id)}
                    className="min-h-[40px] px-3.5 border-[1.5px] border-[#0F172A] rounded-[2px] bg-[#1D56DB] hover:bg-[#1746B5] text-white text-xs font-bold shrink-0 cursor-pointer transition-colors"
                  >
                    অ্যাপ্রুভ করুন
                  </button>
                )}
              </div>
            ))}

            {liveRequests.map((reqItem) => (
              <div
                key={reqItem.id}
                className="bg-white border border-[#111827] rounded-[2px] p-3.5 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-sm font-extrabold truncate">
                      {reqItem.productTitle}
                      {reqItem.brandName ? ` · ${reqItem.brandName}` : ''}
                    </p>
                    <p className="text-xs text-[#4B5563]">
                      {reqItem.clientName} · {reqItem.clientPhone} · /{reqItem.customSlug}
                    </p>
                    {(reqItem.selectedPlan || reqItem.paymentMethod || reqItem.domainPreference) && (
                      <p className="text-[11.5px] font-bold text-[#0F172A] pt-0.5">
                        {reqItem.selectedPlan === 'permanent'
                          ? `পার্মানেন্ট (৳${reqItem.planAmount ?? 199})`
                          : reqItem.selectedPlan === 'monthly'
                          ? `মাসিক (৳${reqItem.planAmount ?? 49})`
                          : ''}
                        {reqItem.paymentMethod && (
                          <span className={reqItem.paymentMethod === 'later' ? 'text-amber-800' : 'text-[#1D56DB]'}>
                            {reqItem.selectedPlan ? ' · ' : ''}
                            {reqItem.paymentMethod === 'later'
                              ? 'পেমেন্ট বাকি'
                              : `${reqItem.paymentMethod === 'bkash' ? 'বিকাশ' : 'নগদ'}${reqItem.paymentTrxId ? ` (${reqItem.paymentTrxId})` : ''}`}
                          </span>
                        )}
                        {reqItem.domainPreference ? ` · ডোমেইন: ${reqItem.domainPreference}` : ''}
                      </p>
                    )}
                    {(reqItem.pixelId || reqItem.facebookPageUrl || reqItem.note) && (
                      <p className="text-[11px] text-[#475569] leading-snug">
                        {reqItem.pixelId ? `Pixel: ${reqItem.pixelId}` : ''}
                        {reqItem.pixelId && (reqItem.facebookPageUrl || reqItem.note) ? ' · ' : ''}
                        {reqItem.facebookPageUrl ? `FB: ${reqItem.facebookPageUrl}` : ''}
                        {reqItem.facebookPageUrl && reqItem.note ? ' · ' : ''}
                        {reqItem.note || ''}
                      </p>
                    )}
                  </div>
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 border rounded-[2px] shrink-0 ${
                      reqItem.status === 'pushed_github'
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-400'
                        : 'bg-amber-50 text-amber-800 border-amber-400'
                    }`}
                  >
                    {reqItem.status === 'pushed_github' ? 'পুশ হয়েছে' : 'পেন্ডিং'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={pushingRequestId === reqItem.id}
                    onClick={() => handlePushRequestToGitHub(reqItem)}
                    className="min-h-[40px] px-3 border border-[#111827] rounded-[2px] bg-[#111827] hover:bg-[#1F2937] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                  >
                    {pushingRequestId === reqItem.id ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <GitBranch className="w-3.5 h-3.5" />
                    )}
                    <span>{reqItem.status === 'pushed_github' ? 'আবার পুশ' : 'GitHub পুশ'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadSingleHtmlFile(reqItem.pageData)}
                    className="min-h-[40px] px-3 border border-[#111827] rounded-[2px] bg-white hover:bg-[#F3F4F6] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>HTML</span>
                  </button>
                </div>
              </div>
            ))}
          </section>
        )}
      </main>

      {/* Compact Printable Invoice Modal */}
      {invoiceOrder && (
        <div
          className="fixed inset-0 z-50 bg-black/40 p-3 flex items-center justify-center"
          onClick={() => setInvoiceOrder(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[420px] bg-white border border-[#111827] rounded-[2px] p-5 space-y-4"
          >
            <div className="flex items-start justify-between border-b border-[#111827] pb-3">
              <div>
                <h2 className="text-base font-black">অর্ডার ইনভয়েস</h2>
                <p className="text-xs text-[#4B5563]">#{invoiceOrder.id} · {invoiceOrder.createdAt}</p>
              </div>
              <button
                type="button"
                onClick={() => setInvoiceOrder(null)}
                className="p-1 border border-[#111827] rounded-[2px] cursor-pointer print:hidden"
                aria-label="বন্ধ করুন"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="text-xs space-y-1">
              <p className="font-extrabold text-sm">{invoiceOrder.customerName}</p>
              <p>{invoiceOrder.customerPhone}</p>
              <p className="text-[#4B5563]">{invoiceOrder.customerAddress}</p>
            </div>

            <div className="border-t border-b border-[#E5E7EB] py-3 space-y-1.5 text-xs">
              <div className="flex justify-between gap-2">
                <span>{invoiceOrder.packageTitle} × {invoiceOrder.quantity}</span>
                <span className="font-bold">৳{(invoiceOrder.packagePrice * invoiceOrder.quantity).toLocaleString('en-US')}</span>
              </div>
              <div className="flex justify-between gap-2 text-[#4B5563]">
                <span>ডেলিভারি ({invoiceOrder.deliveryArea === 'inside' ? 'ঢাকার ভিতরে' : 'ঢাকার বাইরে'})</span>
                <span>৳{invoiceOrder.deliveryFee}</span>
              </div>
              <div className="flex justify-between gap-2 pt-1.5 border-t border-[#111827] text-sm font-black">
                <span>সর্বমোট ({PAYMENT_LABEL[invoiceOrder.paymentMethod]})</span>
                <span>৳{invoiceOrder.grandTotal.toLocaleString('en-US')}</span>
              </div>
            </div>

            <div className="flex gap-2 print:hidden">
              <button
                type="button"
                onClick={() => window.print()}
                className="flex-1 min-h-[42px] border border-[#111827] rounded-[2px] bg-[#111827] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>প্রিন্ট করুন</span>
              </button>
              <button
                type="button"
                onClick={() => setInvoiceOrder(null)}
                className="min-h-[42px] px-4 border border-[#111827] rounded-[2px] bg-white text-xs font-bold cursor-pointer"
              >
                বন্ধ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
