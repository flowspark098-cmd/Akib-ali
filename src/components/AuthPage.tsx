import React, { useState } from 'react';
import type { User } from '@supabase/supabase-js';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import {
  signInWithEmail,
  signUpWithEmail,
  signInWithGoogle,
  sendPasswordReset,
} from '../lib/supabase';
import {
  FORM_INPUT_CLS,
  FORM_PRIMARY_BTN_CLS,
  FORM_SECONDARY_BTN_CLS,
  FormField,
} from './FormPrimitives';

interface AuthPageProps {
  onBack: () => void;
  onAuthSuccess: (user: User) => void;
  hasPendingGeneration?: boolean;
  initialMode?: 'login' | 'signup';
}

export const AuthPage: React.FC<AuthPageProps> = ({
  onBack,
  onAuthSuccess,
  hasPendingGeneration = false,
  initialMode = 'login',
}) => {
  const [mode, setMode] = useState<'login' | 'signup' | 'reset'>(initialMode);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const switchMode = (nextMode: 'login' | 'signup' | 'reset') => {
    setMode(nextMode);
    setErrorMessage('');
    setSuccessMessage('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    const cleanEmail = email.trim();
    if (!cleanEmail) {
      setErrorMessage('অনুগ্রহ করে আপনার ইমেইল লিখুন।');
      return;
    }

    if (mode === 'reset') {
      setIsLoading(true);
      const { error } = await sendPasswordReset(cleanEmail);
      setIsLoading(false);
      if (error) {
        setErrorMessage(error);
      } else {
        setSuccessMessage(
          'পাসওয়ার্ড রিসেট করার লিংক আপনার ইমেইলে পাঠানো হয়েছে। অনুগ্রহ করে ইনবক্স চেক করুন।'
        );
      }
      return;
    }

    if (password.length < 6) {
      setErrorMessage('পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।');
      return;
    }

    if (mode === 'signup' && !fullName.trim()) {
      setErrorMessage('অনুগ্রহ করে আপনার নাম লিখুন।');
      return;
    }

    setIsLoading(true);
    if (mode === 'login') {
      const { user, error } = await signInWithEmail(cleanEmail, password);
      setIsLoading(false);
      if (error || !user) {
        setErrorMessage(error || 'লগইন করা সম্ভব হয়নি।');
        return;
      }
      onAuthSuccess(user);
    } else {
      const { user, needsEmailConfirmation, error } = await signUpWithEmail({
        email: cleanEmail,
        password,
        fullName,
      });
      setIsLoading(false);
      if (error) {
        setErrorMessage(error);
        return;
      }
      if (needsEmailConfirmation) {
        setSuccessMessage(
          'আপনার অ্যাকাউন্ট তৈরি হয়েছে! ইমেইল ইনবক্সে পাঠানো ভেরিফিকেশন লিংকে ক্লিক করে লগইন করুন।'
        );
        setMode('login');
        return;
      }
      if (user) {
        onAuthSuccess(user);
      }
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMessage('');
    setSuccessMessage('');
    setIsGoogleLoading(true);
    const { error } = await signInWithGoogle();
    if (error) {
      setIsGoogleLoading(false);
      setErrorMessage(error);
    }
  };

  return (
    <section className="relative min-h-[calc(100vh-64px)] bg-white py-6 sm:py-14 px-4 flex items-start sm:items-center justify-center">
      <div className="w-full max-w-[440px] bg-white">
        {/* Top Bar */}
        <div className="pb-4 border-b-[1.5px] border-[#0F172A] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F172A] hover:text-[#1D56DB] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>ফিরুন</span>
          </button>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full overflow-hidden shrink-0 block">
              <img
                src="/assets/aistudio/835102706_122121082125426474_1345048415319262704_n_be501be3.jpg"
                alt="Code Karigor"
                className="w-full h-full object-cover scale-[1.35] block"
              />
            </span>
            <span className="font-poster text-[13px] font-bold uppercase tracking-[0.03em] text-[#0F172A]">
              CODE KARIGOR
            </span>
          </div>
        </div>

        <div className="pt-6 space-y-5">
          {hasPendingGeneration && (
            <p className="text-xs font-bold text-[#1D56DB] bg-[#EFF6FF] border border-[#1D56DB] rounded-[2px] px-3 py-2.5 text-center">
              লাইভ পেজ দেখতে লগইন বা সাইন আপ করুন
            </p>
          )}

          {/* Mode Switcher */}
          {mode !== 'reset' ? (
            <div className="grid grid-cols-2 border border-[#0F172A] rounded-[2px] divide-x divide-[#0F172A]">
              <button
                type="button"
                onClick={() => switchMode('login')}
                className={`py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  mode === 'login'
                    ? 'bg-[#0F172A] text-white'
                    : 'bg-white text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
                }`}
              >
                লগইন
              </button>
              <button
                type="button"
                onClick={() => switchMode('signup')}
                className={`py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  mode === 'signup'
                    ? 'bg-[#0F172A] text-white'
                    : 'bg-white text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
                }`}
              >
                সাইন আপ
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between border-b border-[#0F172A] pb-3">
              <h1 className="text-lg font-black text-[#0F172A]">পাসওয়ার্ড রিসেট</h1>
              <button
                type="button"
                onClick={() => switchMode('login')}
                className="text-xs font-bold text-[#1D56DB] hover:underline cursor-pointer"
              >
                লগইন
              </button>
            </div>
          )}

          {/* Google Sign-In */}
          {mode !== 'reset' && (
            <>
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={isGoogleLoading || isLoading}
                className={`${FORM_SECONDARY_BTN_CLS} w-full`}
              >
                {isGoogleLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin text-[#1D56DB]" />
                ) : (
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                    />
                  </svg>
                )}
                <span>Google দিয়ে লগইন</span>
              </button>

              <div className="relative flex items-center justify-center">
                <div className="w-full border-t border-[#CBD5E1]" />
                <span className="bg-white px-3 font-mono text-[10px] font-bold uppercase text-[#64748B]">
                  অথবা
                </span>
              </div>
            </>
          )}

          {/* Alerts */}
          {errorMessage && (
            <div className="p-3 rounded-[2px] bg-rose-50 border border-rose-600 text-rose-800 text-xs font-semibold flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {successMessage && (
            <div className="p-3 rounded-[2px] bg-emerald-50 border border-emerald-600 text-emerald-800 text-xs font-semibold flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{successMessage}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <FormField
                id="auth-name"
                label="আপনার নাম"
                required
              >
                <input
                  id="auth-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={FORM_INPUT_CLS}
                />
              </FormField>
            )}

            <FormField
              id="auth-email"
              label="ইমেইল ঠিকানা"
              required
            >
              <input
                id="auth-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={FORM_INPUT_CLS}
              />
            </FormField>

            {mode !== 'reset' && (
              <FormField
                id="auth-password"
                label="পাসওয়ার্ড"
                required
                meta={
                  mode === 'login' ? (
                    <button
                      type="button"
                      onClick={() => switchMode('reset')}
                      className="text-xs font-bold text-[#1D56DB] hover:underline cursor-pointer"
                    >
                      ভুলে গেছেন?
                    </button>
                  ) : undefined
                }
              >
                <div className="relative">
                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`${FORM_INPUT_CLS} pr-11`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'পাসওয়ার্ড লুকান' : 'পাসওয়ার্ড দেখুন'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#475569] hover:text-[#0F172A] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </FormField>
            )}

            <div className="pt-2 border-t-[1.5px] border-[#0F172A]">
              <button
                type="submit"
                disabled={isLoading || isGoogleLoading}
                className={`${FORM_PRIMARY_BTN_CLS} w-full`}
              >
                {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>
                  {mode === 'reset'
                    ? 'রিসেট লিংক পাঠান →'
                    : mode === 'signup'
                      ? 'সাইন আপ করুন →'
                      : 'লগইন করুন →'}
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
