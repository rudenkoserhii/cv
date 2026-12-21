import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import en from './translate/en.json';
import uk from './translate/uk.json';

export const LANGUAGE_STORAGE_KEY = 'chosenLanguage';
export type SupportedLanguage = 'en' | 'uk';

export function normalizeLanguage(raw?: string | null): SupportedLanguage {
  if (!raw) return 'en';
  const lower = raw.toLowerCase();
  if (lower.startsWith('uk') || lower.startsWith('ua')) return 'uk';
  return 'en';
}

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      uk: { translation: uk },
    },
    fallbackLng: 'en',
    supportedLngs: ['en', 'uk'],
    detection: {
      order: ['localStorage', 'navigator'],
      lookupLocalStorage: LANGUAGE_STORAGE_KEY,
      caches: ['localStorage'],
      convertDetectedLanguage: normalizeLanguage,
    },
    interpolation: {
      escapeValue: false,
    },
    returnNull: false,
  });

export default i18n;
