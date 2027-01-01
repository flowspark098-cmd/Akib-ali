import React, { useState, useEffect } from 'react';
import { ArrowLeft, Check, Copy } from 'lucide-react';
import { PLAN_PRICING, PlanUpgradeRequest } from '../utils/subscriptionState';
import {
  FORM_INPUT_CLS,
  FORM_PRIMARY_BTN_CLS,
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

const SUPPORT_HOTLINE = '01804983626';
const SUPPORT_EMAIL = 'codekarigor2.0@gmail.com';

const toBnNum = (val: number | string) =>
  String(val).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);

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
  const [formError, setFormError] = useState('');
  const [copiedNumber, setCopiedNumber] = useState(false);
  const [submittedRequest, setSubmittedRequest] = useState<PlanUpgradeRequest | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSelectedPlan(initialPlan);
      setSubmittedRequest(null);
      setCopiedNumber(false);
      setFormError('');
    }
  }, [isOpen, initialPlan]);

  if (!isOpen) return null;

  const activeTier = selectedPlan === 'permanent' ? PLAN_PRICING.permanent : PLAN_PRICING.monthly;
  const supportDigits = SUPPORT_HOTLINE.replace(/\D/g, '');
  const waBase = `https://wa.me/${supportDigits.startsWith('0') ? `88${supportDigits}` : supportDigits}`;

  const handleCopyNumber = () => {
    try {
      navigator.clipboard.writeText(merchantHotline);
      setCopiedNumber(true);
      window.setTimeout(() => setCopiedNumber(false), 1800);
    } catch {}
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = clientName.trim();
    const cleanPhone = clientPhone.replace(/\s+/g, '').trim();
    const cleanTrx = trxId.trim().toUpperCase();

    if (cleanName.length < 2) {
      setFormError('আপনার নাম লিখুন।');
      return;
    }

    if (!/^(\+?88)?01[3-9]\d{8}$/.test(cleanPhone)) {
      setFormError('সঠিক ১১ সংখ্যার মোবাইল নম্বর দিন।');
      return;
    }

    if (cleanTrx.length < 6) {
      setFormError('সঠিক TrxID দিন।');
      return;
    }

    setFormError('');

    const newReq: PlanUpgradeRequest = {
      id: `CK-${Math.floor(100000 + Math.random() * 900000)}`,
      requestedPlan: selectedPlan,
      amount: activeTier.offerPrice,
      regularAmount: activeTier.offerPrice,
      discountPercent: 0,
      clientName: cleanName,
      clientPhone: cleanPhone,
      paymentMethod,
      trxId: cleanTrx,
      createdAt: new Date().toLocaleDateString('bn-BD', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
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
      {/* Header matching Code Karigor */}
      <header className="sticky top-0 z-10 bg-white border-b border-[#0F172A]">
        <div className="w-full max-w-[760px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#0F172A] hover:text-[#1D56DB] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>ফিরে যান</span>
          </button>

          <div className="flex items-center gap-2 shrink-0">
            <span className="w-6 h-6 rounded-full overflow-hidden shrink-0 block">
              <img
                src="/assets/aistudio/835102706_122121082125426474_1345048415319262704_n_be501be3.jpg"
                alt="Code Karigor"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover scale-[1.35] block"
              />
            </span>
            <span className="font-poster text-[13.5px] font-bold uppercase tracking-[0.02em] text-[#0F172A]">
              CODE KARIGOR
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-[640px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {submittedRequest ? (
          <div className="border-[1.5px] border-[#0F172A] bg-white p-6 sm:p-8 space-y-6">
            <div className="space-y-1.5 border-b border-[#0F172A] pb-4">
              <h1 className="text-xl sm:text-2xl font-black text-[#0F172A]">
                পেমেন্ট তথ্য জমা হয়েছে
              </h1>
              <p className="text-[13.5px] text-[#475569]">
                ইনভয়েস <span className="font-mono font-bold text-[#0F172A]">#{submittedRequest.id}</span> — যাচাই করেই আপনার পেজ চালু করে দেওয়া হবে।
              </p>
            </div>

            <div className="divide-y divide-[#E2E8F0] text-[13.5px]">
              <div className="py-2.5 flex justify-between gap-4">
                <span className="text-[#475569]">প্ল্যান</span>
                <span className="font-bold text-[#0F172A]">
                  {submittedRequest.requestedPlan === 'permanent'
                    ? 'লাইফটাইম (১টি পেজ)'
                    : 'মাসিক (১টি পেজ)'}
                </span>
              </div>
              <div className="py-2.5 flex justify-between gap-4 tabular-nums">
                <span className="text-[#475569]">পরিমাণ</span>
                <span className="font-bold text-[#0F172A]">৳{toBnNum(submittedRequest.amount)}</span>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <span className="text-[#475569]">মাধ্যম</span>
                <span className="font-mono font-bold uppercase text-[#0F172A]">
                  {submittedRequest.paymentMethod}
                </span>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <span className="text-[#475569]">নম্বর</span>
                <span className="font-mono font-bold text-[#0F172A]">
                  {submittedRequest.clientPhone}
                </span>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <span className="text-[#475569]">TrxID</span>
                <span className="font-mono font-bold text-[#0F172A]">
                  {submittedRequest.trxId}
                </span>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
              <a
                href={`${waBase}?text=${encodeURIComponent(
                  `ইনভয়েস: #${submittedRequest.id}\nপ্ল্যান: ${
                    submittedRequest.requestedPlan === 'permanent'
                      ? 'লাইফটাইম (৳১৯৯)'
                      : 'মাসিক (৳৪৯)'
                  }\nমাধ্যম: ${submittedRequest.paymentMethod}\nনম্বর: ${submittedRequest.clientPhone}\nTrxID: ${submittedRequest.trxId}\nনাম: ${submittedRequest.clientName}`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 h-11 px-4 bg-[#1D56DB] hover:bg-[#0F172A] text-white text-[13.5px] font-bold rounded-[2px] inline-flex items-center justify-center transition-colors"
              >
                WhatsApp-এ পাঠান →
              </a>
              <button
                type="button"
                onClick={onClose}
                className="h-11 px-6 bg-white hover:bg-[#0F172A] text-[#0F172A] hover:text-white border-[1.5px] border-[#0F172A] text-[13.5px] font-bold rounded-[2px] cursor-pointer transition-colors"
              >
                ফিরে যান
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Simple Heading */}
            <div className="space-y-1">
              <h1 className="text-[22px] sm:text-[26px] font-black text-[#0F172A] tracking-tight">
                প্ল্যান আপগ্রেড
              </h1>
              <p className="text-[13.5px] text-[#475569]">
                ড্রাফট তৈরি ও সেভ করা ফ্রি। পেজ লাইভ করার জন্য নিচের একটি প্ল্যান বেছে নিন।
              </p>
            </div>

            {/* Sharp 2-Option Plan Switch */}
            <div className="space-y-2.5">
              <div className="grid grid-cols-2 border-[1.5px] border-[#0F172A] divide-x-[1.5px] divide-[#0F172A]">
                <button
                  type="button"
                  onClick={() => setSelectedPlan('monthly')}
                  className={`p-4 sm:p-5 text-left transition-colors cursor-pointer ${
                    selectedPlan === 'monthly'
                      ? 'bg-[#0F172A] text-white'
                      : 'bg-white text-[#0F172A] hover:bg-[#F8FAFC]'
                  }`}
                >
                  <div className="text-[12px] font-bold opacity-80">মাসিক · ১টি পেজ</div>
                  <div className="mt-1 flex items-baseline gap-1.5 tabular-nums">
                    <span className="font-poster text-[28px] sm:text-[32px] font-bold leading-none">
                      ৳৪৯
                    </span>
                    <span className="text-[12px] opacity-80">/ মাস</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedPlan('permanent')}
                  className={`p-4 sm:p-5 text-left transition-colors cursor-pointer ${
                    selectedPlan === 'permanent'
                      ? 'bg-[#0F172A] text-white'
                      : 'bg-white text-[#0F172A] hover:bg-[#F8FAFC]'
                  }`}
                >
                  <div className="text-[12px] font-bold opacity-80">লাইফটাইম · ১টি পেজ</div>
                  <div className="mt-1 flex items-baseline gap-1.5 tabular-nums">
                    <span className="font-poster text-[28px] sm:text-[32px] font-bold leading-none">
                      ৳১৯৯
                    </span>
                    <span className="text-[12px] opacity-80">এককালীন</span>
                  </div>
                </button>
              </div>

              <p className="text-[13px] text-[#334155]">
                {selectedPlan === 'permanent'
                  ? 'একবার পেমেন্ট করলে আজীবন লাইভ থাকবে এবং সম্পূর্ণ HTML ফাইল ডাউনলোড করতে পারবেন।'
                  : '৩০ দিনের জন্য পেজটি লাইভ থাকবে, সাথে অ্যাডমিন প্যানেল ও যেকোনো সময় এডিট সুবিধা।'}
              </p>
            </div>

            {/* Payment Form Straight on White Canvas */}
            <form onSubmit={handleSubmit} className="border-t-[1.5px] border-[#0F172A] pt-7 space-y-6">
              {/* Payment Method */}
              <div className="space-y-2">
                <label className="block text-[14px] font-extrabold text-[#0F172A]">
                  পেমেন্ট মাধ্যম
                </label>
                <div className="grid grid-cols-2 border-[1.5px] border-[#0F172A] divide-x-[1.5px] divide-[#0F172A]">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('bkash')}
                    className={`h-11 text-[13.5px] font-bold cursor-pointer transition-colors ${
                      paymentMethod === 'bkash'
                        ? 'bg-[#0F172A] text-white'
                        : 'bg-white text-[#0F172A] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    bKash (বিকাশ)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('nagad')}
                    className={`h-11 text-[13.5px] font-bold cursor-pointer transition-colors ${
                      paymentMethod === 'nagad'
                        ? 'bg-[#0F172A] text-white'
                        : 'bg-white text-[#0F172A] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    Nagad (নগদ)
                  </button>
                </div>
              </div>

              {/* Plain Send Money Number Row */}
              <div className="border-y border-[#CBD5E1] py-4 space-y-1.5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[13px] text-[#475569]">
                    {paymentMethod === 'bkash' ? 'বিকাশ' : 'নগদ'} Send Money নম্বর (Personal)
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyNumber}
                    className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#1D56DB] hover:underline cursor-pointer shrink-0"
                  >
                    {copiedNumber ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>কপি হয়েছে</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>কপি</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="font-mono text-[22px] font-black text-[#0F172A] tracking-wide tabular-nums">
                  {merchantHotline}
                </div>
                <p className="text-[13px] text-[#334155]">
                  এই নম্বরে <strong className="text-[#0F172A]">৳{toBnNum(activeTier.offerPrice)}</strong> পাঠিয়ে নিচের ঘরগুলো পূরণ করুন।
                </p>
              </div>

              {formError && (
                <p className="text-[13px] font-bold text-[#DC2626]">{formError}</p>
              )}

              <div className="space-y-4">
                <FormField id="up-name" label="আপনার নাম" required>
                  <input
                    id="up-name"
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => {
                      setClientName(e.target.value);
                      if (formError) setFormError('');
                    }}
                    className={FORM_INPUT_CLS}
                  />
                </FormField>

                <FormField
                  id="up-phone"
                  label={`যে ${paymentMethod === 'bkash' ? 'বিকাশ' : 'নগদ'} নম্বর থেকে পাঠিয়েছেন`}
                  required
                >
                  <input
                    id="up-phone"
                    type="tel"
                    required
                    value={clientPhone}
                    onChange={(e) => {
                      setClientPhone(e.target.value);
                      if (formError) setFormError('');
                    }}
                    className={`${FORM_INPUT_CLS} font-mono`}
                  />
                </FormField>

                <FormField id="up-trx" label="Transaction ID (TrxID)" required>
                  <input
                    id="up-trx"
                    type="text"
                    required
                    value={trxId}
                    onChange={(e) => {
                      setTrxId(e.target.value);
                      if (formError) setFormError('');
                    }}
                    className={`${FORM_INPUT_CLS} font-mono uppercase`}
                  />
                </FormField>
              </div>

              <button type="submit" className={`${FORM_PRIMARY_BTN_CLS} w-full`}>
                <span>৳{toBnNum(activeTier.offerPrice)} পেমেন্ট জমা দিন →</span>
              </button>
            </form>

            {/* Plain Human Footer Contact */}
            <div className="border-t border-[#E2E8F0] pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[12.5px] text-[#475569]">
              <span>
                কথা বলতে চাইলে:{' '}
                <a href={`tel:${SUPPORT_HOTLINE}`} className="font-mono font-bold text-[#0F172A] hover:underline">
                  {SUPPORT_HOTLINE}
                </a>
                {' · '}
                <a
                  href={waBase}
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold text-[#1D56DB] hover:underline"
                >
                  WhatsApp
                </a>
                {' · '}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:underline">
                  {SUPPORT_EMAIL}
                </a>
              </span>

              {!trialActive && onActivateTrial && (
                <button
                  type="button"
                  onClick={() => {
                    onActivateTrial();
                    onClose();
                  }}
                  className="text-left sm:text-right font-bold text-[#0F172A] hover:text-[#1D56DB] underline underline-offset-4 cursor-pointer whitespace-nowrap"
                >
                  ৩ দিনের ফ্রি ট্রায়াল নিন
                </button>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
