/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { BlogPage } from './pages/BlogPage';
import { LegalPage } from './pages/LegalPage';
import { ProductLandingPageGeneratorModal } from './components/ProductLandingPageGeneratorModal';
import { VisualPageEditor } from './components/VisualPageEditor';
import { EditableTemplateCanvas } from './components/EditableTemplateCanvas';
import { LandingPageData, SavedLandingPageRecord } from './components/GeneratedEcommerceLandingPage';
import { GeneratedPageTopBar } from './components/GeneratedPageTopBar';
import { DownloadPageModal } from './components/DownloadPageModal';
import { LandingPageAdminPanel, OrderRecord, LivePublishRequest } from './components/LandingPageAdminPanel';
import { LandingTemplateId } from './data/landingTemplates';
import { ConsultationModal } from './components/ConsultationModal';
import { ProjectModal } from './components/ProjectModal';
import { ServiceModal } from './components/ServiceModal';
import { SERVICES_DATA, ServiceItem, PortfolioItem } from './data/agencyData';
import {
  Settings,
  ArrowLeft,
  Edit,
  Download,
  Send,
  X,
  CheckCircle2,
  Menu,
  User as UserIcon,
  MessageCircle,
  FileText,
  Paintbrush,
} from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import { ensureSupabaseClient, signOutUser } from './lib/supabase';
import { AuthPage } from './components/AuthPage';
import { generateFullLandingPageHtml } from './utils/exportLandingPageHtml';
import { PlanUpgradeModal } from './components/PlanUpgradeModal';
import { ProfileModal } from './components/SupportModals';
import { LiveChatPage } from './components/LiveChatPage';
import { OwnerAdminPanel } from './components/OwnerAdminPanel';
import {
  DEFAULT_SITE_SETTINGS,
  OwnerSiteSettings,
  isOwnerEmail,
} from './utils/siteSettings';
import {
  ClientPlanState,
  PlanUpgradeRequest,
  PLAN_PRICING,
  loadClientPlanState,
  saveClientPlanState,
  loadPlanUpgradeRequests,
  savePlanUpgradeRequests,
} from './utils/subscriptionState';
import {
  FORM_INPUT_CLS,
  FORM_TEXTAREA_CLS,
  FORM_PRIMARY_BTN_CLS,
  FORM_DARK_BTN_CLS,
  FormField,
  toBanglaDigits,
} from './components/FormPrimitives';

const EMPTY_STORE_DATA: LandingPageData = {
  templateId: 'template-1',
  productTitle: '',
  brandName: '',
  productCategory: '',
  regularPrice: 0,
  offerPrice: 0,
  applyOffer: true,
  keyBenefits: '',
  insideDhakaCharge: 60,
  outsideDhakaCharge: 120,
  whatsappNumber: '',
  paymentMethods: { bkash: true, nagad: true, cod: true },
  productImages: [],
};

function PublishedLandingApp({ data }: { data: LandingPageData }) {
  useEffect(() => {
    const title = (data.productTitle || '').trim() || 'Landing Page';
    const brand = (data.brandName || '').trim();
    document.title = brand ? `${title} | ${brand}` : title;
  }, [data]);

  return (
    <div className="min-h-screen bg-white w-full flex flex-col">
      <EditableTemplateCanvas
        data={data}
        isEditing={false}
        onPlaceOrder={(order) => {
          fetch('/api/track/order', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              orderId: order.id,
              productTitle: order.packageTitle || data.productTitle || 'পণ্য',
              customerName: order.customerName,
              customerPhone: order.customerPhone,
              grandTotal: order.grandTotal,
              paymentMethod: order.paymentMethod,
              status: order.status,
            }),
          }).catch(() => {});
        }}
      />
    </div>
  );
}

function MainStudioApp() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [isEditingExistingPage, setIsEditingExistingPage] = useState(false);
  const [preselectedTemplateId, setPreselectedTemplateId] = useState<LandingTemplateId | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);

  // Client Live Publish Request modal state
  const [isLiveRequestModalOpen, setIsLiveRequestModalOpen] = useState(false);
  const [reqClientName, setReqClientName] = useState('');
  const [reqClientPhone, setReqClientPhone] = useState('');
  const [reqBrandName, setReqBrandName] = useState('');
  const [reqSelectedPlan, setReqSelectedPlan] = useState<'monthly' | 'permanent'>('permanent');
  const [reqHasDomain, setReqHasDomain] = useState<'yes' | 'no'>('no');
  const [reqDomainNote, setReqDomainNote] = useState('');
  const [reqFacebookUrl, setReqFacebookUrl] = useState('');
  const [reqPixelId, setReqPixelId] = useState('');
  const [reqPaymentMethod, setReqPaymentMethod] = useState<'bkash' | 'nagad' | 'later'>('later');
  const [reqPaymentSender, setReqPaymentSender] = useState('');
  const [reqPaymentTrxId, setReqPaymentTrxId] = useState('');
  const [reqNote, setReqNote] = useState('');
  const [reqError, setReqError] = useState('');
  const [reqSubmittedSuccess, setReqSubmittedSuccess] = useState(false);
  const [isLiveMenuOpen, setIsLiveMenuOpen] = useState(false);
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isLiveChatModalOpen, setIsLiveChatModalOpen] = useState(false);

  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authAccessToken, setAuthAccessToken] = useState<string | null>(null);
  const [siteSettings, setSiteSettings] = useState<OwnerSiteSettings>(DEFAULT_SITE_SETTINGS);
  const [sitePauseNotice, setSitePauseNotice] = useState(false);
  const isOwner = isOwnerEmail(authUser?.email);
  const [pendingLivePageAfterAuth, setPendingLivePageAfterAuth] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('ck_pending_live_after_auth') === '1';
    } catch {
      return false;
    }
  });

  const [clientPlan, setClientPlan] = useState<ClientPlanState>(() => loadClientPlanState());
  const [planRequests, setPlanRequests] = useState<PlanUpgradeRequest[]>(() =>
    loadPlanUpgradeRequests()
  );
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
  const [selectedUpgradePlan, setSelectedUpgradePlan] = useState<'monthly' | 'permanent'>(
    'permanent'
  );

  const updateClientPlan = (next: ClientPlanState) => {
    setClientPlan(next);
    saveClientPlanState(next);
  };

  const ensureTrialStarted = () => {
    if (clientPlan.tier === 'trial' && !clientPlan.trialStartedAt) {
      updateClientPlan({
        ...clientPlan,
        trialStartedAt: Date.now(),
      });
    }
  };

  const handleOpenUpgradeModal = (plan: 'monthly' | 'permanent' = 'permanent') => {
    setSelectedUpgradePlan(plan);
    setIsPlanModalOpen(true);
  };

  const handleSubmitPlanRequest = (req: PlanUpgradeRequest) => {
    const updated = [req, ...planRequests];
    setPlanRequests(updated);
    savePlanUpgradeRequests(updated);
    updateClientPlan({
      ...clientPlan,
      pendingRequestId: req.id,
    });
  };

  const handleApprovePlanRequest = (reqId: string) => {
    const target = planRequests.find((r) => r.id === reqId);
    if (!target) return;
    const updatedReqs = planRequests.map((r) =>
      r.id === reqId ? { ...r, status: 'approved' as const } : r
    );
    setPlanRequests(updatedReqs);
    savePlanUpgradeRequests(updatedReqs);
    updateClientPlan({
      tier: target.requestedPlan,
      trialStartedAt: clientPlan.trialStartedAt || Date.now(),
      activatedAt: Date.now(),
      pendingRequestId: null,
    });
  };

  const handleDeletePlanRequest = (reqId: string) => {
    const updated = planRequests.filter((r) => r.id !== reqId);
    setPlanRequests(updated);
    savePlanUpgradeRequests(updated);
  };

  useEffect(() => {
    let active = true;
    fetch('/api/owner/site-settings', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data?.settings) {
          setSiteSettings(data.settings as OwnerSiteSettings);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Shared store state — persisted automatically across browser refresh
  const [storeData, setStoreData] = useState<LandingPageData>(() => {
    try {
      const saved = localStorage.getItem('ck_active_landing_page_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch {}
    return EMPTY_STORE_DATA;
  });

  const [savedPages, setSavedPages] = useState<SavedLandingPageRecord[]>(() => {
    try {
      const saved = localStorage.getItem('ck_saved_landing_pages_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {}
    return [];
  });

  const persistActiveStoreData = (data: LandingPageData) => {
    setStoreData(data);
    try {
      localStorage.setItem('ck_active_landing_page_v1', JSON.stringify(data));
    } catch {}
  };

  const savePageToHistory = (data: LandingPageData) => {
    if (!data.productTitle?.trim()) return;
    const slugKey = (data.customSlug || data.productTitle).trim().toLowerCase();
    const tplKey = data.templateId || 'template-1';
    const recordId = `${tplKey}::${slugKey}`;
    const newRecord: SavedLandingPageRecord = {
      id: recordId,
      savedAt: new Date().toLocaleDateString('bn-BD', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      }),
      data,
    };

    setSavedPages((prev) => {
      const filtered = prev.filter((item) => item.id !== recordId);
      const updated = [newRecord, ...filtered].slice(0, 12);
      try {
        localStorage.setItem('ck_saved_landing_pages_v1', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const handleDeleteSavedPage = (id: string) => {
    setSavedPages((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      try {
        localStorage.setItem('ck_saved_landing_pages_v1', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem('ck_orders_clean_v1');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [];
  });

  const [liveRequests, setLiveRequests] = useState<LivePublishRequest[]>(() => {
    try {
      const saved = localStorage.getItem('ck_live_requests_v1');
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

  const handleAddNewOrder = (order: OrderRecord) => {
    const updated = [order, ...orders];
    handleUpdateOrders(updated);
    fetch('/api/track/order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderId: order.id,
        productTitle: order.packageTitle || storeData.productTitle || 'পণ্য',
        customerName: order.customerName,
        customerPhone: order.customerPhone,
        grandTotal: order.grandTotal,
        paymentMethod: order.paymentMethod,
        status: order.status,
      }),
    }).catch(() => {});
  };

  const handleUpdateLiveRequests = (updated: LivePublishRequest[]) => {
    setLiveRequests(updated);
    try {
      localStorage.setItem('ck_live_requests_v1', JSON.stringify(updated));
    } catch {}
  };

  const handleSubmitLiveRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqClientName.trim() || !reqClientPhone.trim() || !reqBrandName.trim()) {
      setReqError('নাম, মোবাইল নম্বর ও শপের নাম পূরণ করুন।');
      return;
    }
    if (
      (reqPaymentMethod === 'bkash' || reqPaymentMethod === 'nagad') &&
      (!reqPaymentSender.trim() || !reqPaymentTrxId.trim())
    ) {
      setReqError('পেমেন্ট প্রেরক নম্বর ও ট্রানজেকশন আইডি লিখুন।');
      return;
    }
    setReqError('');

    const fullHtml = generateFullLandingPageHtml(storeData);
    const slug =
      storeData.customSlug ||
      (storeData.productTitle || 'client-page')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') ||
      `site-${Date.now()}`;

    const planAmount = PLAN_PRICING[reqSelectedPlan].offerPrice;

    const newReq: LivePublishRequest = {
      id: `REQ-${Math.floor(10000 + Math.random() * 90000)}`,
      clientName: reqClientName.trim(),
      clientPhone: reqClientPhone.trim(),
      brandName: reqBrandName.trim(),
      selectedPlan: reqSelectedPlan,
      planAmount,
      hasDomain: reqHasDomain,
      domainPreference: reqDomainNote.trim() || undefined,
      facebookPageUrl: reqFacebookUrl.trim() || undefined,
      pixelId: reqPixelId.trim() || undefined,
      paymentMethod: reqPaymentMethod,
      paymentSender: reqPaymentMethod === 'later' ? undefined : reqPaymentSender.trim() || undefined,
      paymentTrxId: reqPaymentMethod === 'later' ? undefined : reqPaymentTrxId.trim() || undefined,
      note: reqNote.trim() || undefined,
      productTitle: storeData.productTitle || 'ল্যান্ডিং পেজ',
      templateId: storeData.templateId || 'template-1',
      customSlug: slug,
      createdAt: new Date().toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' }),
      status: 'pending',
      pageData: storeData,
      htmlContent: fullHtml,
    };

    handleUpdateLiveRequests([newReq, ...liveRequests]);
    setReqSubmittedSuccess(true);
    setReqClientName('');
    setReqClientPhone('');
    setReqBrandName('');
    setReqDomainNote('');
    setReqFacebookUrl('');
    setReqPixelId('');
    setReqPaymentSender('');
    setReqPaymentTrxId('');
    setReqNote('');
    setReqError('');
  };

  // Sync Supabase Auth session & resume pending live-page creation after login
  useEffect(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;

    (async () => {
      const client = await ensureSupabaseClient();
      if (!active || !client) return;

      let initialUser: User | null = null;
      try {
        const {
          data: { session },
        } = await client.auth.getSession();
        if (!active) return;
        initialUser = session?.user ?? null;
        if (active) setAuthAccessToken(session?.access_token ?? null);
      } catch {
        return;
      }
      setAuthUser(initialUser);
      if (initialUser) {
        client.auth.getSession().then(({ data: { session: s } }) => {
          if (s?.access_token) {
            fetch('/api/track/login', {
              method: 'POST',
              headers: { Authorization: `Bearer ${s.access_token}` },
            }).catch(() => {});
          }
        }).catch(() => {});
        try {
          if (sessionStorage.getItem('ck_pending_live_after_auth') === '1') {
            sessionStorage.removeItem('ck_pending_live_after_auth');
            setPendingLivePageAfterAuth(false);
            setCurrentPage('landing-page');
            window.location.hash = 'landing-page';
          }
        } catch {}
      }

      const {
        data: { subscription },
      } = client.auth.onAuthStateChange((event, nextSession) => {
        const user = nextSession?.user ?? null;
        setAuthUser(user);
        setAuthAccessToken(nextSession?.access_token ?? null);
        if (event === 'SIGNED_IN' && user) {
          if (nextSession?.access_token) {
            fetch('/api/track/login', {
              method: 'POST',
              headers: { Authorization: `Bearer ${nextSession.access_token}` },
            }).catch(() => {});
          }
          try {
            if (sessionStorage.getItem('ck_pending_live_after_auth') === '1') {
              sessionStorage.removeItem('ck_pending_live_after_auth');
              setPendingLivePageAfterAuth(false);
              setCurrentPage('landing-page');
              window.location.hash = 'landing-page';
            }
          } catch {}
        }
      });

      if (!active) {
        subscription.unsubscribe();
        return;
      }
      unsubscribe = () => subscription.unsubscribe();
    })();

    return () => {
      active = false;
      unsubscribe?.();
    };
  }, []);

  // Sync with browser hash routing for seamless back/forward navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash.includes('access_token=') || hash.includes('error=')) {
        return;
      }
      if (['home', 'services', 'portfolio', 'about-us', 'contact', 'blog', 'privacy', 'terms', 'landing-page', 'admin-panel', 'owner-admin', 'login'].includes(hash)) {
        setCurrentPage(hash);
      } else if (!hash) {
        setCurrentPage('home');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: string) => {
    setCurrentPage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRequireLoginForLivePage = (pendingData: LandingPageData) => {
    persistActiveStoreData(pendingData);
    savePageToHistory(pendingData);
    setIsEditingExistingPage(true);
    setPendingLivePageAfterAuth(true);
    try {
      sessionStorage.setItem('ck_pending_live_after_auth', '1');
    } catch {}
    setIsConsultationOpen(false);
    navigateTo('login');
  };

  const handleAuthSuccess = (user: User) => {
    setAuthUser(user);
    ensureTrialStarted();
    let hasPending = pendingLivePageAfterAuth;
    try {
      if (sessionStorage.getItem('ck_pending_live_after_auth') === '1') {
        hasPending = true;
      }
      sessionStorage.removeItem('ck_pending_live_after_auth');
    } catch {}
    setPendingLivePageAfterAuth(false);

    if (hasPending) {
      navigateTo('landing-page');
    } else {
      navigateTo('home');
    }
  };

  const handleSignOut = async () => {
    await signOutUser();
    setAuthUser(null);
    setAuthAccessToken(null);
    setPendingLivePageAfterAuth(false);
    try {
      sessionStorage.removeItem('ck_pending_live_after_auth');
    } catch {}
    if (currentPage === 'login' || currentPage === 'owner-admin') {
      navigateTo('home');
    }
  };

  const handleOpenServiceDetails = (serviceId: string) => {
    const item = SERVICES_DATA.find((s) => s.id === serviceId) || SERVICES_DATA[0];
    setSelectedService(item);
  };

  const [isModeChooserOpen, setIsModeChooserOpen] = useState(false);
  const [builderMode, setBuilderMode] = useState<'none' | 'form' | 'visual'>('none');

  const openFreshGenerator = (tplId: LandingTemplateId | null = null) => {
    if (!siteSettings.allowNewPages && !isOwner) {
      setSitePauseNotice(true);
      window.setTimeout(() => setSitePauseNotice(false), 3500);
      return;
    }
    ensureTrialStarted();
    if (tplId) {
      // User explicitly clicked a specific template card — open visual editor with that template
      setPreselectedTemplateId(tplId);
      setIsEditingExistingPage(false);
      setBuilderMode('visual');
      setIsConsultationOpen(true);
      return;
    }
    // Generic "ফ্রি পেজ বানান" — show 2 options first (Form vs Self-Design) with NO auto-selected template
    setPreselectedTemplateId(null);
    setIsEditingExistingPage(false);
    setIsModeChooserOpen(true);
  };

  const openVisualEditorWithPicker = () => {
    if (!siteSettings.allowNewPages && !isOwner) {
      setSitePauseNotice(true);
      window.setTimeout(() => setSitePauseNotice(false), 3500);
      return;
    }
    ensureTrialStarted();
    setPreselectedTemplateId(null);
    setIsEditingExistingPage(false);
    setBuilderMode('visual');
    setIsConsultationOpen(true);
  };

  const openEditGenerator = () => {
    ensureTrialStarted();
    setPreselectedTemplateId(null);
    setIsEditingExistingPage(true);
    setBuilderMode('visual');
    setIsConsultationOpen(true);
  };

  const handleQuickStartBuilder = (prefill: Partial<LandingPageData>) => {
    ensureTrialStarted();
    const nextData: LandingPageData = {
      ...EMPTY_STORE_DATA,
      ...prefill,
      regularPrice: prefill.regularPrice || (prefill.offerPrice ? Math.round(prefill.offerPrice * 1.25) : 0),
      applyOffer: true,
      insideDhakaCharge: 60,
      outsideDhakaCharge: 120,
      paymentMethods: prefill.paymentMethods || { bkash: true, nagad: true, cod: true },
    };
    persistActiveStoreData(nextData);
    setPreselectedTemplateId(null);
    setIsEditingExistingPage(true);
    setBuilderMode('form');
    setIsConsultationOpen(true);
  };

  const isFullStandaloneView =
    currentPage === 'landing-page' ||
    currentPage === 'admin-panel' ||
    currentPage === 'owner-admin';

  if (siteSettings.maintenanceMode && !isOwner && currentPage !== 'login' && currentPage !== 'owner-admin') {
    return (
      <div className="min-h-screen w-full bg-[#F3F4F6] text-[#111827] flex items-center justify-center p-4">
        <div className="w-full max-w-[420px] bg-white border border-[#111827] rounded-[2px] p-6 text-center space-y-4">
          <h1 className="text-lg font-extrabold">সাইট রক্ষণাবেক্ষণ চলছে</h1>
          <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
            আমরা সাইটটি আরও উন্নত করছি। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।
          </p>
          <button
            type="button"
            onClick={() => navigateTo('login')}
            className="min-h-[40px] px-4 border border-[#111827] rounded-[2px] bg-[#111827] text-white text-xs font-bold cursor-pointer"
          >
            অ্যাডমিন লগইন
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#000000] selection:bg-[#FD7F30] selection:text-white flex flex-col font-sans overflow-x-hidden">
      {/* Optional Owner Announcement Bar */}
      {!isFullStandaloneView && siteSettings.announcement && (
        <div className="w-full bg-[#111827] text-white text-center text-xs font-bold px-3 py-2">
          {siteSettings.announcement}
        </div>
      )}
      {sitePauseNotice && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[100] bg-[#111827] text-white border border-white/20 rounded-[2px] px-4 py-2.5 text-xs font-bold shadow-lg">
          এই মুহূর্তে নতুন পেজ তৈরি সাময়িকভাবে বন্ধ রাখা হয়েছে।
        </div>
      )}

      {/* Universal Top Header - Hidden on dedicated full screen landing page and admin panel */}
      {!isFullStandaloneView && (
        <Header
          currentPage={currentPage}
          onNavigate={navigateTo}
          onOpenConsultation={() => openFreshGenerator(null)}
          authUser={authUser}
          onOpenLogin={() => navigateTo('login')}
          onSignOut={handleSignOut}
          onOpenProfile={() => setIsProfileModalOpen(true)}
          onOpenLiveChat={() => setIsLiveChatModalOpen(true)}
          onOpenOwnerAdmin={isOwner ? () => navigateTo('owner-admin') : undefined}
        />
      )}

      {/* Main Dynamic View */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onOpenConsultation={() => openFreshGenerator(null)}
            onOpenVisualEditor={openVisualEditorWithPicker}
            onQuickStartBuilder={handleQuickStartBuilder}
            onSelectTemplate={(tplId) => openFreshGenerator(tplId)}
            onNavigateToPortfolio={() => navigateTo('portfolio')}
            onOpenServiceDetails={handleOpenServiceDetails}
            onSelectService={(service) => setSelectedService(service)}
            onSelectProject={(project) => setSelectedProject(project)}
            onLaunchWithTemplate={(template, openMode) => {
              const merged = { ...storeData, ...template };
              persistActiveStoreData(merged);
              if (openMode === 'live') {
                navigateTo('landing-page');
              } else {
                openEditGenerator();
              }
            }}
            onOpenAdminPanel={() => navigateTo('admin-panel')}
            savedPages={savedPages}
            isOwner={isOwner}
            onOpenSavedPage={(record, mode) => {
              persistActiveStoreData(record.data);
              if (mode === 'live') {
                navigateTo('landing-page');
              } else {
                setPreselectedTemplateId(null);
                setIsEditingExistingPage(true);
                setIsConsultationOpen(true);
              }
            }}
            onDeleteSavedPage={handleDeleteSavedPage}
            clientPlan={clientPlan}
            onStartFreeTrial={() => openFreshGenerator(null)}
            onSelectPaidPlan={handleOpenUpgradeModal}
          />
        )}

        {currentPage === 'services' && (
          <ServicesPage
            onOpenConsultation={openFreshGenerator}
            onSelectService={(service) => setSelectedService(service)}
          />
        )}

        {currentPage === 'portfolio' && (
          <PortfolioPage
            onSelectProject={(project) => setSelectedProject(project)}
            onOpenConsultation={openFreshGenerator}
          />
        )}

        {currentPage === 'about-us' && (
          <AboutPage
            onOpenConsultation={openFreshGenerator}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            onNavigateHome={() => navigateTo('home')}
            onNavigate={navigateTo}
            supportPhone={siteSettings.hotline || '01804983626'}
          />
        )}

        {currentPage === 'blog' && (
          <BlogPage
            onOpenConsultation={openFreshGenerator}
          />
        )}

        {currentPage === 'privacy' && (
          <LegalPage
            type="privacy"
            onNavigateHome={() => navigateTo('home')}
            onSwitchType={(next) => navigateTo(next)}
            onNavigateContact={() => navigateTo('contact')}
            supportPhone={siteSettings.hotline || '01804983626'}
          />
        )}

        {currentPage === 'terms' && (
          <LegalPage
            type="terms"
            onNavigateHome={() => navigateTo('home')}
            onSwitchType={(next) => navigateTo(next)}
            onNavigateContact={() => navigateTo('contact')}
            supportPhone={siteSettings.hotline || '01804983626'}
          />
        )}

        {currentPage === 'login' && (
          <AuthPage
            onBack={() => navigateTo('home')}
            onAuthSuccess={handleAuthSuccess}
            hasPendingGeneration={pendingLivePageAfterAuth}
          />
        )}

        {/* 1. STANDALONE 100% FULLSCREEN LIVE LANDING PAGE */}
        {currentPage === 'landing-page' && (
          <div className="min-h-screen bg-[#fcfaf7] w-full flex flex-col relative">
            <GeneratedPageTopBar
              isOpen={isLiveMenuOpen}
              onToggle={() => setIsLiveMenuOpen((prev) => !prev)}
              onClose={() => setIsLiveMenuOpen(false)}
              onBack={() => navigateTo('home')}
              onLiveRequest={() => {
                setReqSubmittedSuccess(false);
                setIsLiveRequestModalOpen(true);
              }}
              onDownload={() => setIsDownloadModalOpen(true)}
              onAdmin={() => navigateTo('admin-panel')}
              onEdit={openEditGenerator}
              onProfile={() => setIsProfileModalOpen(true)}
              onLiveChat={() => setIsLiveChatModalOpen(true)}
            />

            <EditableTemplateCanvas
              data={storeData}
              isEditing={false}
              onPlaceOrder={handleAddNewOrder}
            />

            {/* Client Live Publish Request Modal — Unified Code Karigor Blueprint Form */}
            {isLiveRequestModalOpen && (
              <div
                onClick={() => setIsLiveRequestModalOpen(false)}
                className="fixed inset-0 z-[70] bg-[#0F172A]/65 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-4"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="bg-white rounded-[2px] max-w-[540px] w-full max-h-[92vh] flex flex-col border-[1.5px] border-[#0F172A] shadow-[0_24px_60px_rgba(15,23,42,0.28)] overflow-hidden"
                >
                  {/* Top Blue Accent Bar + Crisp Header */}
                  <div className="h-[4px] w-full bg-[#1D56DB] shrink-0" />
                  <div className="px-4 sm:px-6 py-4 border-b-[1.5px] border-[#0F172A] flex items-center justify-between gap-3 shrink-0 bg-white">
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] font-bold tracking-[0.08em] text-[#1D56DB] block">
                        LIVE // REQUEST
                      </span>
                      <h3 className="text-[17px] sm:text-[19px] font-black text-[#0F172A] leading-tight">
                        পেজ লাইভ করার রিকোয়েস্ট
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsLiveRequestModalOpen(false)}
                      aria-label="বন্ধ করুন"
                      className="w-9 h-9 border-[1.5px] border-[#0F172A] rounded-[2px] bg-white hover:bg-[#0F172A] text-[#0F172A] hover:text-white flex items-center justify-center cursor-pointer shrink-0 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {reqSubmittedSuccess ? (
                    <div className="p-6 sm:p-8 text-center space-y-4">
                      <div className="w-12 h-12 rounded-[2px] bg-[#EFF6FF] border-[1.5px] border-[#1D56DB] text-[#1D56DB] flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <h4 className="text-[17px] font-black text-[#0F172A]">
                        আপনার রিকোয়েস্ট জমা হয়েছে
                      </h4>
                      <p className="text-[13.5px] font-bold text-[#334155] leading-relaxed">
                        আমরা দ্রুত আপনার WhatsApp নম্বরে যোগাযোগ করে পেজটি লাইভ করে দেব।
                      </p>
                      <button
                        type="button"
                        onClick={() => setIsLiveRequestModalOpen(false)}
                        className={`${FORM_DARK_BTN_CLS} w-full sm:w-auto px-8`}
                      >
                        ঠিক আছে
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmitLiveRequest} className="flex-1 flex flex-col min-h-0">
                      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 space-y-4">
                        <div className="pb-3 border-b border-[#CBD5E1] space-y-1">
                          <p className="text-[13px] font-bold text-[#0F172A]">
                            পেজ: <span className="text-[#1D56DB]">{storeData.productTitle || 'ল্যান্ডিং পেজ'}</span>
                          </p>
                          <p className="text-[12px] font-medium text-[#475569]">
                            {isOwner
                              ? 'ওনার অ্যাকাউন্ট — আপনার তৈরি সব পেজের জন্য কোনো পেমেন্ট বাধ্যবাধকতা নেই।'
                              : 'ড্রাফট তৈরি ও সেভ ফ্রি। শুধু এই ১টি ল্যান্ডিং পেজ লাইভ করার জন্য চার্জ প্রযোজ্য।'}
                          </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <FormField id="req-name" label="আপনার নাম" required>
                            <input
                              id="req-name"
                              type="text"
                              required
                              value={reqClientName}
                              onChange={(e) => setReqClientName(e.target.value)}
                              className={FORM_INPUT_CLS}
                            />
                          </FormField>

                          <FormField id="req-phone" label="মোবাইল / WhatsApp নম্বর" required>
                            <input
                              id="req-phone"
                              type="tel"
                              required
                              value={reqClientPhone}
                              onChange={(e) => setReqClientPhone(e.target.value)}
                              className={`${FORM_INPUT_CLS} font-mono tabular-nums`}
                            />
                          </FormField>
                        </div>

                        <FormField id="req-brand" label="শপ বা ব্র্যান্ডের নাম" required>
                          <input
                            id="req-brand"
                            type="text"
                            required
                            value={reqBrandName}
                            onChange={(e) => setReqBrandName(e.target.value)}
                            className={FORM_INPUT_CLS}
                          />
                        </FormField>

                        {/* Package Selection matching site per-page pricing */}
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <span className="block text-[14px] sm:text-[15px] font-extrabold text-[#0F172A]">
                              প্যাকেজ বেছে নিন <span className="text-[#DC2626] ml-0.5">*</span>
                            </span>
                            <span className="text-[11.5px] font-bold text-[#1D56DB]">
                              প্রতি ১টি ল্যান্ডিং পেজের জন্য
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-2.5">
                            {(
                              [
                                {
                                  id: 'monthly' as const,
                                  title: 'মাসিক প্রো',
                                  price: `৳${toBanglaDigits(PLAN_PRICING.monthly.offerPrice)}/মাস`,
                                },
                                {
                                  id: 'permanent' as const,
                                  title: 'পার্মানেন্ট',
                                  price: `৳${toBanglaDigits(PLAN_PRICING.permanent.offerPrice)} এককালীন`,
                                },
                              ]
                            ).map((plan) => {
                              const active = reqSelectedPlan === plan.id;
                              return (
                                <button
                                  key={plan.id}
                                  type="button"
                                  onClick={() => setReqSelectedPlan(plan.id)}
                                  className={`p-3 border-[1.5px] rounded-[2px] text-left cursor-pointer transition-colors ${
                                    active
                                      ? 'border-[#1D56DB] bg-[#EFF6FF] text-[#0F172A]'
                                      : 'border-[#0F172A] bg-white hover:bg-[#F8FAFC] text-[#0F172A]'
                                  }`}
                                >
                                  <span className="block text-[13.5px] font-black leading-tight">
                                    {plan.title}
                                  </span>
                                  <span
                                    className={`block text-[13px] font-extrabold mt-1 ${
                                      active ? 'text-[#1D56DB]' : 'text-[#475569]'
                                    }`}
                                  >
                                    {plan.price}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Domain Setup */}
                        <div className="space-y-2 pt-2 border-t border-[#CBD5E1]">
                          <span className="block text-[14px] sm:text-[15px] font-extrabold text-[#0F172A]">
                            ডোমেইন অবস্থা
                          </span>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => setReqHasDomain('no')}
                              className={`h-10 px-2.5 border-[1.5px] rounded-[2px] text-[12.5px] font-extrabold cursor-pointer transition-colors ${
                                reqHasDomain === 'no'
                                  ? 'border-[#0F172A] bg-[#0F172A] text-white'
                                  : 'border-[#0F172A] bg-white text-[#0F172A] hover:bg-[#F8FAFC]'
                              }`}
                            >
                              নতুন ডোমেইন লাগবে
                            </button>
                            <button
                              type="button"
                              onClick={() => setReqHasDomain('yes')}
                              className={`h-10 px-2.5 border-[1.5px] rounded-[2px] text-[12.5px] font-extrabold cursor-pointer transition-colors ${
                                reqHasDomain === 'yes'
                                  ? 'border-[#0F172A] bg-[#0F172A] text-white'
                                  : 'border-[#0F172A] bg-white text-[#0F172A] hover:bg-[#F8FAFC]'
                              }`}
                            >
                              আমার ডোমেইন আছে
                            </button>
                          </div>
                          <FormField
                            id="req-domain"
                            label={reqHasDomain === 'yes' ? 'আপনার ডোমেইন নাম' : 'পছন্দের লিংক বা ডোমেইন নাম'}
                          >
                            <input
                              id="req-domain"
                              type="text"
                              value={reqDomainNote}
                              onChange={(e) => setReqDomainNote(e.target.value)}
                              className={FORM_INPUT_CLS}
                            />
                          </FormField>
                        </div>

                        {/* Marketing / Tracking Essentials */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#CBD5E1]">
                          <FormField id="req-fb" label="ফেসবুক পেজ লিংক">
                            <input
                              id="req-fb"
                              type="text"
                              value={reqFacebookUrl}
                              onChange={(e) => setReqFacebookUrl(e.target.value)}
                              className={FORM_INPUT_CLS}
                            />
                          </FormField>

                          <FormField id="req-pixel" label="ফেসবুক পিক্সেল আইডি">
                            <input
                              id="req-pixel"
                              type="text"
                              value={reqPixelId}
                              onChange={(e) => setReqPixelId(e.target.value)}
                              className={`${FORM_INPUT_CLS} font-mono tabular-nums`}
                            />
                          </FormField>
                        </div>

                        {/* BD Trust-First Payment Option */}
                        <div className="space-y-2.5 pt-2 border-t border-[#CBD5E1]">
                          <span className="block text-[14px] sm:text-[15px] font-extrabold text-[#0F172A]">
                            পেমেন্ট মাধ্যম
                          </span>
                          <div className="grid grid-cols-3 gap-2">
                            {(
                              [
                                { id: 'later' as const, label: 'প্রিভিউ দেখে দেব' },
                                { id: 'bkash' as const, label: 'বিকাশ' },
                                { id: 'nagad' as const, label: 'নগদ' },
                              ]
                            ).map((m) => (
                              <button
                                key={m.id}
                                type="button"
                                onClick={() => setReqPaymentMethod(m.id)}
                                className={`h-10 px-2 border-[1.5px] rounded-[2px] text-[12px] sm:text-[12.5px] font-extrabold cursor-pointer transition-colors ${
                                  reqPaymentMethod === m.id
                                    ? 'border-[#1D56DB] bg-[#1D56DB] text-white'
                                    : 'border-[#0F172A] bg-white text-[#0F172A] hover:bg-[#F8FAFC]'
                                }`}
                              >
                                {m.label}
                              </button>
                            ))}
                          </div>

                          {reqPaymentMethod !== 'later' && (
                            <div className="space-y-3 pt-1">
                              <p className="text-[13px] font-bold text-[#0F172A] bg-[#EFF6FF] border border-[#1D56DB] px-3 py-2 rounded-[2px]">
                                {reqPaymentMethod === 'bkash' ? 'বিকাশ' : 'নগদ'} Send Money:{' '}
                                <span className="font-mono font-black tabular-nums">
                                  {siteSettings.paymentNumber}
                                </span>{' '}
                                (৳{toBanglaDigits(PLAN_PRICING[reqSelectedPlan].offerPrice)})
                              </p>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <FormField id="req-sender" label="প্রেরক নম্বর" required>
                                  <input
                                    id="req-sender"
                                    type="tel"
                                    required
                                    value={reqPaymentSender}
                                    onChange={(e) => setReqPaymentSender(e.target.value)}
                                    className={`${FORM_INPUT_CLS} font-mono tabular-nums`}
                                  />
                                </FormField>
                                <FormField id="req-trx" label="ট্রানজেকশন আইডি" required>
                                  <input
                                    id="req-trx"
                                    type="text"
                                    required
                                    value={reqPaymentTrxId}
                                    onChange={(e) => setReqPaymentTrxId(e.target.value)}
                                    className={`${FORM_INPUT_CLS} font-mono uppercase`}
                                  />
                                </FormField>
                              </div>
                            </div>
                          )}
                        </div>

                        <FormField id="req-note" label="বিশেষ নির্দেশনা">
                          <textarea
                            id="req-note"
                            rows={2}
                            value={reqNote}
                            onChange={(e) => setReqNote(e.target.value)}
                            className={FORM_TEXTAREA_CLS}
                          />
                        </FormField>

                        {reqError && (
                          <p className="text-[13px] font-bold text-[#DC2626] bg-[#FEF2F2] border border-[#DC2626] px-3 py-2 rounded-[2px]">
                            {reqError}
                          </p>
                        )}
                      </div>

                      <div className="px-4 sm:px-6 py-3.5 border-t-[1.5px] border-[#0F172A] bg-white shrink-0">
                        <button type="submit" className={`${FORM_PRIMARY_BTN_CLS} w-full`}>
                          <span>লাইভ রিকোয়েস্ট পাঠান</span>
                          <span aria-hidden="true">→</span>
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            )}

            <DownloadPageModal
              isOpen={isDownloadModalOpen}
              onClose={() => setIsDownloadModalOpen(false)}
              pageData={storeData}
            />
          </div>
        )}

        {/* 2. STANDALONE FULLSCREEN ADMIN COMMAND CENTER */}
        {currentPage === 'admin-panel' && (
          <div className="min-h-screen bg-[#F8FAFC] w-full flex flex-col">
            <LandingPageAdminPanel
              pageData={storeData}
              onUpdatePageData={(newData) => {
                persistActiveStoreData(newData);
                savePageToHistory(newData);
              }}
              orders={orders}
              onUpdateOrders={handleUpdateOrders}
              liveRequests={liveRequests}
              onUpdateLiveRequests={handleUpdateLiveRequests}
              planRequests={planRequests}
              onApprovePlanRequest={handleApprovePlanRequest}
              clientPlan={clientPlan}
              onViewLivePage={() => navigateTo('landing-page')}
              onExitToMainSite={() => navigateTo('home')}
            />
          </div>
        )}

        {/* 3. OWNER MASTER ADMIN PANEL (strictly akibali1361@gmail.com) */}
        {currentPage === 'owner-admin' && (
          <OwnerAdminPanel
            authUser={authUser}
            accessToken={authAccessToken}
            siteSettings={siteSettings}
            onUpdateSiteSettings={setSiteSettings}
            liveRequests={liveRequests}
            onUpdateLiveRequests={handleUpdateLiveRequests}
            planRequests={planRequests}
            onApprovePlanRequest={handleApprovePlanRequest}
            onDeletePlanRequest={handleDeletePlanRequest}
            totalOrdersCount={orders.length}
            onBackHome={() => navigateTo('home')}
            onOpenLogin={() => navigateTo('login')}
          />
        )}
      </main>

      {/* Universal Footer - Hidden on dedicated full screen views */}
      {!isFullStandaloneView && (
        <Footer
          onOpenConsultation={() => openFreshGenerator(null)}
          onNavigate={navigateTo}
        />
      )}

      {/* 2-Option Builder Mode Chooser (Ultra-Simple) */}
      {isModeChooserOpen && (
        <div
          onClick={() => setIsModeChooserOpen(false)}
          className="fixed inset-0 z-[85] bg-[#0F172A]/60 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[440px] bg-white border border-[#0F172A] rounded-[2px] shadow-[0_24px_60px_rgba(15,23,42,0.28)]"
          >
            <div className="px-6 py-5 border-b border-[#0F172A] flex items-center justify-between gap-4">
              <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
                কীভাবে পেজ বানাতে চান?
              </h2>
              <button
                type="button"
                onClick={() => setIsModeChooserOpen(false)}
                aria-label="বন্ধ করুন"
                className="w-9 h-9 rounded-[2px] border border-[#0F172A] bg-white hover:bg-[#0F172A] text-[#0F172A] hover:text-white flex items-center justify-center cursor-pointer shrink-0 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="divide-y divide-[#0F172A]">
              <button
                type="button"
                onClick={() => {
                  setIsModeChooserOpen(false);
                  setPreselectedTemplateId(null);
                  setIsEditingExistingPage(false);
                  setBuilderMode('form');
                  setIsConsultationOpen(true);
                }}
                className="group w-full px-6 py-6 flex items-center justify-between gap-4 text-left bg-white hover:bg-[#1D56DB] text-[#0F172A] hover:text-white transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-3.5 text-lg sm:text-xl font-bold">
                  <FileText className="w-5 h-5 shrink-0 text-[#1D56DB] group-hover:text-white transition-colors" />
                  <span>ফর্ম পূরণ করে</span>
                </span>
                <span className="text-xl font-bold">→</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsModeChooserOpen(false);
                  setPreselectedTemplateId(null);
                  setIsEditingExistingPage(false);
                  setBuilderMode('visual');
                  setIsConsultationOpen(true);
                }}
                className="group w-full px-6 py-6 flex items-center justify-between gap-4 text-left bg-white hover:bg-[#1D56DB] text-[#0F172A] hover:text-white transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-3.5 text-lg sm:text-xl font-bold">
                  <Paintbrush className="w-5 h-5 shrink-0 text-[#1D56DB] group-hover:text-white transition-colors" />
                  <span>নিজে ডিজাইন করুন</span>
                </span>
                <span className="text-xl font-bold">→</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Option 1: Simple Form Builder */}
      <ProductLandingPageGeneratorModal
        isOpen={isConsultationOpen && builderMode === 'form'}
        onClose={() => {
          setIsConsultationOpen(false);
          setBuilderMode('none');
        }}
        initialData={storeData}
        isEditingExisting={isEditingExistingPage}
        preselectedTemplateId={preselectedTemplateId}
        clientPlan={clientPlan}
        onOpenUpgradeModal={handleOpenUpgradeModal}
        authUser={authUser}
        onRequireLogin={handleRequireLoginForLivePage}
        onOpenLoginView={() => {
          setIsConsultationOpen(false);
          setBuilderMode('none');
          navigateTo('login');
        }}
        onSignOut={handleSignOut}
        onOpenProfile={() => setIsProfileModalOpen(true)}
        onOpenLiveChat={() => setIsLiveChatModalOpen(true)}
        onGenerated={(newData) => {
          persistActiveStoreData(newData);
          savePageToHistory(newData);
          setIsEditingExistingPage(true);
          const safeImages = Array.isArray(newData.productImages)
            ? newData.productImages.filter((img) => typeof img === 'string' && img.length <= 240000).slice(0, 8)
            : [];
          const safeInlineEdits = newData.inlineEdits
            ? Object.fromEntries(
                Object.entries(newData.inlineEdits).map(([k, v]) => [
                  k,
                  v && typeof v.src === 'string' && v.src.length > 240000
                    ? { ...v, src: undefined }
                    : v,
                ])
              )
            : undefined;
          fetch('/api/track/page', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              productTitle: newData.productTitle,
              templateId: newData.templateId || 'template-1',
              price: newData.offerPrice || newData.regularPrice || 0,
              regularPrice: newData.regularPrice || 0,
              offerPrice: newData.offerPrice || newData.regularPrice || 0,
              brandName: newData.brandName || '',
              whatsappNumber: newData.whatsappNumber || '',
              customSlug: newData.customSlug || '',
              creatorName:
                (authUser?.user_metadata?.full_name as string | undefined) ||
                authUser?.email?.split('@')[0] ||
                newData.brandName ||
                'ভিজিটর',
              creatorEmail: authUser?.email || '',
              pageData: {
                ...newData,
                productImages: safeImages,
                inlineEdits: safeInlineEdits,
              },
            }),
          }).catch(() => {});
        }}
        onNavigateToAdmin={() => {
          setBuilderMode('none');
          navigateTo('admin-panel');
        }}
        onNavigateToLivePage={() => {
          setBuilderMode('none');
          navigateTo('landing-page');
        }}
      />

      {/* Option 2: WordPress-Style Visual Page Editor */}
      <VisualPageEditor
        isOpen={isConsultationOpen && builderMode === 'visual'}
        onClose={() => {
          setIsConsultationOpen(false);
          setBuilderMode('none');
        }}
        initialData={storeData}
        isEditingExisting={isEditingExistingPage}
        preselectedTemplateId={preselectedTemplateId}
        onSave={(newData) => {
          persistActiveStoreData(newData);
          savePageToHistory(newData);
          setIsEditingExistingPage(true);
          const safeImages = Array.isArray(newData.productImages)
            ? newData.productImages.filter((img) => typeof img === 'string' && img.length <= 240000).slice(0, 8)
            : [];
          const safeInlineEdits = newData.inlineEdits
            ? Object.fromEntries(
                Object.entries(newData.inlineEdits).map(([k, v]) => [
                  k,
                  v && typeof v.src === 'string' && v.src.length > 240000
                    ? { ...v, src: undefined }
                    : v,
                ])
              )
            : undefined;
          fetch('/api/track/page', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              productTitle: newData.productTitle,
              templateId: newData.templateId || 'template-1',
              price: newData.offerPrice || newData.regularPrice || 0,
              regularPrice: newData.regularPrice || 0,
              offerPrice: newData.offerPrice || newData.regularPrice || 0,
              brandName: newData.brandName || '',
              whatsappNumber: newData.whatsappNumber || '',
              customSlug: newData.customSlug || '',
              creatorName:
                (authUser?.user_metadata?.full_name as string | undefined) ||
                authUser?.email?.split('@')[0] ||
                newData.brandName ||
                'ভিজিটর',
              creatorEmail: authUser?.email || '',
              pageData: {
                ...newData,
                productImages: safeImages,
                inlineEdits: safeInlineEdits,
              },
            }),
          }).catch(() => {});
        }}
        onOpenLivePage={(newData) => {
          persistActiveStoreData(newData);
          savePageToHistory(newData);
          setIsEditingExistingPage(true);
          setIsConsultationOpen(false);
          setBuilderMode('none');
          navigateTo('landing-page');
        }}
      />

      <PlanUpgradeModal
        isOpen={isPlanModalOpen}
        onClose={() => setIsPlanModalOpen(false)}
        initialPlan={selectedUpgradePlan}
        merchantHotline={
          siteSettings.paymentNumber ||
          import.meta.env.VITE_MERCHANT_PAYMENT_NUMBER ||
          '01869721691'
        }
        onSubmitRequest={handleSubmitPlanRequest}
        onActivateTrial={() => openFreshGenerator(null)}
        trialActive={Boolean(clientPlan.trialStartedAt)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenConsultation={() => openFreshGenerator(null)}
      />

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onOpenConsultation={() => openFreshGenerator(null)}
      />

      <ProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        authUser={authUser}
        clientPlan={clientPlan}
        onOpenLogin={() => {
          setIsConsultationOpen(false);
          navigateTo('login');
        }}
        onSignOut={handleSignOut}
        onOpenAdmin={() => {
          setIsConsultationOpen(false);
          navigateTo('admin-panel');
        }}
        onOpenUpgrade={() => handleOpenUpgradeModal('permanent')}
        isOwner={isOwner}
        onOpenOwnerAdmin={() => {
          setIsConsultationOpen(false);
          navigateTo('owner-admin');
        }}
      />

      {isLiveChatModalOpen && (
        <LiveChatPage
          onBack={() => setIsLiveChatModalOpen(false)}
          authUser={authUser}
        />
      )}
    </div>
  );
}

export default function App() {
  const publishedData =
    typeof window !== 'undefined'
      ? (window as unknown as { __CK_PUBLISHED_PAGE__?: LandingPageData }).__CK_PUBLISHED_PAGE__
      : undefined;

  if (publishedData && typeof publishedData === 'object') {
    return <PublishedLandingApp data={publishedData} />;
  }

  return <MainStudioApp />;
}
