import { Link, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowLeft } from 'lucide-react';
import { profile } from '../data/profile';
import { CompanyLogo } from '../components/CompanyLogo/CompanyLogo';

export default function ExperienceDetailPage() {
  const { company } = useParams();
  const { t } = useTranslation();

  const job = profile.jobs.find(item => item.id === company);

  if (!job) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-slate-border/70 bg-slate-surface/55 p-6 text-center"
      >
        <p className="text-base text-ink">{t('sections.roleNotFound')}</p>
        <Link
          to="/experience"
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-bright"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t('actions.back')}
        </Link>
      </div>
    );
  }

  return (
    <article className="animate-fade-up space-y-4 rounded-2xl border border-slate-border/70 bg-slate-surface/65 p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-border/70 pb-3">
        <div className="flex items-center gap-3">
          {job.logo ? (
            <CompanyLogo src={job.logo} alt={t(job.companyKey as never)} size={32} />
          ) : (
            <span className="shrink-0 flex items-center justify-center rounded-lg bg-white/95 p-0.5 text-xs font-bold text-ink">
              {job.initials}
            </span>
          )}
          <div>
            <h2 className="font-display text-2xl font-bold text-white">
              {t(job.companyKey as never)}
            </h2>
            <p className="text-base font-semibold text-accent">
              {t(job.positionKey as never)}
              {job.employmentTypeKey && (
                <span className="ml-2 rounded-full border border-accent/40 bg-slate-deep px-2.5 py-0.5 text-xs font-medium text-ink">
                  {t(job.employmentTypeKey as never)}
                </span>
              )}
            </p>
          </div>
        </div>

        <Link
          to="/experience"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-border bg-slate-deep/80 px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-accent hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          {t('actions.back')}
        </Link>
      </div>

      <p className="text-sm text-ink-muted">
        {t(job.dateStartKey as never)} – {t(job.dateEndKey as never)} |{' '}
        {t(job.cityKey as never)}, {t(job.countryKey as never)}
      </p>

      <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-ink">
        {job.responsibilitiesKeys.map(key => (
          <li key={key}>{t(key as never)}</li>
        ))}
      </ul>
    </article>
  );
}
