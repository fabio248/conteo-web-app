import type { AppLanguage, LocaleCode } from '../types/user';

const SUPPORTED_LANGUAGES: AppLanguage[] = ['en', 'es', 'pt'];

export function normalizeLanguage(input: string | null | undefined): AppLanguage {
  if (!input) return 'en';
  const lower = input.toLowerCase();
  const short = lower.split('-')[0] as AppLanguage;
  if (SUPPORTED_LANGUAGES.includes(short)) {
    return short;
  }
  return 'en';
}

export function localeCodeToLanguage(locale: LocaleCode): AppLanguage {
  switch (locale) {
    case 'ES':
      return 'es';
    case 'PT':
      return 'pt';
    case 'EN':
    default:
      return 'en';
  }
}

export function languageToLocaleCode(language: AppLanguage): LocaleCode {
  switch (language) {
    case 'es':
      return 'ES';
    case 'pt':
      return 'PT';
    case 'en':
    default:
      return 'EN';
  }
}

export function toIntlLocale(language: AppLanguage): string {
  switch (language) {
    case 'es':
      return 'es-ES';
    case 'pt':
      return 'pt-BR';
    case 'en':
    default:
      return 'en-US';
  }
}
