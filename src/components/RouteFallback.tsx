import { useTranslation } from 'react-i18next';

export function RouteFallback() {
  const { t } = useTranslation();

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[240px] items-center justify-center text-base text-ink-muted"
    >
      <span className="inline-flex items-center gap-2">
        <span
          aria-hidden="true"
          className="h-4 w-4 animate-spin rounded-full border-2 border-accent border-t-transparent"
        />
        {t('sections.loading')}
      </span>
    </div>
  );
}
