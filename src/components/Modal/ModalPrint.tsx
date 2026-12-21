import { useTranslation } from 'react-i18next';
import { Printer } from 'lucide-react';
import { profile } from '../../data/profile';
import { Modal } from './Modal';

export interface ModalPrintProps {
  onClose: () => void;
}

export function ModalPrint({ onClose }: ModalPrintProps) {
  const { t } = useTranslation();

  const handlePrint = () => {
    window.print();
  };

  return (
    <Modal
      title={t('actions.printSummary')}
      onClose={onClose}
      maxWidthClass="max-w-4xl"
      className="print-sheet"
      headerActions={
        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-accent px-3.5 py-2 text-sm font-semibold text-slate-deep transition hover:bg-accent-bright"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          {t('actions.printNow')}
        </button>
      }
    >
      <div className="grid gap-0 overflow-hidden rounded-xl bg-white text-[#123456] md:grid-cols-[260px_1fr]">
        <aside className="flex flex-col gap-6 bg-[#123456] p-6 text-white">
          <img
            src={profile.printPhoto}
            alt={t('brand.portraitAlt')}
            width={212}
            height={212}
            className="mx-auto aspect-square w-40 rounded-full border-2 border-accent object-cover"
          />

          <section>
            <h3 className="mb-2 border-b border-accent/50 pb-1 text-sm font-bold uppercase tracking-wider text-accent">
              {t('sections.contacts')}
            </h3>
            <dl className="space-y-2 text-sm">
              <div>
                <dt className="text-ink-muted">{t('sections.phone')}</dt>
                <dd>
                  <a href={`tel:${profile.phone}`} className="underline">
                    {profile.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-ink-muted">{t('sections.email')}</dt>
                <dd className="break-all">
                  <a href={`mailto:${profile.email}`} className="underline">
                    {profile.email}
                  </a>
                </dd>
              </div>
            </dl>
          </section>

          <section>
            <h3 className="mb-2 border-b border-accent/50 pb-1 text-sm font-bold uppercase tracking-wider text-accent">
              {t('sections.techSkills')}
            </h3>
            <ul className="flex flex-wrap gap-1.5 text-xs">
              {profile.skills.tech.map(skill => (
                <li
                  key={skill.id}
                  className="rounded bg-slate-surface px-2 py-0.5 text-ink"
                >
                  {skill.name}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="mb-2 border-b border-accent/50 pb-1 text-sm font-bold uppercase tracking-wider text-accent">
              {t('sections.softSkills')}
            </h3>
            <ul className="list-inside list-disc space-y-1 text-sm text-ink">
              {profile.skills.soft.map(skill => (
                <li key={skill.id}>
                  {skill.nameKey ? t(skill.nameKey as never) : skill.name}
                </li>
              ))}
            </ul>
          </section>
        </aside>

        <div className="space-y-6 p-6">
          <header>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#1e5285]">
              {t('brand.role')} · {t('brand.location')}
            </p>
            <h3 className="mt-1 font-display text-3xl font-bold text-[#123456]">
              {t('brand.name')}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#1b3b5f]">
              {t('brand.tagline')}
            </p>
          </header>

          <section>
            <h4 className="mb-3 border-b border-[#123456]/20 pb-1 text-base font-bold uppercase tracking-wide text-[#123456]">
              {t('sections.experience')}
            </h4>
            <ul className="space-y-3">
              {profile.jobs.map(job => (
                <li key={job.id}>
                  <p className="text-sm font-bold text-[#123456]">
                    {t(job.companyKey as never)} —{' '}
                    <span className="font-semibold text-[#1e5285]">
                      {t(job.positionKey as never)}
                    </span>
                  </p>
                  <p className="text-xs text-[#3b5978]">
                    {t(job.dateStartKey as never)} –{' '}
                    {t(job.dateEndKey as never)} | {t(job.cityKey as never)},{' '}
                    {t(job.countryKey as never)}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h4 className="mb-3 border-b border-[#123456]/20 pb-1 text-base font-bold uppercase tracking-wide text-[#123456]">
              {t('sections.education')}
            </h4>
            <ul className="space-y-2">
              {profile.education.map(edu => (
                <li key={edu.id}>
                  <p className="text-sm font-bold text-[#123456]">
                    {t(edu.nameKey as never)}
                  </p>
                  <p className="text-xs text-[#1e5285]">
                    {t(edu.specialityKey as never)} ·{' '}
                    {t(edu.dateStartKey as never)} –{' '}
                    {t(edu.dateEndKey as never)}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h4 className="mb-2 border-b border-[#123456]/20 pb-1 text-base font-bold uppercase tracking-wide text-[#123456]">
              {t('sections.certificates')}
            </h4>
            <ul className="list-inside list-disc space-y-1 text-sm">
              {profile.certificates.map(cert => (
                <li key={cert.id}>
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#123456] underline"
                  >
                    {t(cert.nameKey as never)}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </Modal>
  );
}
