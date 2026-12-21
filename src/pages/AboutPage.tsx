import { useTranslation } from 'react-i18next';
import { Quote } from 'lucide-react';
import { profile } from '../data/profile';

export default function AboutPage() {
  const { t } = useTranslation();

  return (
    <div className="animate-fade-up space-y-10">
      <section className="space-y-4">
        <h1 className="border-b border-accent/40 pb-3 font-display text-3xl font-bold text-white sm:text-4xl">
          {t('sections.about')}
        </h1>

        <div className="space-y-4 rounded-2xl border border-slate-border/70 bg-slate-surface/55 p-6 text-base leading-relaxed text-ink">
          {profile.aboutKeys.map(key => (
            <p key={key}>{t(key as never)}</p>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="border-b border-accent/40 pb-3 font-display text-2xl font-bold text-white sm:text-3xl">
          {t('sections.recommendations')}
        </h2>

        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {profile.recommendations.map(rec => (
            <li
              key={rec.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-border/70 bg-slate-surface/55 p-5"
            >
              <div className="space-y-3">
                <Quote className="h-5 w-5 text-accent" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-ink">
                  {t(rec.quoteKey as never)}
                </p>
              </div>
              <footer className="border-t border-slate-border/60 pt-3">
                <p className="text-sm font-bold text-white">{rec.author}</p>
                <p className="text-xs text-accent">{t(rec.roleKey as never)}</p>
                <p className="text-xs text-ink-muted">
                  {t(rec.dateKey as never)}
                </p>
              </footer>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
