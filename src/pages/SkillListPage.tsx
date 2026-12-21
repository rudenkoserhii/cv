import { Link, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowLeft } from 'lucide-react';
import { profile } from '../data/profile';
import type { SkillCategory } from '../types/profile';

function isSkillCategory(value: string | undefined): value is SkillCategory {
  return value === 'tech' || value === 'soft';
}

export default function SkillListPage() {
  const { skill } = useParams();
  const { t } = useTranslation();

  if (!isSkillCategory(skill)) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-slate-border/70 bg-slate-surface/55 p-6 text-center"
      >
        <p className="text-base text-ink">
          {t('sections.skillCategoryNotFound')}
        </p>
        <Link
          to="/skills"
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-bright"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t('actions.back')}
        </Link>
      </div>
    );
  }

  const items = profile.skills[skill];

  return (
    <div className="animate-fade-up space-y-4">
      <div className="flex justify-end">
        <Link
          to="/skills"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-border bg-slate-surface/70 px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-accent hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          {t('actions.back')}
        </Link>
      </div>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
        {items.map(item => {
          const label = item.nameKey ? t(item.nameKey as never) : item.name;
          return (
            <li
              key={item.id}
              className="flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-slate-border/70 bg-slate-surface/55 p-4 text-center transition hover:border-accent/70"
            >
              <img
                src={item.icon}
                alt=""
                width={48}
                height={48}
                loading="lazy"
                className="h-12 w-12 object-contain"
              />
              <span className="text-sm font-semibold text-ink">{label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
