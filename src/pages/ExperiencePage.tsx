import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Briefcase } from 'lucide-react';
import { profile } from '../data/profile';
import { CompanyLogo } from '../components/CompanyLogo/CompanyLogo';

export default function ExperiencePage() {
  const { t } = useTranslation();

  return (
    <div className="animate-fade-up space-y-6">
      <div className="flex items-center justify-between gap-3">
        <h1 className="border-b border-accent/40 pb-3 font-display text-3xl font-bold text-white sm:text-4xl">
          {t('sections.experience')}
        </h1>
        <div className="flex h-7 w-7 shrink-0" aria-hidden="true">
          <Briefcase className="h-7 w-7 text-accent" />
        </div>
      </div>

      <ul className="grid gap-4">
        {profile.jobs.map(job => (
          <li
            key={job.id}
            className="flex flex-col gap-3 rounded-2xl border border-slate-border/70 bg-slate-surface/55 p-6 hover:border-accent/70 transition"
          >
            <Link
              to={`/experience/${job.id}`}
              className="group block"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-border/70 pb-3">
                <div className="flex items-center gap-3">
                  {job.logo ? (
                    <CompanyLogo
                      src={job.logo}
                      alt={t(job.companyKey as never)}
                      size={32}
                    />
                  ) : (
                    <span className="shrink-0 flex items-center justify-center rounded-lg bg-white/95 p-0.5 text-xs font-bold text-ink">
                      {job.initials}
                    </span>
                  )}
                  <div>
                    <h2 className="font-display text-xl font-bold text-white group-hover:text-accent transition">
                      {t(job.companyKey as never)}
                    </h2>
                    <p className="text-sm font-medium text-accent">
                      {t(job.positionKey as never)}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-accent/40 bg-slate-deep px-2.5 py-0.5 text-xs font-medium text-ink">
                  {t(job.employmentTypeKey as never)}
                </span>
              </div>
              <p className="text-sm text-ink-muted">
                {t(job.dateStartKey as never)} – {t(job.dateEndKey as never)} |{' '}
                {t(job.cityKey as never)}, {t(job.countryKey as never)}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
