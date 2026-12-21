import { useState, type KeyboardEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { profile } from '../data/profile';

export default function EducationPage() {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);
  const certs = profile.certificates;
  const total = certs.length;

  const goPrev = () => setActiveIndex(prev => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex(prev => (prev + 1) % total);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    }
  };

  const activeCert = certs[activeIndex] ?? certs[0]!;

  return (
    <div className="animate-fade-up space-y-10">
      <section className="space-y-4">
        <h1 className="border-b border-accent/40 pb-3 font-display text-3xl font-bold text-white sm:text-4xl">
          {t('sections.education')}
        </h1>

        <ul className="grid gap-4 md:grid-cols-2">
          {profile.education.map(edu => (
            <li
              key={edu.id}
              className="flex flex-col gap-4 rounded-2xl border border-slate-border/70 bg-slate-surface/55 p-5 sm:flex-row sm:items-center"
            >
              <img
                src={edu.logo}
                alt={t(edu.nameKey as never)}
                width={72}
                height={72}
                loading="lazy"
                className="h-16 w-16 shrink-0 rounded-xl bg-white/95 object-contain p-1.5"
              />
              <div className="space-y-1">
                <h2 className="font-display text-lg font-bold text-white">
                  {t(edu.nameKey as never)}
                </h2>
                <p className="text-sm font-medium text-accent">
                  {t(edu.specialityKey as never)}
                </p>
                <p className="text-xs text-ink-muted">
                  {t(edu.dateStartKey as never)} – {t(edu.dateEndKey as never)}{' '}
                  · {t(edu.cityKey as never)}, {t(edu.countryKey as never)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="border-b border-accent/40 pb-3 font-display text-2xl font-bold text-white sm:text-3xl">
          {t('sections.certificates')}
        </h2>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label={t('sections.certificates')}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          className="rounded-2xl border border-slate-border/70 bg-slate-surface/55 p-5"
        >
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={goPrev}
              aria-label={t('actions.prevCertificate')}
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-border bg-slate-deep/80 text-ink transition hover:border-accent hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <a
              href={activeCert.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('actions.openExternal', {
                name: t(activeCert.nameKey as never),
              })}
              className="group flex min-w-0 flex-1 flex-col items-center gap-3 text-center"
            >
              <span className="inline-flex items-center gap-1.5 text-base font-bold text-white transition group-hover:text-accent">
                {t(activeCert.nameKey as never)}
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </span>
              <img
                src={activeCert.preview}
                alt={t(activeCert.nameKey as never)}
                width={520}
                height={340}
                className="max-h-72 w-auto rounded-xl border border-slate-border/70 object-contain shadow-lg transition group-hover:scale-[1.02]"
              />
            </a>

            <button
              type="button"
              onClick={goNext}
              aria-label={t('actions.nextCertificate')}
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-border bg-slate-deep/80 text-ink transition hover:border-accent hover:text-white"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-4 flex items-center justify-center gap-2">
            {certs.map((cert, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={cert.id}
                  type="button"
                  aria-label={t('actions.goToCertificate', {
                    index: index + 1,
                    name: t(cert.nameKey as never),
                  })}
                  aria-pressed={isSelected}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2.5 cursor-pointer rounded-full transition-all ${
                    isSelected
                      ? 'w-7 bg-accent'
                      : 'w-2.5 bg-slate-border hover:bg-ink-muted'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
