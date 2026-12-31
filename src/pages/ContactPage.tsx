import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  Send,
  Plus,
  Minus,
  MessageCircle,
  ArrowUpRight,
} from 'lucide-react';
import {
  FORM_INPUT_CLS,
  FORM_SELECT_CLS,
  FORM_TEXTAREA_CLS,
  FORM_PRIMARY_BTN_CLS,
  FormField,
  FormCharCounter,
} from '../components/FormPrimitives';

interface ContactPageProps {
  onNavigateHome?: () => void;
  onNavigate?: (pageId: string) => void;
  supportPhone?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onNavigateHome,
  onNavigate,
  supportPhone = '01804983626',
}) => {
  const [lang, setLang] = useState<'BN' | 'EN'>('BN');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    serviceType: 'landing-page',
    budget: '৳১,৫০০ – ৳৩,০০০',
    timeline: '১৫ দিনের মধ্যে',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [refCode, setRefCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<'BN' | 'EN'>).detail;
      if (detail === 'BN' || detail === 'EN') setLang(detail);
    };
    window.addEventListener('ck-lang-change', handler);
    return () => window.removeEventListener('ck-lang-change', handler);
  }, []);

  const cleanPhone = supportPhone.replace(/[^0-9]/g, '');
  const waHref = cleanPhone.startsWith('88')
    ? `https://wa.me/${cleanPhone}`
    : `https://wa.me/88${cleanPhone}`;

  const faqs =
    lang === 'BN'
      ? [
          {
            q: 'একটি ল্যান্ডিং পেজ তৈরি ও লাইভ করতে কত সময় লাগে?',
            a: 'আমাদের বিল্ডার দিয়ে কয়েক মিনিটেই ল্যান্ডিং পেজ তৈরি ও HTML ডাউনলোড করা যায়। কাস্টম ডিজাইন বা পূর্ণাঙ্গ ই-কমার্স প্রোজেক্টে সাধারণত ৭ থেকে ২১ কর্মদিবস সময় লাগে।',
          },
          {
            q: 'পেমেন্ট কীভাবে সম্পন্ন করতে পারব?',
            a: 'বিকাশ, নগদ ও ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট করা যায়। কাজ শুরুর আগেই লিখিত বাজেট ও ডেলিভারি ধাপগুলো নিশ্চিত করা হয়।',
          },
          {
            q: 'প্রোজেক্ট ডেলিভারির পর কি সাপোর্ট পাওয়া যায়?',
            a: 'হ্যাঁ, প্রতিটি কাস্টম প্রোজেক্টে ৩০ দিনের ফ্রি পোস্ট-লঞ্চ সাপোর্ট ও যেকোনো কারিগরি সহায়তা দেওয়া হয়।',
          },
          {
            q: 'আগের ওয়েবসাইট বা ল্যান্ডিং পেজ কি নতুন করে সাজানো যাবে?',
            a: 'অবশ্যই। আপনার বর্তমান সাইট বা প্রোডাক্ট পেজকে আরও দ্রুতগতির, মোবাইল-ফ্রেন্ডলি ও আধুনিক কর্পোরেট ডিজাইনে রূপান্তর করা হয়।',
          },
        ]
      : [
          {
            q: 'How long does it take to launch a landing page?',
            a: 'With our studio builder, you can craft and export a single-product landing page in minutes. Custom agency and e-commerce builds typically take 7 to 21 business days.',
          },
          {
            q: 'What payment methods do you accept?',
            a: 'We accept bKash, Nagad, and bank transfer. Scope, budget, and milestones are confirmed in writing before work begins.',
          },
          {
            q: 'Do you provide support after delivery?',
            a: 'Yes. Every custom project includes 30 days of complimentary post-launch technical support.',
          },
          {
            q: 'Can you redesign my existing website or landing page?',
            a: 'Yes. We upgrade existing storefronts into fast, mobile-first, high-contrast modern web experiences.',
          },
        ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.name.trim() || !formData.email.trim()) {
      setError(
        lang === 'BN'
          ? 'অনুগ্রহ করে আপনার নাম ও ইমেইল ঠিকানা লিখুন।'
          : 'Please enter both your name and email address.'
      );
      return;
    }

    if (!formData.email.includes('@')) {
      setError(
        lang === 'BN'
          ? 'অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা লিখুন।'
          : 'Please provide a valid email address.'
      );
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const code = `CK-${Math.floor(100000 + Math.random() * 900000)}`;
      setRefCode(code);
      setLoading(false);
      setSubmitted(true);
    }, 450);
  };

  return (
    <div className="bg-white min-h-screen text-[#0F172A]">
      {/* Signature Top Royal-Blue Blueprint Bar */}
      <div className="h-[4px] w-full bg-[#1D56DB]" />

      {/* Corporate Masthead */}
      <section className="bg-white border-b-[1.5px] border-[#0F172A]">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 py-10 sm:py-14 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => (onNavigateHome ? onNavigateHome() : onNavigate?.('home'))}
              className="inline-flex items-center gap-2 text-[13px] font-bold text-[#0F172A] hover:text-[#1D56DB] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{lang === 'BN' ? 'হোমপেজে ফিরুন' : 'Back to Home'}</span>
            </button>

            <div className="flex items-center gap-3 text-[12.5px] font-medium text-[#475569]">
              <button
                type="button"
                onClick={() => onNavigate?.('privacy')}
                className="hover:text-[#1D56DB] transition-colors cursor-pointer"
              >
                {lang === 'BN' ? 'প্রাইভেসি পলিসি' : 'Privacy Policy'}
              </button>
              <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
              <button
                type="button"
                onClick={() => onNavigate?.('terms')}
                className="hover:text-[#1D56DB] transition-colors cursor-pointer"
              >
                {lang === 'BN' ? 'শর্তাবলি' : 'Terms'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="font-mono text-[11px] font-bold tracking-[0.08em] text-[#1D56DB]">
                CODE KARIGOR · {lang === 'BN' ? 'যোগাযোগ ডেস্ক' : 'CONTACT DESK'}
              </p>
              <h1
                className="font-bold text-[clamp(2rem,4.4vw,3.25rem)] leading-[1.08] tracking-[-0.02em] text-[#0F172A]"
                style={{ textWrap: 'balance' }}
              >
                {lang === 'BN'
                  ? 'আমাদের সাথে যোগাযোগ করুন'
                  : 'Connect with our studio team.'}
              </h1>
              <p className="text-[15px] leading-[1.65] text-[#475569] max-w-[54ch]">
                {lang === 'BN'
                  ? 'নতুন ল্যান্ডিং পেজ, কাস্টম ওয়েবসাইট কিংবা যেকোনো কারিগরি প্রশ্নের জন্য সরাসরি বার্তা পাঠান বা কল করুন।'
                  : 'Reach out for custom web builds, landing page setup, or direct technical support across Bangladesh.'}
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-3 border-[1.5px] border-[#0F172A] divide-x divide-[#0F172A] bg-[#F8FAFC]">
              <div className="p-3.5 sm:p-4">
                <p className="text-[11px] font-bold text-[#475569]">
                  {lang === 'BN' ? 'সাড়ার সময়' : 'Response'}
                </p>
                <p className="text-[13px] sm:text-[14px] font-extrabold text-[#0F172A] mt-1 tabular-nums">
                  {lang === 'BN' ? '২ ঘণ্টা' : '< 2 hrs'}
                </p>
              </div>
              <div className="p-3.5 sm:p-4">
                <p className="text-[11px] font-bold text-[#475569]">
                  {lang === 'BN' ? 'কার্যসময়' : 'Hours'}
                </p>
                <p className="text-[13px] sm:text-[14px] font-extrabold text-[#0F172A] mt-1 tabular-nums">
                  {lang === 'BN' ? '৯–২৩টা' : '9AM–11PM'}
                </p>
              </div>
              <div className="p-3.5 sm:p-4">
                <p className="text-[11px] font-bold text-[#475569]">
                  {lang === 'BN' ? 'এলাকা' : 'Region'}
                </p>
                <p className="text-[13px] sm:text-[14px] font-extrabold text-[#0F172A] mt-1">
                  {lang === 'BN' ? 'ঢাকা' : 'Dhaka, BD'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Split Architectural Container */}
      <section className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 py-12 sm:py-16">
        <div className="relative border-[1.5px] border-[#0F172A] bg-white grid grid-cols-1 lg:grid-cols-12">
          {/* Corner + Crop Marks */}
          <svg viewBox="0 0 11 11" aria-hidden="true" className="pointer-events-none absolute -top-[5.5px] -left-[5.5px] w-[11px] h-[11px] stroke-[#0F172A]" strokeWidth="1.2">
            <line x1="5.5" y1="0" x2="5.5" y2="11" />
            <line x1="0" y1="5.5" x2="11" y2="5.5" />
          </svg>
          <svg viewBox="0 0 11 11" aria-hidden="true" className="pointer-events-none absolute -top-[5.5px] -right-[5.5px] w-[11px] h-[11px] stroke-[#0F172A]" strokeWidth="1.2">
            <line x1="5.5" y1="0" x2="5.5" y2="11" />
            <line x1="0" y1="5.5" x2="11" y2="5.5" />
          </svg>
          <svg viewBox="0 0 11 11" aria-hidden="true" className="pointer-events-none absolute -bottom-[5.5px] -left-[5.5px] w-[11px] h-[11px] stroke-[#0F172A]" strokeWidth="1.2">
            <line x1="5.5" y1="0" x2="5.5" y2="11" />
            <line x1="0" y1="5.5" x2="11" y2="5.5" />
          </svg>
          <svg viewBox="0 0 11 11" aria-hidden="true" className="pointer-events-none absolute -bottom-[5.5px] -right-[5.5px] w-[11px] h-[11px] stroke-[#0F172A]" strokeWidth="1.2">
            <line x1="5.5" y1="0" x2="5.5" y2="11" />
            <line x1="0" y1="5.5" x2="11" y2="5.5" />
          </svg>

          {/* Left: Inquiry Form */}
          <div className="lg:col-span-7 p-6 sm:p-10">
            {!submitted ? (
              <div className="space-y-6">
                <div className="pb-4 border-b border-[#CBD5E1] flex items-baseline justify-between gap-4">
                  <div>
                    <span className="font-mono text-[11px] font-bold text-[#1D56DB] block">
                      01.
                    </span>
                    <h2 className="text-[20px] sm:text-[22px] font-extrabold text-[#0F172A] mt-0.5">
                      {lang === 'BN' ? 'প্রোজেক্ট ও যোগাযোগের ফর্ম' : 'Project & Inquiry Form'}
                    </h2>
                  </div>
                </div>

                {error && (
                  <div className="p-3 bg-[#FEF2F2] border-[1.5px] border-[#DC2626] rounded-[2px] text-[13px] font-bold text-[#DC2626]">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField
                      id="contact-name"
                      label={lang === 'BN' ? 'আপনার পুরো নাম' : 'Full Name'}
                      required
                    >
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={FORM_INPUT_CLS}
                      />
                    </FormField>

                    <FormField
                      id="contact-email"
                      label={lang === 'BN' ? 'ইমেইল ঠিকানা' : 'Email Address'}
                      required
                    >
                      <input
                        id="contact-email"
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
                      id="contact-phone"
                      label={lang === 'BN' ? 'মোবাইল / WhatsApp নম্বর' : 'Phone / WhatsApp'}
                    >
                      <input
                        id="contact-phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className={`${FORM_INPUT_CLS} font-mono`}
                      />
                    </FormField>

                    <FormField
                      id="contact-company"
                      label={lang === 'BN' ? 'শপ বা প্রতিষ্ঠানের নাম' : 'Brand / Company'}
                    >
                      <input
                        id="contact-company"
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className={FORM_INPUT_CLS}
                      />
                    </FormField>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <FormField
                      id="contact-service"
                      label={lang === 'BN' ? 'প্রয়োজনীয় সেবা' : 'Service'}
                    >
                      <select
                        id="contact-service"
                        value={formData.serviceType}
                        onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                        className={FORM_SELECT_CLS}
                      >
                        <option value="landing-page">
                          {lang === 'BN' ? 'ল্যান্ডিং পেজ ডিজাইন' : 'Landing Page'}
                        </option>
                        <option value="ecommerce-cart">
                          {lang === 'BN' ? 'ই-কমার্স ওয়েবসাইট' : 'E-Commerce Store'}
                        </option>
                        <option value="custom-laravel">
                          {lang === 'BN' ? 'কাস্টম Laravel সিস্টেম' : 'Custom Laravel'}
                        </option>
                        <option value="corporate-brand">
                          {lang === 'BN' ? 'কর্পোরেট ওয়েবসাইট' : 'Corporate Website'}
                        </option>
                      </select>
                    </FormField>

                    <FormField
                      id="contact-budget"
                      label={lang === 'BN' ? 'বাজেট সীমা' : 'Budget'}
                    >
                      <select
                        id="contact-budget"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className={FORM_SELECT_CLS}
                      >
                        <option value="৳৫০০ – ৳১,৫০০">৳৫০০ – ৳১,৫০০</option>
                        <option value="৳১,৫০০ – ৳৩,০০০">৳১,৫০০ – ৳৩,০০০</option>
                        <option value="৳৩,০০০ – ৳৫,০০০">৳৩,০০০ – ৳৫,০০০</option>
                        <option value="৳৫,০০০ – ৳১০,০০০">৳৫,০০০ – ৳১০,০০০</option>
                        <option value="৳১০,০০০+">৳১০,০০০+</option>
                      </select>
                    </FormField>

                    <FormField
                      id="contact-timeline"
                      label={lang === 'BN' ? 'সময়সীমা' : 'Timeline'}
                    >
                      <select
                        id="contact-timeline"
                        value={formData.timeline}
                        onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                        className={FORM_SELECT_CLS}
                      >
                        <option value="জরুরি (৭ দিন)">
                          {lang === 'BN' ? 'জরুরি (৭ দিন)' : 'Urgent (7 days)'}
                        </option>
                        <option value="১৫ দিনের মধ্যে">
                          {lang === 'BN' ? '১৫ দিনের মধ্যে' : 'Within 15 days'}
                        </option>
                        <option value="৩০ দিনের মধ্যে">
                          {lang === 'BN' ? '৩০ দিনের মধ্যে' : 'Within 30 days'}
                        </option>
                        <option value="আলোচনা সাপেক্ষে">
                          {lang === 'BN' ? 'আলোচনা সাপেক্ষে' : 'Flexible'}
                        </option>
                      </select>
                    </FormField>
                  </div>

                  <FormField
                    id="contact-message"
                    label={lang === 'BN' ? 'আপনার বার্তা বা বিবরণ' : 'Project Details'}
                    meta={<FormCharCounter current={formData.message.length} max={500} />}
                  >
                    <textarea
                      id="contact-message"
                      rows={5}
                      maxLength={500}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={FORM_TEXTAREA_CLS}
                    />
                  </FormField>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#CBD5E1]">
                    <p className="text-[12.5px] font-medium text-[#475569]">
                      {lang === 'BN'
                        ? 'আপনার তথ্য সম্পূর্ণ গোপনীয় রাখা হয়।'
                        : 'All inquiry details remain strictly confidential.'}
                    </p>
                    <button
                      type="submit"
                      disabled={loading}
                      className={FORM_PRIMARY_BTN_CLS}
                    >
                      <Send className="w-4 h-4 shrink-0" />
                      <span>
                        {loading
                          ? lang === 'BN'
                            ? 'পাঠানো হচ্ছে...'
                            : 'Sending...'
                          : lang === 'BN'
                          ? 'বার্তা পাঠান →'
                          : 'Send Message →'}
                      </span>
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="py-14 space-y-5 max-w-md mx-auto text-center">
                <div className="w-14 h-14 mx-auto border-[1.5px] border-[#1D56DB] bg-[#EFF6FF] text-[#1D56DB] flex items-center justify-center rounded-[2px]">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div className="space-y-2">
                  <p className="font-mono text-[11px] font-bold text-[#1D56DB] tracking-[0.06em]">
                    REF · {refCode}
                  </p>
                  <h2 className="text-[22px] font-extrabold text-[#0F172A]">
                    {lang === 'BN'
                      ? 'আপনার বার্তা গ্রহণ করা হয়েছে'
                      : 'Inquiry Received'}
                  </h2>
                  <p className="text-[14px] text-[#475569] leading-relaxed">
                    {lang === 'BN'
                      ? `ধন্যবাদ, ${formData.name}। আমাদের টিম ${formData.email} ঠিকানায় খুব দ্রুত যোগাযোগ করবে।`
                      : `Thank you, ${formData.name}. Our team will follow up at ${formData.email} shortly.`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ ...formData, message: '' });
                  }}
                  className={FORM_PRIMARY_BTN_CLS}
                >
                  {lang === 'BN' ? 'নতুন বার্তা পাঠান' : 'Send Another Message'}
                </button>
              </div>
            )}
          </div>

          {/* Right: Direct Corporate Contact Desk (Light Architectural Surface) */}
          <div className="lg:col-span-5 bg-[#F8FAFC] border-t-[1.5px] lg:border-t-0 lg:border-l-[1.5px] border-[#0F172A] p-6 sm:p-10 flex flex-col justify-between gap-10">
            <div className="space-y-6">
              <div className="pb-4 border-b border-[#CBD5E1]">
                <span className="font-mono text-[11px] font-bold text-[#1D56DB] block">
                  02.
                </span>
                <h2 className="text-[20px] sm:text-[22px] font-extrabold text-[#0F172A] mt-0.5">
                  {lang === 'BN' ? 'সরাসরি যোগাযোগ' : 'Direct Channels'}
                </h2>
              </div>

              <div className="divide-y divide-[#CBD5E1]">
                <a
                  href={`tel:${cleanPhone}`}
                  className="py-4 flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-10 h-10 border-[1.5px] border-[#0F172A] bg-white group-hover:bg-[#1D56DB] group-hover:border-[#1D56DB] group-hover:text-white flex items-center justify-center rounded-[2px] shrink-0 transition-colors">
                      <Phone className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[11.5px] font-bold text-[#475569]">
                        {lang === 'BN' ? 'ফোন / হটলাইন' : 'Phone Hotline'}
                      </span>
                      <span className="block font-mono text-[15px] font-bold text-[#0F172A] group-hover:text-[#1D56DB] transition-colors">
                        {supportPhone}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#475569] group-hover:text-[#1D56DB] shrink-0" />
                </a>

                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-10 h-10 border-[1.5px] border-[#0F172A] bg-white group-hover:bg-[#1D56DB] group-hover:border-[#1D56DB] group-hover:text-white flex items-center justify-center rounded-[2px] shrink-0 transition-colors">
                      <MessageCircle className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[11.5px] font-bold text-[#475569]">
                        WhatsApp
                      </span>
                      <span className="block text-[14.5px] font-bold text-[#0F172A] group-hover:text-[#1D56DB] transition-colors">
                        {lang === 'BN' ? 'সরাসরি চ্যাট শুরু করুন' : 'Start Direct Chat'}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#475569] group-hover:text-[#1D56DB] shrink-0" />
                </a>

                <a
                  href="mailto:codekarigor2.0@gmail.com"
                  className="py-4 flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-10 h-10 border-[1.5px] border-[#0F172A] bg-white group-hover:bg-[#1D56DB] group-hover:border-[#1D56DB] group-hover:text-white flex items-center justify-center rounded-[2px] shrink-0 transition-colors">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[11.5px] font-bold text-[#475569]">
                        {lang === 'BN' ? 'অফিসিয়াল ইমেইল' : 'Official Email'}
                      </span>
                      <span className="block text-[14px] font-bold text-[#0F172A] truncate group-hover:text-[#1D56DB] transition-colors">
                        codekarigor2.0@gmail.com
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#475569] group-hover:text-[#1D56DB] shrink-0" />
                </a>

                <div className="py-4 flex items-start gap-3.5">
                  <span className="w-10 h-10 border-[1.5px] border-[#0F172A] bg-white flex items-center justify-center rounded-[2px] shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="block text-[11.5px] font-bold text-[#475569]">
                      {lang === 'BN' ? 'অবস্থান ও সেবার পরিধি' : 'Location'}
                    </span>
                    <span className="block text-[14px] font-bold text-[#0F172A]">
                      {lang === 'BN'
                        ? 'ঢাকা, বাংলাদেশ (সারা দেশে অনলাইন সেবা)'
                        : 'Dhaka, Bangladesh (Nationwide Online Service)'}
                    </span>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <span className="w-10 h-10 border-[1.5px] border-[#0F172A] bg-white flex items-center justify-center rounded-[2px] shrink-0">
                    <Clock className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="block text-[11.5px] font-bold text-[#475569]">
                      {lang === 'BN' ? 'সাপোর্ট সময়সূচি' : 'Support Hours'}
                    </span>
                    <span className="block text-[14px] font-bold text-[#0F172A]">
                      {lang === 'BN'
                        ? 'প্রতিদিন সকাল ৯:০০ – রাত ১১:০০'
                        : 'Daily, 9:00 AM – 11:00 PM (BST)'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Process Strip */}
            <div className="pt-6 border-t-[1.5px] border-[#0F172A] space-y-3">
              <h3 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#0F172A]">
                {lang === 'BN' ? 'কাজের ধাপসমূহ' : 'How We Respond'}
              </h3>
              <ol className="space-y-2.5 text-[13.5px] text-[#334155]">
                <li className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[11px] font-bold text-[#1D56DB] shrink-0">01</span>
                  <span>{lang === 'BN' ? 'আপনার চাহিদা ও লক্ষ্য যাচাই' : 'Review scope and business goals'}</span>
                </li>
                <li className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[11px] font-bold text-[#1D56DB] shrink-0">02</span>
                  <span>{lang === 'BN' ? 'স্পষ্ট বাজেট ও সময়সীমা প্রস্তাব' : 'Share transparent quote and timeline'}</span>
                </li>
                <li className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[11px] font-bold text-[#1D56DB] shrink-0">03</span>
                  <span>{lang === 'BN' ? 'ডিজাইন, পরীক্ষা ও লাইভ হস্তান্তর' : 'Build, test, and deliver live'}</span>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Executive FAQ Ledger */}
      <section className="border-t-[1.5px] border-[#0F172A] bg-[#F8FAFC] py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="font-mono text-[11px] font-bold text-[#1D56DB] block">
                03.
              </span>
              <h2 className="text-[22px] sm:text-[26px] font-extrabold text-[#0F172A]">
                {lang === 'BN' ? 'সাধারণ জিজ্ঞাসা' : 'Frequently Asked Questions'}
              </h2>
            </div>
          </div>

          <div className="border-[1.5px] border-[#0F172A] bg-white divide-y divide-[#0F172A]">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#F8FAFC] transition-colors"
                  >
                    <span className="flex items-baseline gap-3.5 min-w-0">
                      <span className="font-mono text-[12px] font-bold text-[#1D56DB] shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="text-[14.5px] sm:text-[15.5px] font-bold text-[#0F172A]">
                        {faq.q}
                      </span>
                    </span>
                    <span className="w-8 h-8 border border-[#0F172A] rounded-[2px] flex items-center justify-center shrink-0 text-[#0F172A]">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-1 pl-12 sm:pl-[56px] text-[14px] text-[#475569] leading-[1.7] max-w-[75ch]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
