import { useTranslation } from 'react-i18next';
import {
  LANGUAGE_STORAGE_KEY,
  normalizeLanguage,
  type SupportedLanguage,
} from '../../i18n';

const LANGUAGES: readonly { code: SupportedLanguage; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'uk', label: 'UA' },
];

export interface LanguageSwitcherProps {
  className?: string;
}

export function LanguageSwitcher({ className = '' }: LanguageSwitcherProps) {
  const { i18n, t } = useTranslation();
  const active = normalizeLanguage(i18n.resolvedLanguage ?? i18n.language);

  const handleSelect = (code: SupportedLanguage) => {
    void i18n.changeLanguage(code);
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, code);
    } catch {
      // Ignore storage errors (e.g., private browsing quota)
    }
  };

  return (
    <div
      role="group"
      aria-label={t('nav.languageGroup')}
      className={`inline-flex items-center rounded-full border border-slate-border bg-slate-surface/80 p-1 ${className}`}
    >
      {LANGUAGES.map(({ code, label }) => {
        const isActive = active === code;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={isActive}
            onClick={() => handleSelect(code)}
            className={`cursor-pointer rounded-full px-3 py-1 text-xs font-bold tracking-wide transition ${
              isActive
                ? 'bg-accent text-slate-deep shadow-sm'
                : 'text-ink-muted hover:text-white'
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
