import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { profile } from '../data/profile';

export default function PortfolioPage() {
  const { t } = useTranslation();
  const [openProjectId, setOpenProjectId] = useState<string | null>(null);

  const toggleProject = (id: string) => {
    setOpenProjectId(prev => (prev === id ? null : id));
  };

  return (
    <section className="animate-fade-up space-y-6">
      <h1 className="border-b border-accent/40 pb-3 font-display text-3xl font-bold text-white sm:text-4xl">
        {t('sections.portfolio')}
      </h1>

      <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {profile.portfolios.filter(project => project.visible !== false).map(project => {
          const isOpen = openProjectId === project.id;
          const panelId = `tech-panel-${project.id}`;

          return (
            <li
              key={project.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-border/70 bg-slate-surface/55 transition hover:border-accent/70"
            >
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('actions.openExternal', { name: project.name })}
                className="group block overflow-hidden"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-slate-deep">
                  <img
                    src={project.preview}
                    alt={t('portfolio.previewAlt', { name: project.name })}
                    width={400}
                    height={225}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 px-4 pt-4">
                  <h2 className="font-display text-lg font-bold text-white transition group-hover:text-accent">
                    {project.name}
                  </h2>
                  <ExternalLink
                    className="h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                </div>
              </a>

              <div className="mt-1 flex flex-1 flex-col gap-3 px-4 pb-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                  {project.production === 'team'
                    ? t('portfolio.team')
                    : t('portfolio.individual')}
                </p>

                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleProject(project.id)}
                  className="mt-auto inline-flex w-full cursor-pointer items-center justify-between rounded-lg border border-slate-border bg-slate-deep/80 px-3 py-2 text-xs font-semibold text-ink transition hover:border-accent hover:text-white"
                >
                  <span>{t('actions.stackTechnologies')}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-accent transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <ul
                    id={panelId}
                    className="flex flex-wrap gap-1.5 rounded-lg border border-slate-border/70 bg-slate-deep/70 p-3"
                  >
                    {project.tech.map(item => (
                      <li
                        key={item}
                        className="rounded-md bg-accent/15 px-2 py-0.5 text-xs font-medium text-accent"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
