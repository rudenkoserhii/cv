import { useTranslation } from 'react-i18next';
import { Mail, Phone } from 'lucide-react';
import { profile } from '../../data/profile';
import gmailImg from '../../img/contacts/gmail.png';
import messengersImg from '../../img/contacts/messengers.png';
import { Modal } from './Modal';

export interface ModalContactsProps {
  onClose: () => void;
}

export function ModalContacts({ onClose }: ModalContactsProps) {
  const { t } = useTranslation();

  return (
    <Modal title={t('sections.contacts')} onClose={onClose} maxWidthClass="max-w-md">
      <div className="flex flex-col items-center gap-5 py-2 text-center">
        <img
          src={gmailImg}
          alt={t('contacts.emailAlt')}
          width={96}
          height={36}
          className="h-9 w-auto opacity-90"
        />

        <div className="flex flex-col gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-border bg-slate-surface px-4 py-2.5 text-base font-semibold text-white transition hover:border-accent hover:text-accent-bright"
          >
            <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
            {profile.email}
          </a>

          <a
            href={`tel:${profile.phone}`}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-border bg-slate-surface px-4 py-2.5 text-base font-semibold text-white transition hover:border-accent hover:text-accent-bright"
          >
            <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
            {profile.phone}
          </a>
        </div>

        <img
          src={messengersImg}
          alt={t('contacts.messengersAlt')}
          width={150}
          height={33}
          className="h-8 w-auto opacity-90"
        />
      </div>
    </Modal>
  );
}
