import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { normalizeLanguage } from '../i18n';

/**
 * Keeps <html lang> synchronized with the active i18next locale.
 */
export function useDocumentLang(): void {
  const { i18n } = useTranslation();
  const lang = normalizeLanguage(i18n.resolvedLanguage ?? i18n.language);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
}
