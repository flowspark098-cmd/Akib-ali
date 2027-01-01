import React, { useState, useEffect, useCallback } from 'react';
import type { User } from '@supabase/supabase-js';
import {
  ArrowLeft,
  ShieldCheck,
  MessageCircle,
  GitBranch,
  Download,
  Trash2,
  Send,
  Loader2,
  Save,
  CheckCircle2,
  AlertCircle,
  X,
  Lock,
  LogIn,
  Search,
  Users,
  FileText,
  ShoppingBag,
  Activity,
  Eye,
  ChevronDown,
  Phone,
  ExternalLink,
  Copy,
} from 'lucide-react';
import {
  LandingPageData,
  SavedLandingPageRecord,
} from './GeneratedEcommerceLandingPage';
import { EditableTemplateCanvas } from './EditableTemplateCanvas';
import { LandingTemplateId, getTemplateMeta } from '../data/landingTemplates';
import type { LivePublishRequest } from './LandingPageAdminPanel';
import type { LiveChatThread } from './LiveChatPage';
import { PlanUpgradeRequest } from '../utils/subscriptionState';
import {
  downloadSingleHtmlFile,
  generateFullLandingPageHtml,
} from '../utils/exportLandingPageHtml';
import {
  FormField,
  FormSectionHeader,
  FormCharCounter,
  FormActionBar,
  FORM_PANEL_CLS,
  FORM_SUBPANEL_CLS,
  FORM_INPUT_CLS,
  FORM_PRIMARY_BTN_CLS,
} from './FormPrimitives';
import {
  DEFAULT_OWNER_EMAIL,
  OwnerSiteSettings,
  isOwnerEmail,
} from '../utils/siteSettings';

type OwnerTab =
  | 'chat'
  | 'requests'
  | 'plans'
  | 'settings'
  | 'users'
  | 'pages'
  | 'orders'
  | 'system';

interface LoggedUserRecord {
  id: string;
  email: string;
  name: string;
  provider: string;
  loginCount: number;
  firstLoginAt: string;
  lastLoginAt: string;
}

interface CreatedPageRecord {
  id: string;
  productTitle: string;
  templateId: string;
  price: number;
  regularPrice?: number;
  offerPrice?: number;
  brandName?: string;
  whatsappNumber?: string;
  customSlug?: string;
  creatorName: string;
  creatorEmail: string;
  createdAt: string;
  pageData?: LandingPageData;
}

function buildPreviewData(record: CreatedPageRecord): LandingPageData {
  if (record.pageData && record.pageData.productTitle) {
    return record.pageData;
  }
  return {
    templateId: (record.templateId as LandingTemplateId) || 'template-1',
    productTitle: record.productTitle,
    brandName: record.brandName || record.creatorName || 'Store',
    regularPrice: record.regularPrice || record.price || 0,
    offerPrice: record.offerPrice || record.price || 0,
    whatsappNumber: record.whatsappNumber || '',
    customSlug: record.customSlug || '',
    insideDhakaCharge: 70,
    outsideDhakaCharge: 120,
    paymentMethods: { bkash: true, nagad: true, cod: true },
    productImages: [],
  };
}

interface PlatformOrderLog {
  id: string;
  orderId: string;
  productTitle: string;
  customerName: string;
  customerPhone: string;
  grandTotal: number;
  paymentMethod: string;
  status: string;
  createdAt: string;
}

interface SystemHealthInfo {
  hasSupabase: boolean;
  hasGemini: boolean;
  hasGithub: boolean;
  hasPhotos: boolean;
  ownerEmail: string;
  totalUsers: number;
  totalPages: number;
  totalOrders: number;
  totalChats: number;
  serverTime: string;
}

function formatShortDate(iso?: string): string {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleString('bn-BD', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

interface OwnerAdminPanelProps {
  authUser: User | null;
  accessToken: string | null;
  siteSettings: OwnerSiteSettings;
  onUpdateSiteSettings: (settings: OwnerSiteSettings) => void;
  liveRequests: LivePublishRequest[];
  onUpdateLiveRequests: (requests: LivePublishRequest[]) => void;
  planRequests: PlanUpgradeRequest[];
  onApprovePlanRequest: (reqId: string) => void;
  onDeletePlanRequest: (reqId: string) => void;
  totalOrdersCount: number;
  onBackHome: () => void;
  onOpenLogin: () => void;
}

export const OwnerAdminPanel: React.FC<OwnerAdminPanelProps> = ({
  authUser,
  accessToken,
  siteSettings,
  onUpdateSiteSettings,
  liveRequests,
  onUpdateLiveRequests,
  planRequests,
  onApprovePlanRequest,
  onDeletePlanRequest,
  totalOrdersCount,
  onBackHome,
  onOpenLogin,
}) => {
  const isOwner = isOwnerEmail(authUser?.email) && Boolean(accessToken);

  const [activeTab, setActiveTab] = useState<OwnerTab>('chat');
  const [notice, setNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Live chat inbox state
  const [threads, setThreads] = useState<LiveChatThread[]>([]);
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(null);
  const [replyDraft, setReplyDraft] = useState('');
  const [isSendingReply, setIsSendingReply] = useState(false);
  const [confirmDeleteThreadId, setConfirmDeleteThreadId] = useState<string | null>(null);

  // Live publish requests state
  const [pushingId, setPushingId] = useState<string | null>(null);

  // Site settings form state
  const [hotline, setHotline] = useState(siteSettings.hotline);
  const [paymentNumber, setPaymentNumber] = useState(siteSettings.paymentNumber);
  const [monthlyPrice, setMonthlyPrice] = useState(String(siteSettings.monthlyPrice));
  const [permanentPrice, setPermanentPrice] = useState(String(siteSettings.permanentPrice));
  const [announcement, setAnnouncement] = useState(siteSettings.announcement);
  const [allowNewPages, setAllowNewPages] = useState(siteSettings.allowNewPages);
  const [maintenanceMode, setMaintenanceMode] = useState(siteSettings.maintenanceMode);
  const [isSavingSettings, setIsSavingSettings] = useState(false);

  // Activity tracking & system health state
  const [loggedUsers, setLoggedUsers] = useState<LoggedUserRecord[]>([]);
  const [createdPages, setCreatedPages] = useState<CreatedPageRecord[]>([]);
  const [platformOrders, setPlatformOrders] = useState<PlatformOrderLog[]>([]);
  const [systemHealth, setSystemHealth] = useState<SystemHealthInfo | null>(null);
  const [activitySearch, setActivitySearch] = useState('');
  const [isBackingUp, setIsBackingUp] = useState(false);
  const [previewPage, setPreviewPage] = useState<CreatedPageRecord | null>(null);
  const [expandedPageId, setExpandedPageId] = useState<string | null>(null);

  useEffect(() => {
    setHotline(siteSettings.hotline);
    setPaymentNumber(siteSettings.paymentNumber);
    setMonthlyPrice(String(siteSettings.monthlyPrice));
    setPermanentPrice(String(siteSettings.permanentPrice));
    setAnnouncement(siteSettings.announcement);
    setAllowNewPages(siteSettings.allowNewPages);
    setMaintenanceMode(siteSettings.maintenanceMode);
  }, [siteSettings]);

  const showNotice = (type: 'ok' | 'err', text: string) => {
    setNotice({ type, text });
    window.setTimeout(() => {
      setNotice((prev) => (prev?.text === text ? null : prev));
    }, 3500);
  };

  const authHeaders = useCallback(
    (): Record<string, string> =>
      accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
    [accessToken]
  );

  const fetchThreads = useCallback(async () => {
    if (!isOwner || !accessToken) return;
    try {
      const resp = await fetch('/api/live-chat/threads', {
        cache: 'no-store',
        headers: authHeaders(),
      });
      if (!resp.ok) return;
      const data = (await resp.json()) as { threads?: LiveChatThread[] };
      if (Array.isArray(data.threads)) {
        setThreads(data.threads);
      }
    } catch {
      // Silent retry
    }
  }, [isOwner, accessToken, authHeaders]);

  const fetchActivity = useCallback(async () => {
    if (!isOwner || !accessToken) return;
    try {
      const resp = await fetch('/api/owner/activity', {
        cache: 'no-store',
        headers: authHeaders(),
      });
      if (!resp.ok) return;
      const data = (await resp.json()) as {
        users?: LoggedUserRecord[];
        pages?: CreatedPageRecord[];
        orders?: PlatformOrderLog[];
      };
      if (Array.isArray(data.users)) setLoggedUsers(data.users);
      if (Array.isArray(data.pages)) setCreatedPages(data.pages);
      if (Array.isArray(data.orders)) setPlatformOrders(data.orders);
    } catch {
      // Silent retry
    }
  }, [isOwner, accessToken, authHeaders]);

  const fetchHealth = useCallback(async () => {
    if (!isOwner || !accessToken) return;
    try {
      const resp = await fetch('/api/owner/health', {
        cache: 'no-store',
        headers: authHeaders(),
      });
      if (!resp.ok) return;
      const data = (await resp.json()) as { health?: SystemHealthInfo };
      if (data.health) setSystemHealth(data.health);
    } catch {
      // Silent retry
    }
  }, [isOwner, accessToken, authHeaders]);

  useEffect(() => {
    if (!isOwner) return;
    fetchThreads();
    fetchActivity();
    fetchHealth();
    const timer = window.setInterval(() => {
      fetchThreads();
      if (activeTab === 'users' || activeTab === 'pages' || activeTab === 'orders') {
        fetchActivity();
      }
      if (activeTab === 'system') {
        fetchHealth();
      }
    }, activeTab === 'chat' ? 3500 : 12000);
    return () => window.clearInterval(timer);
  }, [isOwner, fetchThreads, fetchActivity, fetchHealth, activeTab]);

  // Access gate screen for unauthorized visitors
  if (!isOwner) {
    return (
      <div className="min-h-screen w-full bg-[#F3F4F6] text-[#111827] flex items-center justify-center p-4">
        <div className="w-full max-w-[400px] bg-white border border-[#111827] rounded-[2px] p-6 text-center space-y-4">
          <div className="w-12 h-12 mx-auto border border-[#111827] rounded-[2px] bg-[#FEF2F2] flex items-center justify-center">
            <Lock className="w-5 h-5 text-rose-700" />
          </div>
          <div className="space-y-1">
            <h1 className="text-base font-extrabold">অ্যাক্সেস সীমাবদ্ধ</h1>
            <p className="text-xs text-[#4B5563] leading-relaxed">
              এই মাস্টার অ্যাডমিন প্যানেলটি শুধুমাত্র নির্ধারিত অ্যাডমিন অ্যাকাউন্ট (
              <span className="font-bold text-[#111827]">{DEFAULT_OWNER_EMAIL}</span>) দিয়ে
              লগইন করলেই খোলা যাবে।
            </p>
          </div>
          <div className="flex flex-col gap-2 pt-1">
            <button
              type="button"
              onClick={onOpenLogin}
              className="w-full min-h-[42px] border border-[#111827] rounded-[2px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>অ্যাডমিন অ্যাকাউন্টে লগইন করুন</span>
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="w-full min-h-[40px] border border-[#111827] rounded-[2px] bg-white hover:bg-[#F3F4F6] text-xs font-bold cursor-pointer"
            >
              হোমে ফিরে যান
            </button>
          </div>
        </div>
      </div>
    );
  }

  const unreadChats = threads.reduce((sum, t) => sum + (t.unreadByAdmin || 0), 0);
  const pendingLiveReqs = liveRequests.filter((r) => r.status === 'pending').length;
  const pendingPlanReqs = planRequests.filter((r) => r.status === 'pending').length;
  const activeThread = threads.find((t) => t.id === selectedThreadId) || null;

  const handleOpenThread = async (threadId: string) => {
    setSelectedThreadId(threadId);
    try {
      await fetch(`/api/live-chat/threads/${encodeURIComponent(threadId)}/read`, {
        method: 'POST',
        headers: authHeaders(),
      });
      setThreads((prev) =>
        prev.map((t) => (t.id === threadId ? { ...t, unreadByAdmin: 0 } : t))
      );
    } catch {
      // Ignore
    }
  };

  const handleDeleteThread = async (threadId: string) => {
    try {
      const resp = await fetch(`/api/live-chat/threads/${encodeURIComponent(threadId)}`, {
        method: 'DELETE',
        headers: authHeaders(),
      });
      if (!resp.ok) {
        showNotice('err', 'চ্যাট মুছে ফেলা যায়নি');
        return;
      }
      setThreads((prev) => prev.filter((t) => t.id !== threadId));
      if (selectedThreadId === threadId) setSelectedThreadId(null);
      setConfirmDeleteThreadId(null);
      showNotice('ok', 'চ্যাট মুছে ফেলা হয়েছে');
    } catch {
      showNotice('err', 'সার্ভারের সাথে সংযোগ হয়নি');
    }
  };

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedThreadId || !replyDraft.trim() || isSendingReply) return;
    setIsSendingReply(true);
    try {
      const resp = await fetch('/api/live-chat/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders(),
        },
        body: JSON.stringify({
          threadId: selectedThreadId,
          sender: 'admin',
          senderName: 'সাপোর্ট টিম',
          text: replyDraft.trim(),
        }),
      });
      const data = (await resp.json()) as { thread?: LiveChatThread; error?: string };
      if (!resp.ok) {
        showNotice('err', data.error || 'রিপ্লাই পাঠানো যায়নি');
        return;
      }
      if (data.thread) {
        setThreads((prev) =>
          prev.map((t) => (t.id === data.thread!.id ? data.thread! : t))
        );
      }
      setReplyDraft('');
    } catch {
      showNotice('err', 'সার্ভারের সাথে সংযোগ হয়নি');
    } finally {
      setIsSendingReply(false);
    }
  };

  const resolveRequestPageData = useCallback(
    (reqItem: LivePublishRequest): LandingPageData | undefined => {
      if (reqItem.pageData && reqItem.pageData.productTitle) {
        return reqItem.pageData;
      }

      const normSlug = (reqItem.customSlug || '').trim().toLowerCase();
      const normTitle = (reqItem.productTitle || '').trim().toLowerCase();

      try {
        const rawSaved = localStorage.getItem('ck_saved_landing_pages_v1');
        if (rawSaved) {
          const parsed = JSON.parse(rawSaved) as SavedLandingPageRecord[];
          if (Array.isArray(parsed)) {
            const matchSaved = parsed.find((item) => {
              const d = item?.data;
              if (!d) return false;
              const s = (d.customSlug || '').trim().toLowerCase();
              const t = (d.productTitle || '').trim().toLowerCase();
              return (normSlug && s === normSlug) || (normTitle && t === normTitle);
            });
            if (matchSaved?.data) return matchSaved.data;
          }
        }
      } catch {
        // Ignore storage read errors
      }

      try {
        const rawActive = localStorage.getItem('ck_landing_builder_clean_v1');
        if (rawActive) {
          const active = JSON.parse(rawActive) as LandingPageData;
          const s = (active.customSlug || '').trim().toLowerCase();
          const t = (active.productTitle || '').trim().toLowerCase();
          if ((normSlug && s === normSlug) || (normTitle && t === normTitle)) {
            return active;
          }
        }
      } catch {
        // Ignore storage read errors
      }

      const matchedPage = createdPages.find((p) => {
        const s = (p.customSlug || '').trim().toLowerCase();
        const t = (p.productTitle || '').trim().toLowerCase();
        return Boolean(p.pageData) && ((normSlug && s === normSlug) || (normTitle && t === normTitle));
      });
      if (matchedPage?.pageData) {
        return matchedPage.pageData;
      }

      return reqItem.pageData;
    },
    [createdPages]
  );

  const handlePushGitHub = async (reqItem: LivePublishRequest) => {
    setPushingId(reqItem.id);
    try {
      const effectivePageData = resolveRequestPageData(reqItem);
      const htmlToSend = effectivePageData
        ? generateFullLandingPageHtml(effectivePageData)
        : reqItem.htmlContent;

      const resp = await fetch('/api/github/push-landing', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders(),
        },
        body: JSON.stringify({
          slug: reqItem.customSlug,
          productTitle: reqItem.productTitle,
          clientName: reqItem.clientName,
          htmlContent: htmlToSend,
          pageData: effectivePageData,
        }),
      });
      const payload = (await resp.json()) as {
        success?: boolean;
        hasPageData?: boolean;
        error?: string;
        fileUrl?: string;
        liveUrl?: string;
        filePath?: string;
      };
      if (!resp.ok || !payload.success) {
        showNotice('err', payload.error || 'GitHub-এ পুশ করা যায়নি');
        return;
      }
      onUpdateLiveRequests(
        liveRequests.map((item) =>
          item.id === reqItem.id
            ? {
                ...item,
                status: 'pushed_github',
                githubUrl: payload.fileUrl,
                liveUrl: payload.liveUrl,
                filePath: payload.filePath,
                ...(effectivePageData ? { pageData: effectivePageData } : {}),
              }
            : item
        )
      );
      showNotice(
        payload.hasPageData === false ? 'err' : 'ok',
        payload.liveUrl
          ? payload.hasPageData === false
            ? 'পুরোনো HTML পুশ হয়েছে (ডিজাইন ডাটা পাওয়া যায়নি) — তৈরি পেজ থেকে লাইভ পুশ দিন।'
            : `হুবহু ডিজাইনসহ লাইভ হয়েছে! লিংক: ${payload.liveUrl}`
          : `GitHub-এ পুশ সম্পন্ন (${payload.filePath})`
      );
    } catch {
      showNotice('err', 'সার্ভারের সাথে সংযোগ হয়নি');
    } finally {
      setPushingId(null);
    }
  };

  const handlePushCreatedPageGitHub = async (p: CreatedPageRecord) => {
    setPushingId(p.id);
    try {
      const dataToPush = buildPreviewData(p);
      const slug =
        (dataToPush.customSlug || p.customSlug || p.productTitle || 'landing-page')
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '') || `site-${Date.now()}`;
      const htmlContent = generateFullLandingPageHtml(dataToPush);

      const resp = await fetch('/api/github/push-landing', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders(),
        },
        body: JSON.stringify({
          slug,
          productTitle: dataToPush.productTitle,
          clientName: p.creatorName,
          htmlContent,
          pageData: dataToPush,
        }),
      });
      const payload = (await resp.json()) as {
        success?: boolean;
        error?: string;
        liveUrl?: string;
        filePath?: string;
      };
      if (!resp.ok || !payload.success) {
        showNotice('err', payload.error || 'GitHub-এ পুশ করা যায়নি');
        return;
      }
      showNotice(
        'ok',
        payload.liveUrl
          ? `পুশ সম্পন্ন! লাইভ লিংক: ${payload.liveUrl}`
          : `GitHub-এ পুশ সম্পন্ন (${payload.filePath})`
      );
    } catch {
      showNotice('err', 'সার্ভারের সাথে সংযোগ হয়নি');
    } finally {
      setPushingId(null);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingSettings(true);
    try {
      const resp = await fetch('/api/owner/site-settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders(),
        },
        body: JSON.stringify({
          hotline: hotline.trim(),
          paymentNumber: paymentNumber.trim(),
          monthlyPrice: Math.max(0, parseInt(monthlyPrice, 10) || 0),
          permanentPrice: Math.max(0, parseInt(permanentPrice, 10) || 0),
          announcement: announcement.trim(),
          allowNewPages,
          maintenanceMode,
        }),
      });
      const data = (await resp.json()) as { settings?: OwnerSiteSettings; error?: string };
      if (!resp.ok || !data.settings) {
        showNotice('err', data.error || 'সেটিংস সেভ করা যায়নি');
        return;
      }
      onUpdateSiteSettings(data.settings);
      showNotice('ok', 'সাইট সেটিংস সেভ হয়েছে');
    } catch {
      showNotice('err', 'সার্ভারের সাথে সংযোগ হয়নি');
    } finally {
      setIsSavingSettings(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#F3F4F6] text-[#111827] overflow-x-hidden">
      {/* Compact Sticky Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-[#111827]">
        <div className="max-w-[820px] mx-auto px-3 sm:px-5 h-14 flex items-center gap-2.5">
          <button
            type="button"
            onClick={onBackHome}
            className="min-h-[38px] px-2.5 sm:px-3 border border-[#111827] rounded-[2px] bg-white hover:bg-[#F3F4F6] text-xs font-bold flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>হোম</span>
          </button>

          <div className="flex-1 min-w-0 flex items-center gap-2">
            <span className="w-7 h-7 border border-[#111827] rounded-[2px] bg-[#2563EB] text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-[15px] font-extrabold leading-tight truncate">
                ওনার অ্যাডমিন
              </h1>
              <p className="text-[10px] sm:text-[11px] text-[#4B5563] truncate">
                {authUser?.email}
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-[820px] mx-auto px-3 sm:px-5 py-4 sm:py-6 space-y-4">
        {/* Inline Notice */}
        {notice && (
          <div
            className={`px-3 py-2.5 border rounded-[2px] text-xs sm:text-sm font-semibold flex items-center gap-2 ${
              notice.type === 'ok'
                ? 'bg-emerald-50 border-emerald-600 text-emerald-900'
                : 'bg-rose-50 border-rose-600 text-rose-900'
            }`}
          >
            {notice.type === 'ok' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span className="flex-1 min-w-0">{notice.text}</span>
            <button type="button" onClick={() => setNotice(null)} className="cursor-pointer">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Compact 4-Stat Strip */}
        <section className="grid grid-cols-2 sm:grid-cols-4 bg-white border border-[#111827] rounded-[2px] divide-x divide-y sm:divide-y-0 divide-[#111827]">
          <div className="px-3 py-3">
            <p className="text-[11px] font-semibold text-[#4B5563]">আনরিড চ্যাট</p>
            <p className="text-xl font-black mt-0.5 text-emerald-700">{unreadChats}</p>
          </div>
          <div className="px-3 py-3">
            <p className="text-[11px] font-semibold text-[#4B5563]">লগইন ইউজার</p>
            <p className="text-xl font-black mt-0.5 text-[#2563EB]">{loggedUsers.length}</p>
          </div>
          <div className="px-3 py-3">
            <p className="text-[11px] font-semibold text-[#4B5563]">তৈরি পেজ</p>
            <p className="text-xl font-black mt-0.5 text-amber-700">{createdPages.length}</p>
          </div>
          <div className="px-3 py-3">
            <p className="text-[11px] font-semibold text-[#4B5563]">মোট অর্ডার</p>
            <p className="text-xl font-black mt-0.5">{Math.max(platformOrders.length, totalOrdersCount)}</p>
          </div>
        </section>

        {/* Simple 4x2 Segmented Switcher (8 compact controls) */}
        <nav
          aria-label="ওনার অ্যাডমিন ট্যাব"
          className="grid grid-cols-4 border border-[#111827] rounded-[2px] bg-white overflow-hidden"
        >
          {(
            [
              { id: 'chat' as const, label: 'চ্যাট', badge: unreadChats },
              { id: 'requests' as const, label: 'রিকোয়েস্ট', badge: pendingLiveReqs },
              { id: 'plans' as const, label: 'প্ল্যান', badge: pendingPlanReqs },
              { id: 'settings' as const, label: 'সাইট', badge: 0 },
              { id: 'users' as const, label: 'ইউজার', badge: loggedUsers.length },
              { id: 'pages' as const, label: 'তৈরি পেজ', badge: createdPages.length },
              { id: 'orders' as const, label: 'অর্ডার লগ', badge: platformOrders.length },
              { id: 'system' as const, label: 'সিস্টেম', badge: 0 },
            ] as const
          ).map((tab, idx) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                setActivitySearch('');
              }}
              className={`min-h-[44px] px-1.5 sm:px-3 text-[11px] sm:text-xs font-extrabold flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                idx % 4 < 3 ? 'border-r border-[#111827]' : ''
              } ${idx < 4 ? 'border-b border-[#111827]' : ''} ${
                activeTab === tab.id
                  ? 'bg-[#2563EB] text-white'
                  : 'bg-white text-[#111827] hover:bg-[#F3F4F6]'
              }`}
            >
              <span className="truncate">{tab.label}</span>
              {tab.badge > 0 && (
                <span
                  className={`text-[10px] font-black px-1 py-0.5 rounded-[2px] shrink-0 ${
                    activeTab === tab.id
                      ? 'bg-white text-[#2563EB]'
                      : 'bg-[#111827] text-white'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* TAB 1: LIVE CHAT INBOX */}
        {activeTab === 'chat' && (
          <section className="space-y-3">
            {activeThread ? (
              <div className="bg-white border border-[#111827] rounded-[2px] overflow-hidden flex flex-col">
                <div className="px-3.5 py-2.5 bg-[#F9FAFB] border-b border-[#111827] flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold truncate">{activeThread.clientName}</p>
                    {activeThread.clientEmail && (
                      <p className="text-[11px] text-[#4B5563] truncate">
                        {activeThread.clientEmail}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {confirmDeleteThreadId === activeThread.id ? (
                      <>
                        <button
                          type="button"
                          onClick={() => handleDeleteThread(activeThread.id)}
                          className="min-h-[34px] px-2.5 border border-rose-700 bg-rose-600 text-white text-xs font-bold rounded-[2px] cursor-pointer"
                        >
                          মুছুন
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteThreadId(null)}
                          className="min-h-[34px] px-2 border border-[#111827] bg-white rounded-[2px] cursor-pointer"
                          aria-label="বাতিল"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteThreadId(activeThread.id)}
                        title="চ্যাট মুছুন"
                        className="w-9 h-8 border border-[#D1D5DB] hover:border-rose-600 hover:text-rose-700 rounded-[2px] bg-white flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedThreadId(null);
                        setConfirmDeleteThreadId(null);
                      }}
                      className="min-h-[34px] px-2.5 border border-[#111827] rounded-[2px] bg-white hover:bg-[#F3F4F6] text-xs font-bold cursor-pointer"
                    >
                      সব চ্যাট
                    </button>
                  </div>
                </div>

                <div className="p-3.5 space-y-2.5 max-h-[400px] overflow-y-auto bg-[#F3F4F6]">
                  {activeThread.messages.map((msg) => {
                    const isAdmin = msg.sender === 'admin';
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${isAdmin ? 'items-end' : 'items-start'}`}
                      >
                        <span className="text-[10px] font-bold text-[#6B7280] mb-0.5">
                          {isAdmin ? 'আপনি' : msg.senderName}
                        </span>
                        <div
                          className={`max-w-[85%] px-3 py-2 border border-[#111827] rounded-[2px] text-xs sm:text-sm leading-relaxed whitespace-pre-wrap break-words ${
                            isAdmin ? 'bg-[#2563EB] text-white' : 'bg-white text-[#111827]'
                          }`}
                        >
                          {msg.text}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <form
                  onSubmit={handleSendReply}
                  className="p-2.5 border-t border-[#111827] bg-white flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={replyDraft}
                    onChange={(e) => setReplyDraft(e.target.value)}
                    placeholder="উত্তর লিখুন..."
                    className="flex-1 min-w-0 min-h-[42px] px-3 border border-[#111827] rounded-[2px] text-sm focus:outline-none focus:border-[#2563EB]"
                  />
                  <button
                    type="submit"
                    disabled={isSendingReply || !replyDraft.trim()}
                    className="min-h-[42px] px-4 border border-[#111827] rounded-[2px] bg-[#2563EB] disabled:bg-[#9CA3AF] text-white text-xs font-extrabold flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    {isSendingReply ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Send className="w-3.5 h-3.5" />
                    )}
                    <span>পাঠান</span>
                  </button>
                </form>
              </div>
            ) : threads.length === 0 ? (
              <div className="bg-white border border-[#111827] rounded-[2px] px-4 py-12 text-center space-y-2">
                <div className="w-11 h-11 mx-auto border border-[#111827] rounded-[2px] bg-[#F3F4F6] flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-[#4B5563]" />
                </div>
                <p className="text-sm font-extrabold">এখনো কোনো চ্যাট আসেনি</p>
                <p className="text-xs text-[#4B5563]">
                  ক্লায়েন্টরা লাইভ চ্যাট পেজে মেসেজ পাঠালে এখানে দেখা যাবে।
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {threads.map((thread) => {
                  const lastMsg = thread.messages[thread.messages.length - 1];
                  return (
                    <button
                      key={thread.id}
                      type="button"
                      onClick={() => handleOpenThread(thread.id)}
                      className="w-full text-left bg-white border border-[#111827] hover:bg-[#F9FAFB] rounded-[2px] p-3.5 flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-extrabold truncate">{thread.clientName}</p>
                        <p className="text-xs text-[#4B5563] truncate mt-0.5">
                          {lastMsg?.text || ''}
                        </p>
                      </div>
                      {thread.unreadByAdmin > 0 && (
                        <span className="px-2 py-0.5 text-[11px] font-black bg-emerald-600 text-white border border-[#111827] rounded-[2px] shrink-0">
                          {thread.unreadByAdmin}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* TAB 2: LIVE PUBLISH REQUESTS */}
        {activeTab === 'requests' && (
          <section className="space-y-3">
            {liveRequests.length === 0 ? (
              <div className="bg-white border border-[#111827] rounded-[2px] px-4 py-12 text-center space-y-1">
                <p className="text-sm font-extrabold">কোনো লাইভ রিকোয়েস্ট নেই</p>
                <p className="text-xs text-[#4B5563]">
                  ক্লায়েন্টরা পেজ পাবলিশের রিকোয়েস্ট পাঠালে এখানে দেখাবে।
                </p>
              </div>
            ) : (
              liveRequests.map((reqItem) => (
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
                                : `${reqItem.paymentMethod === 'bkash' ? 'বিকাশ' : 'নগদ'}${reqItem.paymentSender ? ` ${reqItem.paymentSender}` : ''}${reqItem.paymentTrxId ? ` (${reqItem.paymentTrxId})` : ''}`}
                            </span>
                          )}
                          {reqItem.domainPreference
                            ? ` · ${reqItem.hasDomain === 'yes' ? 'নিজস্ব ডোমেইন' : 'ডোমেইন লাগবে'}: ${reqItem.domainPreference}`
                            : reqItem.hasDomain === 'no'
                            ? ' · ডোমেইন লাগবে'
                            : ''}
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
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-500'
                          : 'bg-amber-50 text-amber-800 border-amber-500'
                      }`}
                    >
                      {reqItem.status === 'pushed_github' ? 'পুশ হয়েছে' : 'পেন্ডিং'}
                    </span>
                  </div>
                  {reqItem.liveUrl && (
                    <div className="bg-emerald-50 border border-emerald-500 rounded-[2px] px-2.5 py-2 flex items-center justify-between gap-2">
                      <a
                        href={reqItem.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11.5px] font-bold text-emerald-900 underline truncate min-w-0 flex items-center gap-1"
                      >
                        <ExternalLink className="w-3 h-3 shrink-0" />
                        <span className="truncate">{reqItem.liveUrl}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard
                            .writeText(reqItem.liveUrl!)
                            .then(() => showNotice('ok', 'লাইভ লিংক কপি হয়েছে'))
                            .catch(() => showNotice('err', 'লিংক কপি করা যায়নি'));
                        }}
                        className="shrink-0 h-7 px-2 border border-emerald-700 bg-white text-emerald-900 text-[10.5px] font-bold rounded-[2px] flex items-center gap-1 cursor-pointer hover:bg-emerald-100"
                      >
                        <Copy className="w-3 h-3" />
                        <span>কপি</span>
                      </button>
                    </div>
                  )}
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={pushingId === reqItem.id}
                      onClick={() => handlePushGitHub(reqItem)}
                      className="min-h-[38px] px-3 border border-[#111827] rounded-[2px] bg-[#111827] hover:bg-[#1F2937] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                    >
                      {pushingId === reqItem.id ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <GitBranch className="w-3.5 h-3.5" />
                      )}
                      <span>{reqItem.status === 'pushed_github' ? 'আবার পুশ' : 'GitHub পুশ'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => downloadSingleHtmlFile(reqItem.pageData)}
                      className="min-h-[38px] px-3 border border-[#111827] rounded-[2px] bg-white hover:bg-[#F3F4F6] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>HTML</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateLiveRequests(liveRequests.filter((r) => r.id !== reqItem.id))
                      }
                      className="min-h-[38px] px-2.5 border border-[#D1D5DB] hover:border-rose-600 hover:text-rose-700 rounded-[2px] bg-white text-xs font-bold ml-auto cursor-pointer"
                      aria-label="মুছে ফেলুন"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </section>
        )}

        {/* TAB 3: PLAN & PAYMENT REQUESTS */}
        {activeTab === 'plans' && (
          <section className="space-y-3">
            {planRequests.length === 0 ? (
              <div className="bg-white border border-[#111827] rounded-[2px] px-4 py-12 text-center space-y-1">
                <p className="text-sm font-extrabold">কোনো প্ল্যান রিকোয়েস্ট নেই</p>
                <p className="text-xs text-[#4B5563]">
                  ক্লায়েন্টরা মাসিক বা পার্মানেন্ট প্ল্যানের পেমেন্ট পাঠালে এখানে দেখাবে।
                </p>
              </div>
            ) : (
              planRequests.map((req) => (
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
                  <div className="flex items-center gap-2 shrink-0">
                    {req.status === 'approved' ? (
                      <span className="text-xs font-bold px-2.5 py-1.5 border border-emerald-500 bg-emerald-50 text-emerald-800 rounded-[2px]">
                        অ্যাপ্রুভড
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          onApprovePlanRequest(req.id);
                          showNotice('ok', `${req.clientName}-এর প্ল্যান অ্যাপ্রুভ হয়েছে`);
                        }}
                        className="min-h-[38px] px-3.5 border border-[#111827] rounded-[2px] bg-[#2563EB] text-white text-xs font-bold cursor-pointer"
                      >
                        অ্যাপ্রুভ করুন
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onDeletePlanRequest(req.id)}
                      className="min-h-[38px] px-2.5 border border-[#D1D5DB] hover:border-rose-600 hover:text-rose-700 rounded-[2px] bg-white cursor-pointer"
                      aria-label="মুছে ফেলুন"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </section>
        )}

        {/* TAB 4: FULL SITE SETTINGS */}
        {activeTab === 'settings' && (
          <section>
            <form
              onSubmit={handleSaveSettings}
              className={`${FORM_PANEL_CLS} space-y-5`}
            >
              <FormSectionHeader
                index="০১"
                title="সাইট সেটিংস"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  id="owner-setting-hotline"
                  label="সাপোর্ট / হটলাইন নম্বর"
                  required
                >
                  <input
                    id="owner-setting-hotline"
                    type="tel"
                    required
                    value={hotline}
                    onChange={(e) => setHotline(e.target.value)}
                    className={FORM_INPUT_CLS}
                  />
                </FormField>
                <FormField
                  id="owner-setting-payment"
                  label="পেমেন্ট নম্বর (bKash / Nagad)"
                  required
                >
                  <input
                    id="owner-setting-payment"
                    type="tel"
                    required
                    value={paymentNumber}
                    onChange={(e) => setPaymentNumber(e.target.value)}
                    className={FORM_INPUT_CLS}
                  />
                </FormField>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  id="owner-setting-monthly"
                  label="মাসিক প্ল্যান দাম (৳)"
                  required
                >
                  <input
                    id="owner-setting-monthly"
                    type="number"
                    min="0"
                    required
                    value={monthlyPrice}
                    onChange={(e) => setMonthlyPrice(e.target.value)}
                    className={FORM_INPUT_CLS}
                  />
                </FormField>
                <FormField
                  id="owner-setting-permanent"
                  label="পার্মানেন্ট প্ল্যান দাম (৳)"
                  required
                >
                  <input
                    id="owner-setting-permanent"
                    type="number"
                    min="0"
                    required
                    value={permanentPrice}
                    onChange={(e) => setPermanentPrice(e.target.value)}
                    className={FORM_INPUT_CLS}
                  />
                </FormField>
              </div>

              <FormField
                id="owner-setting-announcement"
                label="সাইট নোটিশ বার"
                meta={<FormCharCounter current={announcement.length} max={240} />}
              >
                <input
                  id="owner-setting-announcement"
                  type="text"
                  maxLength={240}
                  value={announcement}
                  onChange={(e) => setAnnouncement(e.target.value)}
                  className={FORM_INPUT_CLS}
                />
              </FormField>

              <div className={`${FORM_SUBPANEL_CLS} space-y-3`}>
                <label className="flex items-center justify-between gap-3 cursor-pointer">
                  <p className="text-[14.5px] font-extrabold text-[var(--form-ink)]">
                    নতুন ল্যান্ডিং পেজ তৈরি চালু
                  </p>
                  <input
                    type="checkbox"
                    checked={allowNewPages}
                    onChange={(e) => setAllowNewPages(e.target.checked)}
                    className="w-5 h-5 accent-[var(--form-focus)] shrink-0 cursor-pointer"
                  />
                </label>

                <div className="border-t border-[var(--form-border-soft)]" />

                <label className="flex items-center justify-between gap-3 cursor-pointer">
                  <p className="text-[14.5px] font-extrabold text-[var(--form-ink)]">
                    সাইট মেইনটেন্যান্স মোড
                  </p>
                  <input
                    type="checkbox"
                    checked={maintenanceMode}
                    onChange={(e) => setMaintenanceMode(e.target.checked)}
                    className="w-5 h-5 accent-[var(--form-danger)] shrink-0 cursor-pointer"
                  />
                </label>
              </div>

              <FormActionBar
                right={
                  <button
                    type="submit"
                    disabled={isSavingSettings}
                    className={`${FORM_PRIMARY_BTN_CLS} w-full sm:w-auto min-w-[180px]`}
                  >
                    {isSavingSettings ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Save className="w-4 h-4" />
                    )}
                    <span>সেটিংস সেভ করুন</span>
                  </button>
                }
              />
            </form>
          </section>
        )}

        {/* TAB 5: LOGGED-IN USERS */}
        {activeTab === 'users' && (
          <section className="space-y-3">
            <div className="bg-white border border-[#111827] rounded-[2px] p-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[var(--form-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={activitySearch}
                  onChange={(e) => setActivitySearch(e.target.value)}
                  placeholder="ইউজার নাম বা ইমেইল খুঁজুন..."
                  className={`${FORM_INPUT_CLS} pl-10`}
                />
              </div>
            </div>

            {loggedUsers.filter((u) => {
              const q = activitySearch.trim().toLowerCase();
              return !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
            }).length === 0 ? (
              <div className="bg-white border border-[#111827] rounded-[2px] px-4 py-12 text-center space-y-2">
                <div className="w-11 h-11 mx-auto border border-[#111827] rounded-[2px] bg-[#F3F4F6] flex items-center justify-center">
                  <Users className="w-5 h-5 text-[#4B5563]" />
                </div>
                <p className="text-sm font-extrabold">কোনো লগইন তথ্য নেই</p>
                <p className="text-xs text-[#4B5563]">
                  কেউ লগইন করলেই তার নাম, ইমেইল ও সময় এখানে স্বয়ংক্রিয়ভাবে যুক্ত হবে।
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {loggedUsers
                  .filter((u) => {
                    const q = activitySearch.trim().toLowerCase();
                    return (
                      !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
                    );
                  })
                  .map((u) => (
                    <div
                      key={u.email}
                      className="bg-white border border-[#111827] rounded-[2px] p-3.5 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-extrabold truncate">{u.name}</p>
                        <p className="text-xs text-[#4B5563] truncate">{u.email}</p>
                        <p className="text-[11px] text-[#6B7280] mt-0.5">
                          শেষ লগইন: {formatShortDate(u.lastLoginAt)} · {u.provider}
                        </p>
                      </div>
                      <span className="px-2 py-1 text-[11px] font-black border border-[#111827] bg-[#EFF6FF] text-[#1D4ED8] rounded-[2px] shrink-0">
                        {u.loginCount} বার
                      </span>
                    </div>
                  ))}
              </div>
            )}
          </section>
        )}

        {/* TAB 6: CREATED LANDING PAGES */}
        {activeTab === 'pages' && (
          <section className="space-y-3">
            <div className="bg-white border border-[#111827] rounded-[2px] p-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[var(--form-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={activitySearch}
                  onChange={(e) => setActivitySearch(e.target.value)}
                  placeholder="পণ্যের নাম, তৈরি কারী বা ইমেইল খুঁজুন..."
                  className={`${FORM_INPUT_CLS} pl-10`}
                />
              </div>
            </div>

            {createdPages.filter((p) => {
              const q = activitySearch.trim().toLowerCase();
              return (
                !q ||
                p.productTitle.toLowerCase().includes(q) ||
                p.creatorName.toLowerCase().includes(q) ||
                p.creatorEmail.toLowerCase().includes(q)
              );
            }).length === 0 ? (
              <div className="bg-white border border-[#111827] rounded-[2px] px-4 py-12 text-center space-y-2">
                <div className="w-11 h-11 mx-auto border border-[#111827] rounded-[2px] bg-[#F3F4F6] flex items-center justify-center">
                  <FileText className="w-5 h-5 text-[#4B5563]" />
                </div>
                <p className="text-sm font-extrabold">এখনো কোনো পেজ তৈরি হয়নি</p>
                <p className="text-xs text-[#4B5563]">
                  কেউ ল্যান্ডিং পেজ তৈরি করলেই এখানে তার বিবরণ দেখাবে।
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {createdPages
                  .filter((p) => {
                    const q = activitySearch.trim().toLowerCase();
                    return (
                      !q ||
                      p.productTitle.toLowerCase().includes(q) ||
                      p.creatorName.toLowerCase().includes(q) ||
                      p.creatorEmail.toLowerCase().includes(q) ||
                      (p.whatsappNumber || '').toLowerCase().includes(q) ||
                      (p.brandName || '').toLowerCase().includes(q)
                    );
                  })
                  .map((p) => {
                    const previewData = buildPreviewData(p);
                    const tplMeta = getTemplateMeta(
                      (p.templateId as LandingTemplateId) || 'template-1'
                    );
                    const isExpanded = expandedPageId === p.id;
                    const displayOffer = p.offerPrice ?? p.price;
                    const displayReg = p.regularPrice ?? 0;

                    return (
                      <article
                        key={p.id}
                        className="bg-white border border-[#111827] rounded-[2px] overflow-hidden"
                      >
                        <div className="p-3.5 space-y-2.5">
                          {/* Title & Price */}
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0 flex-1 space-y-0.5">
                              <h3 className="text-sm font-extrabold leading-snug break-words">
                                {p.productTitle}
                              </h3>
                              <p className="text-xs text-[#4B5563]">
                                তৈরি করেছেন:{' '}
                                <span className="font-bold text-[#111827]">{p.creatorName}</span>
                                {p.creatorEmail ? ` (${p.creatorEmail})` : ''}
                              </p>
                            </div>
                            <div className="text-right shrink-0">
                              <p className="text-sm font-black text-[#2563EB]">
                                ৳{displayOffer.toLocaleString('en-US')}
                              </p>
                              {displayReg > displayOffer && (
                                <p className="text-[11px] text-[#6B7280] line-through">
                                  ৳{displayReg.toLocaleString('en-US')}
                                </p>
                              )}
                            </div>
                          </div>

                          {/* Key Info Pills */}
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#374151]">
                            <span className="px-2 py-0.5 border border-[#D1D5DB] bg-[#F9FAFB] rounded-[2px] font-bold">
                              {tplMeta?.name || p.templateId}
                            </span>
                            {p.brandName && (
                              <span className="px-2 py-0.5 border border-[#D1D5DB] bg-[#F9FAFB] rounded-[2px]">
                                {p.brandName}
                              </span>
                            )}
                            {p.whatsappNumber && (
                              <span className="px-2 py-0.5 border border-[#D1D5DB] bg-[#F9FAFB] rounded-[2px] inline-flex items-center gap-1">
                                <Phone className="w-3 h-3" />
                                {p.whatsappNumber}
                              </span>
                            )}
                            <span className="text-[#6B7280]">
                              {formatShortDate(p.createdAt)}
                            </span>
                          </div>

                          {/* Expandable Detailed Info */}
                          {isExpanded && (
                            <div className="border-t border-[#E5E7EB] pt-2.5 grid grid-cols-2 gap-2 text-[11px] bg-[#F9FAFB] -mx-3.5 px-3.5 pb-2.5">
                              <div>
                                <span className="text-[#6B7280] block">ডেলিভারি (ঢাকা ভিতরে/বাইরে)</span>
                                <span className="font-bold text-[#111827]">
                                  ৳{previewData.insideDhakaCharge ?? 70} / ৳{previewData.outsideDhakaCharge ?? 120}
                                </span>
                              </div>
                              <div>
                                <span className="text-[#6B7280] block">পেমেন্ট মাধ্যম</span>
                                <span className="font-bold text-[#111827]">
                                  {[
                                    previewData.paymentMethods?.cod !== false ? 'COD' : null,
                                    previewData.paymentMethods?.bkash !== false ? 'bKash' : null,
                                    previewData.paymentMethods?.nagad !== false ? 'Nagad' : null,
                                  ]
                                    .filter(Boolean)
                                    .join(', ')}
                                </span>
                              </div>
                              {p.customSlug && (
                                <div className="col-span-2">
                                  <span className="text-[#6B7280] block">স্লাগ</span>
                                  <span className="font-bold text-[#111827] break-all">
                                    /{p.customSlug}
                                  </span>
                                </div>
                              )}
                              {previewData.benefitsIntroText && (
                                <div className="col-span-2">
                                  <span className="text-[#6B7280] block">বিবরণ</span>
                                  <span className="text-[#111827] leading-relaxed">
                                    {previewData.benefitsIntroText}
                                  </span>
                                </div>
                              )}
                            </div>
                          )}

                          {/* Actions */}
                          <div className="flex flex-wrap items-center gap-2 pt-0.5">
                            <button
                              type="button"
                              onClick={() => setPreviewPage(p)}
                              className="flex-1 min-w-[110px] min-h-[40px] px-3 border border-[#111827] rounded-[2px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>সাইট দেখুন</span>
                            </button>

                            <button
                              type="button"
                              disabled={pushingId === p.id}
                              onClick={() => handlePushCreatedPageGitHub(p)}
                              className="min-h-[40px] px-3 border border-[#111827] rounded-[2px] bg-[#111827] hover:bg-[#1F2937] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                            >
                              {pushingId === p.id ? (
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              ) : (
                                <GitBranch className="w-3.5 h-3.5" />
                              )}
                              <span>লাইভ পুশ</span>
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                setExpandedPageId((prev) => (prev === p.id ? null : p.id))
                              }
                              className="min-h-[40px] px-3 border border-[#111827] rounded-[2px] bg-white hover:bg-[#F3F4F6] text-xs font-bold flex items-center gap-1 cursor-pointer"
                            >
                              <span>তথ্য</span>
                              <ChevronDown
                                className={`w-3.5 h-3.5 transition-transform ${
                                  isExpanded ? 'rotate-180' : ''
                                }`}
                              />
                            </button>

                            <button
                              type="button"
                              onClick={() => downloadSingleHtmlFile(previewData)}
                              title="HTML ডাউনলোড"
                              className="min-h-[40px] px-3 border border-[#111827] rounded-[2px] bg-white hover:bg-[#F3F4F6] text-xs font-bold flex items-center gap-1 cursor-pointer"
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span className="hidden sm:inline">HTML</span>
                            </button>

                            <button
                              type="button"
                              onClick={async () => {
                                try {
                                  await fetch(`/api/owner/pages/${encodeURIComponent(p.id)}`, {
                                    method: 'DELETE',
                                    headers: authHeaders(),
                                  });
                                  setCreatedPages((prev) => prev.filter((item) => item.id !== p.id));
                                  showNotice('ok', 'পেজ লগ মুছে ফেলা হয়েছে');
                                } catch {
                                  showNotice('err', 'মুছে ফেলা যায়নি');
                                }
                              }}
                              className="w-10 h-10 border border-[#D1D5DB] hover:border-rose-600 hover:text-rose-700 rounded-[2px] bg-white flex items-center justify-center shrink-0 cursor-pointer"
                              aria-label="মুছে ফেলুন"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
              </div>
            )}
          </section>
        )}

        {/* TAB 7: PLATFORM ORDERS LOG */}
        {activeTab === 'orders' && (
          <section className="space-y-3">
            <div className="bg-white border border-[#111827] rounded-[2px] p-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={activitySearch}
                  onChange={(e) => setActivitySearch(e.target.value)}
                  placeholder="কাস্টমার নাম, ফোন বা পণ্য খুঁজুন..."
                  className="w-full min-h-[40px] pl-9 pr-3 border border-[#111827] rounded-[2px] text-xs sm:text-sm focus:outline-none focus:border-[#2563EB]"
                />
              </div>
            </div>

            {platformOrders.filter((o) => {
              const q = activitySearch.trim().toLowerCase();
              return (
                !q ||
                o.customerName.toLowerCase().includes(q) ||
                o.customerPhone.toLowerCase().includes(q) ||
                o.productTitle.toLowerCase().includes(q)
              );
            }).length === 0 ? (
              <div className="bg-white border border-[#111827] rounded-[2px] px-4 py-12 text-center space-y-2">
                <div className="w-11 h-11 mx-auto border border-[#111827] rounded-[2px] bg-[#F3F4F6] flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-[#4B5563]" />
                </div>
                <p className="text-sm font-extrabold">কোনো অর্ডার লগ নেই</p>
                <p className="text-xs text-[#4B5563]">
                  যেকোনো ল্যান্ডিং পেজে অর্ডার হলে এখানে লাইভ লগ জমা হবে।
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {platformOrders
                  .filter((o) => {
                    const q = activitySearch.trim().toLowerCase();
                    return (
                      !q ||
                      o.customerName.toLowerCase().includes(q) ||
                      o.customerPhone.toLowerCase().includes(q) ||
                      o.productTitle.toLowerCase().includes(q)
                    );
                  })
                  .map((o) => (
                    <div
                      key={o.id}
                      className="bg-white border border-[#111827] rounded-[2px] p-3.5 flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <p className="text-sm font-extrabold truncate">
                          {o.customerName} · ৳{o.grandTotal.toLocaleString('en-US')}
                        </p>
                        <p className="text-xs text-[#4B5563] truncate">
                          {o.customerPhone} · {o.productTitle}
                        </p>
                        <p className="text-[11px] text-[#6B7280]">
                          #{o.orderId} · {o.paymentMethod.toUpperCase()} · {formatShortDate(o.createdAt)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            await fetch(`/api/owner/orders/${encodeURIComponent(o.id)}`, {
                              method: 'DELETE',
                              headers: authHeaders(),
                            });
                            setPlatformOrders((prev) => prev.filter((item) => item.id !== o.id));
                            showNotice('ok', 'অর্ডার লগ মুছে ফেলা হয়েছে');
                          } catch {
                            showNotice('err', 'মুছে ফেলা যায়নি');
                          }
                        }}
                        className="w-9 h-9 border border-[#D1D5DB] hover:border-rose-600 hover:text-rose-700 rounded-[2px] bg-white flex items-center justify-center shrink-0 cursor-pointer"
                        aria-label="মুছে ফেলুন"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
              </div>
            )}
          </section>
        )}

        {/* TAB 8: SYSTEM HEALTH & BACKUP */}
        {activeTab === 'system' && (
          <section className="space-y-3">
            <div className="bg-white border border-[#111827] rounded-[2px] p-4 space-y-3">
              <div className="flex items-center gap-2 pb-2 border-b border-[#E5E7EB]">
                <Activity className="w-4 h-4 text-[#2563EB]" />
                <h2 className="text-sm font-extrabold">সার্ভিস ও সিস্টেম স্ট্যাটাস</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  { label: 'Supabase লগইন', ok: Boolean(systemHealth?.hasSupabase) },
                  { label: 'Gemini AI কপিরাইটার', ok: Boolean(systemHealth?.hasGemini) },
                  { label: 'GitHub অটো-পুশ', ok: Boolean(systemHealth?.hasGithub) },
                  { label: 'ছবি সার্চ API', ok: Boolean(systemHealth?.hasPhotos) },
                ].map((svc) => (
                  <div
                    key={svc.label}
                    className="px-3 py-2.5 border border-[#111827] rounded-[2px] flex items-center justify-between gap-2 bg-[#F9FAFB]"
                  >
                    <span className="text-xs font-bold">{svc.label}</span>
                    <span
                      className={`text-[11px] font-black px-2 py-0.5 border rounded-[2px] ${
                        svc.ok
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-500'
                          : 'bg-amber-50 text-amber-800 border-amber-500'
                      }`}
                    >
                      {svc.ok ? 'চালু আছে' : 'কনফিগার বাকি'}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-[#E5E7EB] text-xs text-[#4B5563] space-y-1">
                <p>
                  ওনার ইমেইল: <strong className="text-[#111827]">{systemHealth?.ownerEmail || DEFAULT_OWNER_EMAIL}</strong>
                </p>
                <p>
                  মোট রেকর্ড: {loggedUsers.length} ইউজার · {createdPages.length} পেজ ·{' '}
                  {platformOrders.length} অর্ডার · {threads.length} চ্যাট
                </p>
              </div>
            </div>

            <button
              type="button"
              disabled={isBackingUp}
              onClick={async () => {
                setIsBackingUp(true);
                try {
                  const resp = await fetch('/api/owner/backup', {
                    cache: 'no-store',
                    headers: authHeaders(),
                  });
                  if (!resp.ok) {
                    showNotice('err', 'ব্যাকআপ তৈরি করা যায়নি');
                    return;
                  }
                  const blob = await resp.blob();
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `code-karigor-backup-${new Date().toISOString().slice(0, 10)}.json`;
                  a.click();
                  URL.revokeObjectURL(url);
                  showNotice('ok', 'ব্যাকআপ ফাইল ডাউনলোড হয়েছে');
                } catch {
                  showNotice('err', 'সার্ভারের সাথে সংযোগ হয়নি');
                } finally {
                  setIsBackingUp(false);
                }
              }}
              className="w-full min-h-[46px] border border-[#111827] rounded-[2px] bg-[#111827] hover:bg-[#1F2937] text-white text-sm font-extrabold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {isBackingUp ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              <span>সম্পূর্ণ সাইট ব্যাকআপ (JSON) ডাউনলোড করুন</span>
            </button>
          </section>
        )}
      </main>

      {/* Full-Screen Direct Live Site Preview Overlay */}
      {previewPage && (
        <div className="fixed inset-0 z-[100] bg-white flex flex-col overflow-hidden">
          <header className="shrink-0 bg-white border-b border-[#111827] px-3 sm:px-5 h-14 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPreviewPage(null)}
              className="min-h-[38px] px-3 border border-[#111827] rounded-[2px] bg-white hover:bg-[#F3F4F6] text-xs font-bold flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>ফিরে যান</span>
            </button>
            <div className="flex-1 min-w-0 px-1">
              <p className="text-xs sm:text-sm font-extrabold truncate">
                {previewPage.productTitle}
              </p>
              <p className="text-[11px] text-[#4B5563] truncate">
                তৈরি করেছেন: {previewPage.creatorName}
                {previewPage.creatorEmail ? ` · ${previewPage.creatorEmail}` : ''}
              </p>
            </div>
            <button
              type="button"
              onClick={() => downloadSingleHtmlFile(buildPreviewData(previewPage))}
              className="min-h-[38px] px-3 border border-[#111827] rounded-[2px] bg-[#111827] hover:bg-[#1F2937] text-white text-xs font-bold flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>HTML</span>
            </button>
          </header>
          <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden bg-[#F8FAFC]">
            <EditableTemplateCanvas
              data={buildPreviewData(previewPage)}
              isEditing={false}
            />
          </div>
        </div>
      )}
    </div>
  );
};
