import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import de from './locales/de.json';
import en from './locales/en.json';
import fr from './locales/fr.json';
import it from './locales/it.json';
import rm from './locales/rm.json';

export type SupportedLang = 'en' | 'fr' | 'de' | 'it' | 'rm';

export const SWISS_LOCALE_MAP: Record<SupportedLang, string> = {
  en: 'en-CH',
  fr: 'fr-CH',
  de: 'de-CH',
  it: 'it-CH',
  rm: 'rm-CH',
};

function normalizeZero(val: number, decimals: number): number {
  const threshold = 0.5 * Math.pow(10, -decimals);
  return Object.is(val, -0) || Math.abs(val) < threshold ? 0 : val;
}

export function formatChf(amount: number, lang: SupportedLang, decimals = 0): string {
  const locale = SWISS_LOCALE_MAP[lang] ?? 'en-CH';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'CHF',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(normalizeZero(amount, decimals));
}

export function formatChfBn(amountBn: number, lang: SupportedLang, decimals = 1): string {
  const locale = SWISS_LOCALE_MAP[lang] ?? 'en-CH';
  const num = new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(normalizeZero(amountBn, decimals));
  const unit = lang === 'fr' ? 'Mia CHF' : lang === 'de' ? 'Mrd. CHF' : lang === 'it' ? 'Mia CHF' : lang === 'rm' ? 'Mia CHF' : 'CHF Bn';
  return `${num} ${unit}`;
}

export function formatNumber(value: number, lang: SupportedLang, decimals = 0): string {
  const locale = SWISS_LOCALE_MAP[lang] ?? 'en-CH';
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(normalizeZero(value, decimals));
}

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    fr: { translation: fr },
    de: { translation: de },
    it: { translation: it },
    rm: { translation: rm },
  },
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
