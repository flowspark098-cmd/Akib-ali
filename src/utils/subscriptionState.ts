export type ClientPlanTier = 'trial' | 'monthly' | 'permanent';

export interface PlanUpgradeRequest {
  id: string;
  requestedPlan: 'monthly' | 'permanent';
  amount: number;
  regularAmount: number;
  discountPercent: number;
  clientName: string;
  clientPhone: string;
  paymentMethod: 'bkash' | 'nagad';
  trxId: string;
  createdAt: string;
  status: 'pending' | 'approved';
}

export interface ClientPlanState {
  tier: ClientPlanTier;
  trialStartedAt: number | null;
  activatedAt: number | null;
  pendingRequestId?: string | null;
}

export const TRIAL_DAYS = 3;
export const TRIAL_DURATION_MS = TRIAL_DAYS * 24 * 60 * 60 * 1000;

export const PLAN_PRICING = {
  trial: {
    id: 'trial' as const,
    kicker: '01 · ফ্রি ড্রাফট ও প্রিভিউ',
    title: '৩ দিনের ফ্রি ট্রায়াল',
    offerPrice: 0,
    regularPrice: 0,
    discountPercent: 0,
    billingLabel: 'ড্রাফট সেভ সম্পূর্ণ ফ্রি',
    description: 'কোনো বাধ্যবাধকতা ছাড়াই যত খুশি ল্যান্ডিং পেজ তৈরি ও সেভ করে প্রিভিউ দেখুন।',
    features: [
      'যত খুশি ড্রাফট পেজ তৈরি ও সেভ (ফ্রি)',
      '২৮টি রেডিমেড বাংলাদেশী টেমপ্লেট',
      'ফর্ম ও ভিজ্যুয়াল এডিটর প্রিভিউ',
      'bKash, Nagad ও COD অর্ডার ফর্ম টেস্ট',
    ],
  },
  monthly: {
    id: 'monthly' as const,
    kicker: 'মাসিক প্ল্যান · ১টি পেজ',
    title: 'মাসিক (১টি পেজ)',
    offerPrice: 49,
    regularPrice: 49,
    discountPercent: 0,
    billingLabel: 'প্রতি পেজ / ৩০ দিন',
    description: '১টি ল্যান্ডিং পেজ ৩০ দিনের জন্য লাইভ রাখার ও অর্ডার ম্যানেজ করার সহজ প্ল্যান।',
    features: [
      '১টি ল্যান্ডিং পেজ ৩০ দিনের জন্য লাইভ',
      'অর্ডার ফর্ম ও অ্যাডমিন প্যানেল অ্যাক্সেস',
      'যেকোনো সময় লেখা, দাম ও ছবি এডিট',
      'কোনো অটো-রিনিউয়াল বা হিডেন চার্জ নেই',
    ],
  },
  permanent: {
    id: 'permanent' as const,
    kicker: 'লাইফটাইম · ১টি পেজ',
    title: 'লাইফটাইম (১টি পেজ)',
    offerPrice: 199,
    regularPrice: 199,
    discountPercent: 0,
    billingLabel: 'এককালীন · চিরস্থায়ী',
    description: 'একবার ৳১৯৯ দিয়ে ১টি ল্যান্ডিং পেজের আজীবন লাইভ অ্যাক্সেস ও সম্পূর্ণ HTML সোর্স কোড নিন।',
    features: [
      '১টি ল্যান্ডিং পেজ আজীবন লাইভ',
      'আর কোনো মাসিক ফি দিতে হবে না',
      '১-ক্লিকে সম্পূর্ণ HTML ফাইল ডাউনলোড',
      'অ্যাডমিন প্যানেল ও ফ্রি এডিট সুবিধা',
    ],
  },
} as const;

export const PLAN_STORAGE_KEY = 'ck_client_plan_v1';
export const PLAN_REQUESTS_STORAGE_KEY = 'ck_plan_requests_v1';

export function loadClientPlanState(): ClientPlanState {
  try {
    const raw = localStorage.getItem(PLAN_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as ClientPlanState;
      if (parsed && typeof parsed === 'object' && parsed.tier) {
        return parsed;
      }
    }
  } catch {}
  return {
    tier: 'trial',
    trialStartedAt: null,
    activatedAt: null,
    pendingRequestId: null,
  };
}

export function saveClientPlanState(state: ClientPlanState): void {
  try {
    localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

export function loadPlanUpgradeRequests(): PlanUpgradeRequest[] {
  try {
    const raw = localStorage.getItem(PLAN_REQUESTS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {}
  return [];
}

export function savePlanUpgradeRequests(requests: PlanUpgradeRequest[]): void {
  try {
    localStorage.setItem(PLAN_REQUESTS_STORAGE_KEY, JSON.stringify(requests));
  } catch {}
}

export function getTrialStatusInfo(plan: ClientPlanState, nowMs = Date.now()) {
  if (plan.tier === 'permanent') {
    return {
      isPaid: true,
      isExpired: false,
      daysLeft: 0,
      hoursLeft: 0,
      label: 'পার্মানেন্ট প্ল্যান সক্রিয়',
    };
  }
  if (plan.tier === 'monthly') {
    return {
      isPaid: true,
      isExpired: false,
      daysLeft: 30,
      hoursLeft: 0,
      label: 'মাসিক প্ল্যান সক্রিয় (৳৪৯/মাস)',
    };
  }
  if (!plan.trialStartedAt) {
    return {
      isPaid: false,
      isExpired: false,
      daysLeft: TRIAL_DAYS,
      hoursLeft: 0,
      label: '৩ দিনের ফ্রি ট্রায়াল প্রস্তুত',
    };
  }

  const elapsed = Math.max(0, nowMs - plan.trialStartedAt);
  const remaining = Math.max(0, TRIAL_DURATION_MS - elapsed);
  const isExpired = remaining <= 0;
  const totalHours = Math.ceil(remaining / (60 * 60 * 1000));
  const daysLeft = Math.floor(totalHours / 24);
  const hoursLeft = totalHours % 24;

  const label = isExpired
    ? '৩ দিনের ফ্রি ট্রায়াল শেষ হয়েছে'
    : daysLeft > 0
    ? `ফ্রি ট্রায়াল: ${daysLeft} দিন ${hoursLeft} ঘণ্টা বাকি`
    : `ফ্রি ট্রায়াল: ${totalHours} ঘণ্টা বাকি`;

  return {
    isPaid: false,
    isExpired,
    daysLeft,
    hoursLeft,
    label,
  };
}
