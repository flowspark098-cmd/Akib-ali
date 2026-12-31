import React, { useState } from 'react';
import { X, CheckCircle2, Send } from 'lucide-react';
import {
  FORM_INPUT_CLS,
  FORM_SELECT_CLS,
  FORM_TEXTAREA_CLS,
  FORM_PRIMARY_BTN_CLS,
  FORM_SECONDARY_BTN_CLS,
  FormField,
  FormSectionHeader,
  FormCharCounter,
  FormActionBar,
} from './FormPrimitives';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  preselectedService,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    serviceType: preselectedService || 'landing-page',
    budget: '৳১০,০০০ – ৳২৫,০০০',
    timeline: '১৫ দিনের মধ্যে',
    projectScope: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.name.trim() || !formData.email.trim()) {
      setError('অনুগ্রহ করে আপনার নাম এবং ইমেইল ঠিকানা লিখুন।');
      return;
    }

    if (!formData.email.includes('@')) {
      setError('অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা লিখুন।');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 500);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white border-[1.5px] border-[#0F172A] rounded-[var(--form-radius)] max-w-[560px] w-full p-5 sm:p-7 relative max-h-[92vh] overflow-y-auto"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 border-[1.5px] border-[#0F172A] bg-white hover:bg-[#0F172A] text-[#0F172A] hover:text-white rounded-[2px] flex items-center justify-center transition-colors cursor-pointer"
          aria-label="বন্ধ করুন"
        >
          <X className="w-4 h-4" />
        </button>

        {!submitted ? (
          <div className="space-y-6">
            <div className="pr-10">
              <FormSectionHeader
                title="ফ্রি কনসালটেশন বুক করুন"
              />
            </div>

            {error && (
              <div className="p-3 rounded-[2px] bg-rose-50 border-[1.5px] border-rose-700 text-xs text-rose-800 font-bold">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  id="consult-name"
                  label="আপনার নাম"
                  required
                >
                  <input
                    id="consult-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={FORM_INPUT_CLS}
                  />
                </FormField>

                <FormField
                  id="consult-email"
                  label="ইমেইল ঠিকানা"
                  required
                >
                  <input
                    id="consult-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={FORM_INPUT_CLS}
                  />
                </FormField>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  id="consult-phone"
                  label="মোবাইল / WhatsApp নম্বর"
                >
                  <input
                    id="consult-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`${FORM_INPUT_CLS} font-mono`}
                  />
                </FormField>

                <FormField
                  id="consult-company"
                  label="ব্র্যান্ড / প্রতিষ্ঠানের নাম"
                >
                  <input
                    id="consult-company"
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className={FORM_INPUT_CLS}
                  />
                </FormField>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <FormField id="consult-service" label="সার্ভিসের ধরন">
                  <select
                    id="consult-service"
                    value={formData.serviceType}
                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                    className={FORM_SELECT_CLS}
                  >
                    <option value="landing-page">ল্যান্ডিং পেজ ডিজাইন</option>
                    <option value="ecommerce-store">ই-কমার্স ওয়েবসাইট</option>
                    <option value="custom-laravel">কাস্টম Laravel প্ল্যাটফর্ম</option>
                    <option value="corporate-brand">কর্পোরেট ওয়েবসাইট</option>
                  </select>
                </FormField>

                <FormField id="consult-budget" label="আনুমানিক বাজেট">
                  <select
                    id="consult-budget"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className={FORM_SELECT_CLS}
                  >
                    <option value="৳৫,০০০ – ৳১০,০০০">৳৫,০০০ – ৳১০,০০০</option>
                    <option value="৳১০,০০০ – ৳২৫,০০০">৳১০,০০০ – ৳২৫,০০০</option>
                    <option value="৳২৫,০০০ – ৳৫০,০০০">৳২৫,০০০ – ৳৫০,০০০</option>
                    <option value="৳৫০,০০০+">৳৫০,০০০+</option>
                  </select>
                </FormField>

                <FormField id="consult-timeline" label="কাজের সময়সীমা">
                  <select
                    id="consult-timeline"
                    value={formData.timeline}
                    onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                    className={FORM_SELECT_CLS}
                  >
                    <option value="জরুরি (৭ দিন)">জরুরি (৭ দিন)</option>
                    <option value="১৫ দিনের মধ্যে">১৫ দিনের মধ্যে</option>
                    <option value="৩০ দিনের মধ্যে">৩০ দিনের মধ্যে</option>
                    <option value="আলোচনা সাপেক্ষে">আলোচনা সাপেক্ষে</option>
                  </select>
                </FormField>
              </div>

              <FormField
                id="consult-scope"
                label="প্রোজেক্টের সংক্ষিপ্ত বিবরণ"
                meta={<FormCharCounter current={formData.projectScope.length} max={500} />}
              >
                <textarea
                  id="consult-scope"
                  rows={4}
                  maxLength={500}
                  value={formData.projectScope}
                  onChange={(e) => setFormData({ ...formData, projectScope: e.target.value })}
                  className={FORM_TEXTAREA_CLS}
                />
              </FormField>

              <FormActionBar
                right={
                  <>
                    <button
                      type="button"
                      onClick={onClose}
                      className={FORM_SECONDARY_BTN_CLS}
                    >
                      বাতিল করুন
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className={FORM_PRIMARY_BTN_CLS}
                    >
                      <Send className="w-4 h-4 shrink-0" />
                      <span>{loading ? 'পাঠানো হচ্ছে...' : 'অনুরোধ পাঠান →'}</span>
                    </button>
                  </>
                }
              />
            </form>
          </div>
        ) : (
          <div className="py-8 space-y-5 text-center">
            <div className="w-14 h-14 border-[1.5px] border-[#1D56DB] bg-[#EFF6FF] text-[#1D56DB] mx-auto flex items-center justify-center rounded-[2px]">
              <CheckCircle2 className="w-7 h-7" />
            </div>

            <h3 className="text-xl font-extrabold text-[#0F172A]">
              কনসালটেশন অনুরোধ গৃহীত হয়েছে!
            </h3>

            <p className="text-sm text-[#475569] max-w-md mx-auto leading-relaxed">
              ধন্যবাদ, <strong className="text-[#0F172A]">{formData.name}</strong>। আমাদের টিম আপনার তথ্য পর্যালোচনা করে <strong className="text-[#0F172A]">{formData.email}</strong>-এ দ্রুত যোগাযোগ করবে।
            </p>

            <div className="bg-[#F8FAFC] border-[1.5px] border-[#0F172A] rounded-[2px] max-w-md mx-auto text-left text-xs divide-y divide-[#CBD5E1]">
              <div className="px-4 py-2.5 flex justify-between gap-2">
                <span className="text-[#475569]">সার্ভিস</span>
                <span className="font-bold text-[#0F172A]">{formData.serviceType}</span>
              </div>
              <div className="px-4 py-2.5 flex justify-between gap-2">
                <span className="text-[#475569]">বাজেট</span>
                <span className="font-bold text-[#0F172A]">{formData.budget}</span>
              </div>
              <div className="px-4 py-2.5 flex justify-between gap-2">
                <span className="text-[#475569]">সময়সীমা</span>
                <span className="font-bold text-[#0F172A]">{formData.timeline}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className={FORM_PRIMARY_BTN_CLS}
            >
              সম্পন্ন
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
