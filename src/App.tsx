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
import { GeneratedEcommerceLandingPage, LandingPageData, SavedLandingPageRecord } from './components/GeneratedEcommerceLandingPage';
import { LandingPageAdminPanel, OrderRecord, LivePublishRequest } from './components/LandingPageAdminPanel';
import { LandingTemplateId } from './data/landingTemplates';
import { ConsultationModal } from './components/ConsultationModal';
import { ProjectModal } from './components/ProjectModal';
import { ServiceModal } from './components/ServiceModal';
import { SERVICES_DATA, ServiceItem, PortfolioItem } from './data/agencyData';
import { Settings, ArrowLeft, Edit, Download, Send, X, CheckCircle2 } from 'lucide-react';
import { downloadSingleHtmlFile, generateFullLandingPageHtml } from './utils/exportLandingPageHtml';

const EMPTY_STORE_DATA: LandingPageData = {
  templateId: 'classic-green',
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
  paymentMethods: { bkash: false, nagad: false, cod: true },
  productImages: [],
};

export default function App() {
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
  const [reqDomainNote, setReqDomainNote] = useState('');
  const [reqSubmittedSuccess, setReqSubmittedSuccess] = useState(false);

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
    const tplKey = data.templateId || 'royal-maroon';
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
  };

  const handleUpdateLiveRequests = (updated: LivePublishRequest[]) => {
    setLiveRequests(updated);
    try {
      localStorage.setItem('ck_live_requests_v1', JSON.stringify(updated));
    } catch {}
  };

  const handleSubmitLiveRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqClientName.trim() || !reqClientPhone.trim()) return;

    const fullHtml = generateFullLandingPageHtml(storeData);
    const slug =
      storeData.customSlug ||
      (storeData.productTitle || 'client-page')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') ||
      `site-${Date.now()}`;

    const newReq: LivePublishRequest = {
      id: `REQ-${Math.floor(10000 + Math.random() * 90000)}`,
      clientName: reqClientName.trim(),
      clientPhone: reqClientPhone.trim(),
      domainPreference: reqDomainNote.trim() || undefined,
      productTitle: storeData.productTitle || 'ল্যান্ডিং পেজ',
      templateId: storeData.templateId || 'royal-maroon',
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
    setReqDomainNote('');
  };

  // Sync with browser hash routing for seamless back/forward navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (['home', 'services', 'portfolio', 'about-us', 'contact', 'blog', 'privacy', 'terms', 'landing-page', 'admin-panel'].includes(hash)) {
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

  const handleOpenServiceDetails = (serviceId: string) => {
    const item = SERVICES_DATA.find((s) => s.id === serviceId) || SERVICES_DATA[0];
    setSelectedService(item);
  };

  const openFreshGenerator = (tplId: LandingTemplateId | null = null) => {
    setPreselectedTemplateId(tplId);
    setIsEditingExistingPage(false);
    setIsConsultationOpen(true);
  };

  const openEditGenerator = () => {
    setPreselectedTemplateId(null);
    setIsEditingExistingPage(true);
    setIsConsultationOpen(true);
  };

  const handleQuickStartBuilder = (prefill: Partial<LandingPageData>) => {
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
    setPreselectedTemplateId(nextData.templateId || 'emerald-split');
    setIsEditingExistingPage(true);
    setIsConsultationOpen(true);
  };

  const isFullStandaloneView = currentPage === 'landing-page' || currentPage === 'admin-panel';

  return (
    <div className="min-h-screen bg-white text-[#000000] selection:bg-[#FD7F30] selection:text-white flex flex-col font-sans overflow-x-hidden">
      {/* Universal Top Header - Hidden on dedicated full screen landing page and admin panel */}
      {!isFullStandaloneView && (
        <Header
          currentPage={currentPage}
          onNavigate={navigateTo}
          onOpenConsultation={() => openFreshGenerator(null)}
        />
      )}

      {/* Main Dynamic View */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onOpenConsultation={() => openFreshGenerator(null)}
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
          <ContactPage />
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
          />
        )}

        {currentPage === 'terms' && (
          <LegalPage
            type="terms"
            onNavigateHome={() => navigateTo('home')}
          />
        )}

        {/* 1. STANDALONE 100% FULLSCREEN LIVE LANDING PAGE */}
        {currentPage === 'landing-page' && (
          <div className="min-h-screen bg-[#fcfaf7] w-full flex flex-col">
            {/* Top Admin Quick Bar — single compact line with small simple uniform buttons */}
            <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-md text-[#0F172A] px-3 sm:px-4 py-1.5 flex items-center justify-between gap-2 border-b border-[#E2E8F0] shadow-sm">
              <button
                onClick={() => navigateTo('home')}
                className="inline-flex items-center gap-1 text-[11px] font-bold bg-white hover:bg-slate-100 text-[#0F172A] px-2.5 py-1 rounded border border-[#CBD5E1] transition cursor-pointer shrink-0 whitespace-nowrap shadow-2xs"
              >
                <ArrowLeft className="w-3 h-3 shrink-0" />
                <span>ফিরুন</span>
              </button>

              <div className="flex items-center gap-1.5 shrink-0 overflow-x-auto">
                <button
                  onClick={() => {
                    setReqSubmittedSuccess(false);
                    setIsLiveRequestModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-bold bg-white hover:bg-slate-100 text-[#0F172A] px-2.5 py-1 rounded border border-[#CBD5E1] transition cursor-pointer shrink-0 whitespace-nowrap shadow-2xs"
                >
                  <Send className="w-3 h-3 shrink-0" />
                  <span>লাইভ রিকোয়েস্ট</span>
                </button>

                <button
                  onClick={() => downloadSingleHtmlFile(storeData)}
                  className="inline-flex items-center gap-1 text-[11px] font-bold bg-white hover:bg-slate-100 text-[#0F172A] px-2.5 py-1 rounded border border-[#CBD5E1] transition cursor-pointer shrink-0 whitespace-nowrap shadow-2xs"
                  title="ডাউনলোড"
                >
                  <Download className="w-3 h-3 shrink-0" />
                  <span>ডাউনলোড</span>
                </button>

                <button
                  onClick={() => navigateTo('admin-panel')}
                  className="inline-flex items-center gap-1 text-[11px] font-bold bg-white hover:bg-slate-100 text-[#0F172A] px-2.5 py-1 rounded border border-[#CBD5E1] transition cursor-pointer shrink-0 whitespace-nowrap shadow-2xs"
                >
                  <Settings className="w-3 h-3 shrink-0" />
                  <span>অ্যাডমিন</span>
                </button>

                <button
                  onClick={openEditGenerator}
                  className="inline-flex items-center gap-1 text-[11px] font-bold bg-white hover:bg-slate-100 text-[#0F172A] px-2.5 py-1 rounded border border-[#CBD5E1] transition cursor-pointer shrink-0 whitespace-nowrap shadow-2xs"
                >
                  <Edit className="w-3 h-3 shrink-0" />
                  <span>এডিট</span>
                </button>
              </div>
            </div>

            <GeneratedEcommerceLandingPage
              data={storeData}
              onBackToEditor={openEditGenerator}
              onOpenAdminPanel={() => navigateTo('admin-panel')}
              onPlaceOrder={handleAddNewOrder}
            />

            {/* Client Live Publish Request Modal */}
            {isLiveRequestModalOpen && (
              <div
                onClick={() => setIsLiveRequestModalOpen(false)}
                className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-[1px] flex items-center justify-center p-4"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="bg-white rounded-2xl max-w-md w-full p-5 sm:p-6 space-y-4 shadow-2xl border border-neutral-200"
                >
                  <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                    <div>
                      <h3 className="text-base font-extrabold text-neutral-900">পেজ লাইভ করার রিকোয়েস্ট পাঠান</h3>
                      <p className="text-xs text-neutral-500">
                        আপনার সম্পূর্ণ পেজের কোডসহ রিকোয়েস্টটি অ্যাডমিনের কাছে চলে যাবে।
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsLiveRequestModalOpen(false)}
                      className="p-1 text-neutral-400 hover:text-neutral-900 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {reqSubmittedSuccess ? (
                    <div className="py-5 text-center space-y-3">
                      <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <h4 className="text-sm font-extrabold text-neutral-900">
                        আপনার লাইভ রিকোয়েস্ট সফলভাবে জমা হয়েছে!
                      </h4>
                      <p className="text-xs text-neutral-600">
                        অ্যাডমিন প্যানেলের "লাইভ রিকোয়েস্ট ও GitHub" সেকশনে আপনার সম্পূর্ণ পেজের কোড পৌঁছে গেছে।
                      </p>
                      <button
                        type="button"
                        onClick={() => setIsLiveRequestModalOpen(false)}
                        className="px-5 py-2 bg-neutral-900 text-white text-xs font-bold rounded-lg cursor-pointer"
                      >
                        ঠিক আছে
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmitLiveRequest} className="space-y-3">
                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-neutral-700">আপনার নাম *</label>
                        <input
                          type="text"
                          required
                          value={reqClientName}
                          onChange={(e) => setReqClientName(e.target.value)}
                          placeholder="আপনার পুরো নাম লিখুন"
                          className="w-full px-3 py-2 rounded-lg border border-neutral-300 text-sm text-neutral-900"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-neutral-700">WhatsApp / মোবাইল নম্বর *</label>
                        <input
                          type="tel"
                          required
                          value={reqClientPhone}
                          onChange={(e) => setReqClientPhone(e.target.value)}
                          placeholder="01XXXXXXXXX"
                          className="w-full px-3 py-2 rounded-lg border border-neutral-300 text-sm text-neutral-900 font-mono"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="block text-xs font-bold text-neutral-700">পছন্দের ডোমেইন / বিশেষ নোট (ঐচ্ছিক)</label>
                        <input
                          type="text"
                          value={reqDomainNote}
                          onChange={(e) => setReqDomainNote(e.target.value)}
                          placeholder="যেমন: myshop.com বা জরুরি লাইভ চাই"
                          className="w-full px-3 py-2 rounded-lg border border-neutral-300 text-sm text-neutral-900"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 bg-[#C4532E] hover:bg-[#AE4624] text-white text-sm font-extrabold rounded-xl cursor-pointer transition"
                      >
                        লাইভ রিকোয়েস্ট পাঠান
                      </button>
                    </form>
                  )}
                </div>
              </div>
            )}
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
              onViewLivePage={() => navigateTo('landing-page')}
              onExitToMainSite={() => navigateTo('home')}
            />
          </div>
        )}
      </main>

      {/* Universal Footer - Hidden on dedicated full screen views */}
      {!isFullStandaloneView && (
        <Footer
          onOpenConsultation={() => openFreshGenerator(null)}
          onNavigate={navigateTo}
        />
      )}

      {/* Interactive Global Modals */}
      <ProductLandingPageGeneratorModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        initialData={storeData}
        isEditingExisting={isEditingExistingPage}
        preselectedTemplateId={preselectedTemplateId}
        onGenerated={(newData) => {
          persistActiveStoreData(newData);
          savePageToHistory(newData);
          setIsEditingExistingPage(true);
        }}
        onNavigateToAdmin={() => {
          navigateTo('admin-panel');
        }}
        onNavigateToLivePage={() => {
          navigateTo('landing-page');
        }}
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
    </div>
  );
}
