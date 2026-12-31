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
      '৮টি রেডিমেড বাংলাদেশী টেমপ্লেট',
      'ফর্ম ও ভিজ্যুয়াল এডিটর প্রিভিউ',
      'bKash, Nagad ও COD অর্ডার ফর্ম টেস্ট',
    ],
  },
  monthly: {
    id: 'monthly' as const,
    kicker: '02 · প্রতি ১টি ল্যান্ডিং পেজ · ৮৭% ছাড়',
    title: 'মাসিক প্রো (১টি পেজ)',
    offerPrice: 49,
    regularPrice: 379,
    discountPercent: 87,
    billingLabel: 'প্রতি পেজ / মাস',
    description: 'প্রতি ১টি ল্যান্ডিং পেজ লাইভ রাখার জন্য মাসিক হোস্টিং ও অর্ডার ব্যবস্থাপনা।',
    features: [
      '১টি ল্যান্ডিং পেজ = ৳৪৯/মাস (রেগুলার ৳৩৭৯)',
      'যত বেশি পেজ লাইভ করবেন, প্রতিটির জন্য আলাদা চার্জ',
      'ড্রাফট তৈরি ও সেভ করা সম্পূর্ণ ফ্রি',
      'অ্যাডমিন প্যানেল ও যেকোনো সময় এডিট',
    ],
  },
  permanent: {
    id: 'permanent' as const,
    kicker: '03 · প্রতি ১টি ল্যান্ডিং পেজ · জনপ্রিয়',
    title: 'পার্মানেন্ট (১টি পেজ)',
    offerPrice: 199,
    regularPrice: 1530,
    discountPercent: 87,
    billingLabel: 'প্রতি পেজ এককালীন',
    description: 'একটি ল্যান্ডিং পেজের জন্য একবার ৳১৯৯ দিয়ে আজীবনের জন্য লাইভ মালিকানা ও সোর্স কোড নিন।',
    features: [
      '১টি ল্যান্ডিং পেজ = ৳১৯৯ এককালীন (রেগুলার ৳১,৫৩০)',
      'আর কোনো মাসিক ফি নেই — প্রতি পেজে একবার পেমেন্ট',
      '১-ক্লিকে সম্পূর্ণ HTML ফাইল ডাউনলোড',
      'ড্রাফট সেভ ফ্রি — শুধু লাইভ করলে পেমেন্ট',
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
