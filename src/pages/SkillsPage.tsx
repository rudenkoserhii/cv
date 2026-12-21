import { NavLink, Outlet } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Code2, Users } from 'lucide-react';

export default function SkillsPage() {
  const { t } = useTranslation();

  return (
    <section className="animate-fade-up space-y-6">
      <h1 className="border-b border-accent/40 pb-3 font-display text-3xl font-bold text-white sm:text-4xl">
        {t('sections.skills')}
      </h1>

      <div className="grid grid-cols-2 gap-4">
        <NavLink
          to="tech"
          className={({ isActive }) =>
            `flex items-center justify-center gap-3 rounded-2xl border px-5 py-6 text-center transition ${
              isActive
                ? 'border-accent bg-accent text-slate-deep shadow-md'
                : 'border-slate-border/70 bg-slate-surface/55 text-white hover:border-accent'
            }`
          }
        >
          <Code2 className="h-7 w-7 shrink-0" aria-hidden="true" />
          <span className="font-display text-lg font-bold">
            {t('sections.techSkills')}
          </span>
        </NavLink>

        <NavLink
          to="soft"
          className={({ isActive }) =>
            `flex items-center justify-center gap-3 rounded-2xl border px-5 py-6 text-center transition ${
              isActive
                ? 'border-accent bg-accent text-slate-deep shadow-md'
                : 'border-slate-border/70 bg-slate-surface/55 text-white hover:border-accent'
            }`
          }
        >
          <Users className="h-7 w-7 shrink-0" aria-hidden="true" />
          <span className="font-display text-lg font-bold">
            {t('sections.softSkills')}
          </span>
        </NavLink>
      </div>

      <Outlet />
    </section>
  );
}
