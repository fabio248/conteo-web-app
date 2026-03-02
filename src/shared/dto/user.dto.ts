import type { LocaleCode } from '../types/user';

export interface UpdateProfileDto {
  /** Updated full name */
  fullName?: string;
  /** Preferred currency code */
  currency?: string;
  /** Preferred locale code */
  locale?: LocaleCode;
}
