import React from 'react';
import type { User } from '@supabase/supabase-js';
import {
  X,
  User as UserIcon,
  LogIn,
  LogOut,
  Settings,
  ShieldCheck,
} from 'lucide-react';
import { ClientPlanState } from '../utils/subscriptionState';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  authUser: User | null;
  clientPlan: ClientPlanState;
  onOpenLogin: () => void;
  onSignOut: () => void;
  onOpenAdmin: () => void;
  onOpenUpgrade: () => void;
  isOwner?: boolean;
  onOpenOwnerAdmin?: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  authUser,
  clientPlan,
  onOpenLogin,
  onSignOut,
  onOpenAdmin,
  onOpenUpgrade,
  isOwner = false,
  onOpenOwnerAdmin,
}) => {
  if (!isOpen) return null;

  const displayName =
    (authUser?.user_metadata?.full_name as string | undefined) ||
    authUser?.email?.split('@')[0] ||
    'ব্যবহারকারী';
  const initial = displayName.trim().charAt(0).toUpperCase() || 'U';
  const planLabel = isOwner
    ? 'ওনার অ্যাকাউন্ট · সব পেজ ফ্রি'
    : clientPlan.tier === 'permanent'
      ? 'পার্মানেন্ট (১টি পেজ)'
      : clientPlan.tier === 'monthly'
        ? 'মাসিক (১টি পেজ)'
        : 'ফ্রি ড্রাফট';

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[90] bg-[#0F172A]/65 backdrop-blur-[2px] p-3 sm:p-4 flex items-center justify-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[440px] bg-white border-[1.5px] border-[#0F172A] rounded-[2px] overflow-hidden text-[#0F172A] shadow-[0_24px_60px_rgba(15,23,42,0.28)]"
      >
        <div className="h-[4px] w-full bg-[#1D56DB]" />
        <div className="px-5 py-4 border-b-[1.5px] border-[#0F172A] flex items-center justify-between gap-3 bg-white">
          <div className="min-w-0">
            <span className="font-mono text-[10px] font-bold tracking-[0.08em] text-[#1D56DB] block">
              ACCOUNT // PROFILE
            </span>
            <h2 className="text-[17px] sm:text-[18px] font-black text-[#0F172A] leading-tight">
              প্রোফাইল
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="বন্ধ করুন"
            className="w-9 h-9 border-[1.5px] border-[#0F172A] rounded-[2px] bg-white hover:bg-[#0F172A] text-[#0F172A] hover:text-white flex items-center justify-center cursor-pointer shrink-0 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {authUser ? (
          <div className="p-5 space-y-4">
            <div className="flex items-center gap-3.5 pb-4 border-b border-[#CBD5E1]">
              <div className="w-12 h-12 border-[1.5px] border-[#0F172A] rounded-[2px] bg-[#1D56DB] text-white font-display text-xl font-black flex items-center justify-center shrink-0">
                {initial}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[15px] font-extrabold truncate text-[#0F172A]">{displayName}</p>
                <p className="text-[12.5px] font-medium text-[#475569] truncate">{authUser.email}</p>
                <span className="inline-block mt-1.5 px-2 py-0.5 text-[11px] font-bold border border-[#1D56DB] rounded-[2px] bg-[#EFF6FF] text-[#1D56DB]">
                  {planLabel}
                </span>
              </div>
            </div>

            <div className="space-y-2.5">
              {isOwner && onOpenOwnerAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenOwnerAdmin();
                  }}
                  className="w-full h-[46px] px-4 border-[1.5px] border-[#0F172A] rounded-[2px] bg-[#0F172A] hover:bg-[#1D56DB] hover:border-[#1D56DB] text-white text-[13.5px] font-bold flex items-center gap-2.5 cursor-pointer transition-colors"
                >
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>ওনার অ্যাডমিন প্যানেল</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenAdmin();
                }}
                className="w-full h-[46px] px-4 border-[1.5px] border-[#0F172A] rounded-[2px] bg-white hover:bg-[#0F172A] text-[#0F172A] hover:text-white text-[13.5px] font-bold flex items-center gap-2.5 cursor-pointer transition-colors"
              >
                <Settings className="w-4 h-4 shrink-0" />
                <span>অ্যাডমিন প্যানেল</span>
              </button>

              {clientPlan.tier === 'trial' && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenUpgrade();
                  }}
                  className="w-full h-[46px] px-4 border-[1.5px] border-[#1D56DB] rounded-[2px] bg-[#1D56DB] hover:bg-[#0F172A] hover:border-[#0F172A] text-white text-[13.5px] font-bold flex items-center gap-2.5 cursor-pointer transition-colors"
                >
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>প্ল্যান আপগ্রেড করুন (৳৪৯ / ৳১৯৯)</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onSignOut();
                }}
                className="w-full h-[46px] px-4 border-[1.5px] border-[#DC2626] rounded-[2px] bg-white hover:bg-[#FEF2F2] text-[#DC2626] text-[13.5px] font-bold flex items-center gap-2.5 cursor-pointer transition-colors"
              >
                <LogOut className="w-4 h-4 shrink-0" />
                <span>লগআউট করুন</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6 text-center space-y-4">
            <div className="w-12 h-12 mx-auto border-[1.5px] border-[#1D56DB] rounded-[2px] bg-[#EFF6FF] flex items-center justify-center">
              <UserIcon className="w-5 h-5 text-[#1D56DB]" />
            </div>
            <div className="space-y-1">
              <p className="text-[16px] font-black text-[#0F172A]">আপনি এখনো লগইন করেননি</p>
              <p className="text-[13px] font-bold text-[#475569]">
                আপনার পেজ ও অর্ডার সংরক্ষণ করতে লগইন করুন।
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenLogin();
              }}
              className="w-full h-[46px] rounded-[2px] border-[1.5px] border-[#1D56DB] bg-[#1D56DB] hover:bg-[#0F172A] hover:border-[#0F172A] text-white text-[14px] font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <LogIn className="w-4 h-4 shrink-0" />
              <span>লগইন / অ্যাকাউন্ট খুলুন</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
