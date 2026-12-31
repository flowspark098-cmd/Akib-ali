export const DEFAULT_OWNER_EMAIL = 'akibali1361@gmail.com';

export function isOwnerEmail(email?: string | null): boolean {
  if (!email) return false;
  return email.trim().toLowerCase() === DEFAULT_OWNER_EMAIL;
}

export interface OwnerSiteSettings {
  hotline: string;
  paymentNumber: string;
  monthlyPrice: number;
  permanentPrice: number;
  announcement: string;
  allowNewPages: boolean;
  maintenanceMode: boolean;
  updatedAt?: string;
}

export const DEFAULT_SITE_SETTINGS: OwnerSiteSettings = {
  hotline: '01804983626',
  paymentNumber: '01869721691',
  monthlyPrice: 49,
  permanentPrice: 199,
  announcement: '',
  allowNewPages: true,
  maintenanceMode: false,
};
