import { useTranslation } from 'react-i18next';
import { profile } from '../../data/profile';

export function Socials() {
  const { t } = useTranslation();

  return (
    <ul className="flex items-center gap-3">
      {profile.socials.map(social => (
        <li key={social.id}>
          <a
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t('actions.visitSocial', { name: social.name })}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-border bg-slate-surface/80 transition hover:border-accent hover:bg-accent"
          >
            <img
              src={social.icon}
              alt=""
              width={18}
              height={18}
              className="h-[18px] w-[18px] brightness-0 invert transition hover:brightness-100"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
