import { useTranslation } from 'react-i18next';
import { Mail, Printer } from 'lucide-react';
import { Socials } from '../Socials/Socials';

export interface FooterProps {
  onOpenContacts: () => void;
  onOpenPrint: () => void;
}

export function Footer({ onOpenContacts, onOpenPrint }: FooterProps) {
  const { t } = useTranslation();

  return (
    <footer className="no-print relative z-10 border-t border-slate-border/70 bg-slate-deep/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-5 sm:flex-row sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onOpenContacts}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-border bg-slate-surface/70 px-4 py-2 text-sm font-semibold text-ink transition hover:border-accent hover:text-white"
        >
          <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
          {t('actions.contacts')}
        </button>

        <Socials />

        <button
          type="button"
          onClick={onOpenPrint}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-border bg-slate-surface/70 px-4 py-2 text-sm font-semibold text-ink transition hover:border-accent hover:text-white"
        >
          <Printer className="h-4 w-4 text-accent" aria-hidden="true" />
          {t('actions.printSummary')}
        </button>
      </div>
    </footer>
  );
}
