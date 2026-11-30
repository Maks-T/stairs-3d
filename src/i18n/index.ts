import { ru, type TranslationKey } from './locales/ru';
import { en } from './locales/en';

export type Locale = 'ru' | 'en';
export type { TranslationKey };

export interface LocaleConfig {
  readonly numberLocale: string;
  readonly currencySymbol: string;
  readonly decimalSeparator: ',' | '.';
  readonly sectionFront: string;
  readonly sectionPlan: string;
  readonly levelLetters: readonly string[];
}

const DICTIONARIES: Record<Locale, Record<TranslationKey, string>> = { ru, en };

export const LOCALE_CONFIG: Record<Locale, LocaleConfig> = {
  ru: {
    numberLocale: 'ru-RU',
    currencySymbol: '₽',
    decimalSeparator: ',',
    sectionFront: 'А',
    sectionPlan: 'Б',
    levelLetters: ['В', 'Г', 'Д', 'Е', 'Ж', 'И', 'К', 'Л', 'М', 'Н'],
  },
  en: {
    numberLocale: 'en-US',
    currencySymbol: '₽', // или '$'
    decimalSeparator: '.',
    sectionFront: 'A',
    sectionPlan: 'B',
    levelLetters: ['C', 'D', 'E', 'F', 'G', 'H', 'J', 'K', 'L', 'M'],
  },
};

const STORAGE_KEY = 'stairs-3d-locale';
let currentLocale: Locale = detectInitialLocale();

export function detectInitialLocale(): Locale {
  try {
    const query = new URLSearchParams(window.location.search).get('lang');
    if (query === 'ru' || query === 'en') return query;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'ru' || saved === 'en') return saved;
  } catch {
    // SSR / Node / отключённый storage
  }
  return 'ru';
}

export function getLocale(): Locale {
  return currentLocale;
}

export function setLocale(locale: Locale): void {
  currentLocale = locale;
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // игнорируем
  }
  if (typeof document !== 'undefined') {
    document.documentElement.lang = locale;
    document.title = t('app.title');
  }
}

export function getLocaleConfig(locale: Locale = currentLocale): LocaleConfig {
  return LOCALE_CONFIG[locale];
}

export function t(
  key: TranslationKey,
  params?: Record<string, string | number>,
  locale: Locale = currentLocale
): string {
  const template = DICTIONARIES[locale][key];
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (_, name: string) =>
    params[name] !== undefined ? String(params[name]) : `{${name}}`
  );
}

export function formatPrice(amount: number, locale: Locale = currentLocale): string {
  const cfg = LOCALE_CONFIG[locale];
  return `${Math.round(amount).toLocaleString(cfg.numberLocale)} ${cfg.currencySymbol}`;
}

export function catalogItemName(
  kind: 'profile' | 'tread' | 'cladding',
  id: string,
  fallback: string,
  locale: Locale = currentLocale
): string {
  const key = `catalog.${kind}.${id}` as TranslationKey;
  return key in DICTIONARIES[locale] ? DICTIONARIES[locale][key] : fallback;
}
