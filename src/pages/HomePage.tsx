import { useState } from 'react';
import { useOutletContext } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Mail, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import type { LayoutOutletContext } from '../components/Layout/Layout';

export default function HomePage() {
  const { t } = useTranslation();
  const { openContacts } = useOutletContext<LayoutOutletContext>();

  const [portrait] = useState<string>(() => {
    const idx = Math.floor(Math.random() * profile.heroPortraits.length);
    return profile.heroPortraits[idx] ?? profile.heroPortraits[0]!;
  });

  return (
    <section className="animate-fade-up flex flex-col items-center gap-8 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex max-w-xl flex-col items-center gap-5 text-center lg:items-start lg:text-left">
        <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-slate-surface/80 px-3.5 py-1.5 text-xs font-semibold text-accent">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          {t('brand.location')}
        </span>

        <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
          <span className="lg:sr-only">{t('brand.name')} — </span>
          <span>{t('brand.role')}</span>
        </h1>

        <p className="text-base leading-relaxed text-ink sm:text-lg">
          {t('brand.tagline')}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1 lg:justify-start">
          <button
            type="button"
            onClick={openContacts}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-border bg-slate-surface/80 px-5 py-3 text-sm font-bold text-white transition hover:border-accent hover:text-accent-bright"
          >
            <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
            {t('actions.contactMe')}
          </button>
        </div>
      </div>

      {/* Preserved signature bubble-masked hero portrait */}
      <div className="relative w-full max-w-md shrink-0 lg:max-w-[440px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-6 -z-10 rounded-full bg-accent/15 blur-3xl"
        />
        <img
          src={portrait}
          alt={t('brand.portraitAlt')}
          width={600}
          height={500}
          fetchPriority="high"
          className="mx-auto h-auto w-full object-contain drop-shadow-[0_14px_30px_rgba(0,0,0,0.45)]"
        />
      </div>
    </section>
  );
}
