import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Lock,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { PLAN_PRICING, PlanUpgradeRequest } from '../utils/subscriptionState';
import {
  FORM_INPUT_CLS,
  FORM_PRIMARY_BTN_CLS,
  FORM_PANEL_CLS,
  FormField,
} from './FormPrimitives';

interface PlanUpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPlan: 'monthly' | 'permanent';
  merchantHotline?: string;
  onSubmitRequest: (req: PlanUpgradeRequest) => void;
  onActivateTrial?: () => void;
  trialActive?: boolean;
}

export const PlanUpgradeModal: React.FC<PlanUpgradeModalProps> = ({
  isOpen,
  onClose,
  initialPlan,
  merchantHotline = '01869721691',
  onSubmitRequest,
  onActivateTrial,
  trialActive = false,
}) => {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'permanent'>(initialPlan);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'bkash' | 'nagad'>('bkash');
  const [trxId, setTrxId] = useState('');
  const [copiedNumber, setCopiedNumber] = useState(false);
  const [submittedRequest, setSubmittedRequest] = useState<PlanUpgradeRequest | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSelectedPlan(initialPlan);
      setSubmittedRequest(null);
      setCopiedNumber(false);
    }
  }, [isOpen, initialPlan]);

  if (!isOpen) return null;

  const activeTier = selectedPlan === 'permanent' ? PLAN_PRICING.permanent : PLAN_PRICING.monthly;
  const savings = activeTier.regularPrice - activeTier.offerPrice;
  const cleanDigits = merchantHotline.replace(/\D/g, '');
  const waHref = `https://wa.me/${cleanDigits.startsWith('0') ? `88${cleanDigits}` : cleanDigits}`;

  const handleCopyNumber = () => {
    try {
      navigator.clipboard.writeText(merchantHotline);
      setCopiedNumber(true);
      window.setTimeout(() => setCopiedNumber(false), 2000);
    } catch {}
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientPhone.trim()) return;

    const cleanTrx = trxId.trim().toUpperCase() || 'PENDING-VERIFY';

    const newReq: PlanUpgradeRequest = {
      id: `CK-${Math.floor(100000 + Math.random() * 900000)}`,
      requestedPlan: selectedPlan,
      amount: activeTier.offerPrice,
      regularAmount: activeTier.regularPrice,
      discountPercent: activeTier.discountPercent,
      clientName: clientName.trim(),
      clientPhone: clientPhone.trim(),
      paymentMethod,
      trxId: cleanTrx,
      createdAt: new Date().toLocaleDateString('bn-BD', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      }),
      status: 'pending',
    };

    onSubmitRequest(newReq);
    setSubmittedRequest(newReq);
  };

  return (
    <div className="fixed inset-0 z-[80] bg-white text-[#0F172A] overflow-y-auto flex flex-col antialiased">
      {/* Top Bar matching HomePage Header */}
      <header className="sticky top-0 z-10 bg-white border-b border-[#0F172A]">
        <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-[2px] border border-[#0F172A] bg-white hover:bg-[#0F172A] text-[#0F172A] hover:text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
              <span>ফিরে যান</span>
            </button>

            <div className="flex items-center gap-2 min-w-0">
              <span className="w-7 h-7 rounded-full overflow-hidden shrink-0 hidden sm:block">
                <img
                  src="/assets/aistudio/835102706_122121082125426474_1345048415319262704_n_be501be3.jpg"
                  alt="Code Karigor"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover scale-[1.35] block"
                />
              </span>
              <span className="font-poster text-sm sm:text-base font-bold uppercase tracking-[0.02em] text-[#0F172A] truncate">
                CODE KARIGOR CHECKOUT
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase text-[#475569] shrink-0 whitespace-nowrap">
            <Lock className="w-3.5 h-3.5 text-[#1D56DB]" />
            <span>নিরাপদ অর্ডার</span>
          </div>
        </div>
      </header>

      {/* Main Checkout Content */}
      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {submittedRequest ? (
          <div className="max-w-xl mx-auto bg-white border border-[#0F172A] rounded-[2px] p-6 sm:p-9 space-y-6 shadow-[0_18px_48px_rgba(15,23,42,0.08)]">
            <div className="flex items-start gap-4 border-b border-[#0F172A] pb-5">
              <div className="w-11 h-11 rounded-[2px] bg-[#EFF6FF] border border-[#1D56DB] text-[#1D56DB] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h2 className="text-xl sm:text-2xl font-black text-[#0F172A]">
                  ধন্যবাদ, {submittedRequest.clientName}
                </h2>
                <p className="text-xs sm:text-sm text-[#475569]">
                  আপনার ইনভয়েস আইডি <strong className="font-mono text-[#0F172A]">{submittedRequest.id}</strong> সংরক্ষিত হয়েছে। যাচাই সম্পন্ন হলেই আপনার প্ল্যান চালু হয়ে যাবে।
                </p>
              </div>
            </div>

            <div className="bg-[#F8FAFC] border border-[#0F172A] rounded-[2px] divide-y divide-[#CBD5E1] text-xs sm:text-sm text-[#0F172A] tabular-nums">
              <div className="px-4 py-2.5 flex justify-between gap-4">
                <span className="text-[#475569]">প্ল্যানের নাম</span>
                <strong>
                  {submittedRequest.requestedPlan === 'permanent'
                    ? 'পার্মানেন্ট — ১টি ল্যান্ডিং পেজ'
                    : 'মাসিক প্রো — ১টি ল্যান্ডিং পেজ'}
                </strong>
              </div>
              <div className="px-4 py-2.5 flex justify-between gap-4">
                <span className="text-[#475569]">প্রদেয় মূল্য (৮৭% ছাড়ে)</span>
                <strong className="text-[#1D56DB]">৳{submittedRequest.amount}</strong>
              </div>
              <div className="px-4 py-2.5 flex justify-between gap-4">
                <span className="text-[#475569]">পেমেন্ট মাধ্যম</span>
                <span className="font-mono font-bold uppercase">{submittedRequest.paymentMethod}</span>
              </div>
              <div className="px-4 py-2.5 flex justify-between gap-4">
                <span className="text-[#475569]">TrxID / রেফারেন্স</span>
                <span className="font-mono font-bold">{submittedRequest.trxId}</span>
              </div>
              <div className="px-4 py-2.5 flex justify-between gap-4">
                <span className="text-[#475569]">মোবাইল নম্বর</span>
                <span className="font-mono font-bold">{submittedRequest.clientPhone}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={`${waHref}?text=${encodeURIComponent(
                  `আসসালামু আলাইকুম, আমি Code Karigor-এ প্ল্যান অর্ডার করেছি।\nইনভয়েস: #${submittedRequest.id}\nপ্ল্যান: ${
                    submittedRequest.requestedPlan === 'permanent'
                      ? 'পার্মানেন্ট — ১টি পেজ (৳১৯৯)'
                      : 'মাসিক — ১টি পেজ (৳৪৯)'
                  }\nমাধ্যম: ${submittedRequest.paymentMethod.toUpperCase()}\nTrxID: ${submittedRequest.trxId}\nনাম: ${submittedRequest.clientName}\nফোন: ${submittedRequest.clientPhone}`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 h-11 px-4 bg-[#1D56DB] hover:bg-[#0F172A] text-white text-xs sm:text-sm font-bold rounded-[2px] inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>হোয়াটসঅ্যাপে ইনভয়েস কনফার্ম করুন</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="h-11 px-6 bg-white hover:bg-[#0F172A] text-[#0F172A] hover:text-white border border-[#0F172A] text-xs sm:text-sm font-bold rounded-[2px] cursor-pointer transition-colors"
              >
                ড্যাশবোর্ডে ফিরুন
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT COLUMN: Plan Selection & Details */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-1.5">
                <h1 className="text-2xl sm:text-3xl font-black text-[#0F172A] leading-snug">
                  ১টি ল্যান্ডিং পেজ লাইভ করার প্যাকেজ বেছে নিন
                </h1>
                <p className="text-sm font-medium text-[#475569]">
                  ড্রাফট পেজ তৈরি ও সেভ করা সম্পূর্ণ ফ্রি — যত বেশি পেজ লাইভ করবেন, প্রতিটির জন্য আলাদা চার্জ প্রযোজ্য।
                </p>
              </div>

              {/* Clean 2-Option Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-2 border border-[#0F172A] divide-y sm:divide-y-0 sm:divide-x divide-[#0F172A] bg-white rounded-[2px]">
                <button
                  type="button"
                  onClick={() => setSelectedPlan('monthly')}
                  className={`p-5 sm:p-6 text-left transition-colors cursor-pointer flex flex-col justify-between gap-4 ${
                    selectedPlan === 'monthly'
                      ? 'bg-[#EFF6FF] ring-inset ring-2 ring-[#1D56DB]'
                      : 'bg-white hover:bg-[#F8FAFC]'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11.5px] font-extrabold uppercase">
                      <span className="text-[#0F172A]">01 · মাসিক (১টি পেজ)</span>
                      <span className="text-[#1D56DB]">৮৭% ছাড়</span>
                    </div>
                    <div className="flex items-baseline gap-2 tabular-nums">
                      <span className="font-poster text-3xl font-bold text-[#0F172A]">৳৪৯</span>
                      <span className="text-xs font-bold text-[#334155]">/ মাস · প্রতি পেজ</span>
                      <span className="text-xs line-through text-[#64748B]">৳৩৭৯</span>
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedPlan('permanent')}
                  className={`p-5 sm:p-6 text-left transition-colors cursor-pointer flex flex-col justify-between gap-4 ${
                    selectedPlan === 'permanent'
                      ? 'bg-[#EFF6FF] ring-inset ring-2 ring-[#1D56DB]'
                      : 'bg-white hover:bg-[#F8FAFC]'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11.5px] font-extrabold uppercase">
                      <span className="text-[#0F172A]">02 · পার্মানেন্ট (১টি পেজ)</span>
                      <span className="text-[#1D56DB]">জনপ্রিয়</span>
                    </div>
                    <div className="flex items-baseline gap-2 tabular-nums">
                      <span className="font-poster text-3xl font-bold text-[#0F172A]">৳১৯৯</span>
                      <span className="text-xs font-bold text-[#334155]">এককালীন · প্রতি পেজ</span>
                      <span className="text-xs line-through text-[#64748B]">৳১,৫৩০</span>
                    </div>
                  </div>
                </button>
              </div>

              {/* Included Features Summary */}
              <div className="bg-white border border-[#0F172A] rounded-[2px] p-5 sm:p-6 space-y-4">
                <h2 className="text-sm font-bold text-[#0F172A] border-b border-[#E2E8F0] pb-3 uppercase tracking-[0.02em]">
                  {activeTier.title} প্যাকেজে যা যা থাকছে
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeTier.features.map((feat) => (
                    <div key={feat} className="flex items-start gap-2.5 text-sm text-[#1E293B]">
                      <Check className="w-4 h-4 text-[#1D56DB] shrink-0 mt-0.5" strokeWidth={2.5} />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {!trialActive && onActivateTrial && (
                  <div className="pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3 text-xs">
                    <span className="text-[#475569]">
                      এখনই পেমেন্ট না করে আগে যাচাই করতে চান?
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onActivateTrial();
                        onClose();
                      }}
                      className="font-bold text-[#1D56DB] hover:underline underline-offset-4 cursor-pointer"
                    >
                      আগে ৩ দিনের ফ্রি ট্রায়াল চালু করুন →
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT COLUMN: Clean Invoice & Payment Form */}
            <div className="lg:col-span-5">
              <div className={`${FORM_PANEL_CLS} space-y-5`}>
                <div className="border-b-2 border-[#0F172A] pb-3">
                  <h2 className="text-lg sm:text-xl font-black text-[#0F172A]">
                    অর্ডার ও পেমেন্ট তথ্য
                  </h2>
                </div>

                {/* Itemized Price Breakdown */}
                <div className="border-y border-[#CBD5E1] py-3.5 space-y-2 text-sm tabular-nums">
                  <div className="flex justify-between text-[#475569]">
                    <span>{activeTier.title} (রেগুলার মূল্য)</span>
                    <span>৳{activeTier.regularPrice}</span>
                  </div>
                  <div className="flex justify-between text-[#1D56DB] font-semibold">
                    <span>৮৭% লঞ্চ ডিসকাউন্ট</span>
                    <span>- ৳{savings}</span>
                  </div>
                  <div className="pt-2 border-t border-[#E2E8F0] flex justify-between items-baseline text-base font-bold text-[#0F172A]">
                    <span>সর্বমোট প্রদেয়</span>
                    <span className="font-poster text-2xl text-[#1D56DB]">৳{activeTier.offerPrice}</span>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Payment Method Selector */}
                  <div className="space-y-1.5">
                    <label className="block text-[14px] sm:text-[15px] font-extrabold text-[#0F172A]">
                      পেমেন্ট মাধ্যম বেছে নিন <span className="text-[#DC2626] font-black">*</span>
                    </label>
                    <div className="grid grid-cols-2 border-[1.5px] border-[#0F172A] divide-x-[1.5px] divide-[#0F172A] rounded-[2px]">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('bkash')}
                        className={`h-[46px] px-3 text-sm font-bold cursor-pointer transition-colors ${
                          paymentMethod === 'bkash'
                            ? 'bg-[#0F172A] text-white'
                            : 'bg-white text-[#475569] hover:text-[#0F172A]'
                        }`}
                      >
                        bKash (বিকাশ)
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('nagad')}
                        className={`h-[46px] px-3 text-sm font-bold cursor-pointer transition-colors ${
                          paymentMethod === 'nagad'
                            ? 'bg-[#0F172A] text-white'
                            : 'bg-white text-[#475569] hover:text-[#0F172A]'
                        }`}
                      >
                        Nagad (নগদ)
                      </button>
                    </div>
                  </div>

                  {/* Merchant Number Section (No nested box) */}
                  <div className="border-b border-[#CBD5E1] pb-4 space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#334155]">
                        {paymentMethod === 'bkash' ? 'বিকাশ' : 'নগদ'} Send Money নম্বর:
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyNumber}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#1D56DB] hover:underline cursor-pointer"
                      >
                        {copiedNumber ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-600">কপি হয়েছে</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>নম্বর কপি</span>
                          </>
                        )}
                      </button>
                    </div>
                    <div className="font-mono text-lg font-black text-[#0F172A] tracking-wide tabular-nums">
                      {merchantHotline}
                    </div>
                    <p className="text-[13px] font-bold text-[#0F172A] leading-snug">
                      এই নম্বরে <strong className="text-[#1D56DB]">৳{activeTier.offerPrice}</strong> Send Money করে নিচের ফর্মটি সাবমিট করুন।
                    </p>
                  </div>

                  <div className="space-y-4">
                    <FormField
                      id="up-name"
                      label="আপনার নাম"
                      required
                    >
                      <input
                        id="up-name"
                        type="text"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        className={FORM_INPUT_CLS}
                      />
                    </FormField>

                    <FormField
                      id="up-phone"
                      label="WhatsApp / মোবাইল নম্বর"
                      required
                    >
                      <input
                        id="up-phone"
                        type="tel"
                        required
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        className={`${FORM_INPUT_CLS} font-mono`}
                      />
                    </FormField>

                    <FormField
                      id="up-trx"
                      label="ট্রানজেকশন আইডি (ঐচ্ছিক)"
                    >
                      <input
                        id="up-trx"
                        type="text"
                        value={trxId}
                        onChange={(e) => setTrxId(e.target.value)}
                        className={`${FORM_INPUT_CLS} font-mono uppercase`}
                      />
                    </FormField>
                  </div>

                  <div className="pt-3 border-t-[1.5px] border-[#0F172A]">
                    <button
                      type="submit"
                      className={`${FORM_PRIMARY_BTN_CLS} w-full`}
                    >
                      <ShieldCheck className="w-4 h-4 shrink-0" />
                      <span>
                        {selectedPlan === 'permanent'
                          ? '৳১৯৯ অর্ডার সম্পন্ন করুন →'
                          : '৳৪৯/মাস অর্ডার সম্পন্ন করুন →'}
                      </span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
