import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Home } from 'lucide-react';

export default function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <section className="animate-fade-up flex min-h-[320px] flex-col items-center justify-center gap-4 rounded-2xl border border-slate-border/70 bg-slate-surface/55 p-8 text-center">
      <p className="font-display text-5xl font-bold text-accent">404</p>
      <h1 className="font-display text-2xl font-bold text-white">
        {t('sections.notFoundTitle')}
      </h1>
      <p className="max-w-md text-base text-ink-muted">
        {t('sections.notFoundDescription')}
      </p>
      <Link
        to="/"
        className="mt-2 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-bold text-slate-deep transition hover:bg-accent-bright"
      >
        <Home className="h-4 w-4" aria-hidden="true" />
        {t('sections.backHome')}
      </Link>
    </section>
  );
}
