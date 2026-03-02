export type PlanTier = 'FREE' | 'PREMIUM';
export type LocaleCode = 'EN' | 'ES' | 'PT';
export type AppLanguage = 'en' | 'es' | 'pt';

export interface User {
  id: string;
  email: string;
  fullName: string | null;
  avatarUrl: string | null;
  currency: string;
  plan: PlanTier;
  locale: LocaleCode;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthCapabilities {
  plan: PlanTier;
  limits: {
    maxAccounts: number | null;
    maxCustomCategories: number | null;
  };
  usage: {
    accounts: number;
    customCategories: number;
  };
}

export interface AuthUser {
  id: string;
  email: string;
  accessToken: string;
}
