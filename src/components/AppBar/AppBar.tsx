import { NavLink } from 'react-router';
import { useTranslation } from 'react-i18next';
import {
  Briefcase,
  GraduationCap,
  Home,
  Sparkles,
  User,
  type LucideIcon,
} from 'lucide-react';
import { LanguageSwitcher } from '../LanguageSwitcher/LanguageSwitcher';

interface NavItem {
  to: string;
  labelKey:
    | 'nav.home'
    | 'nav.about'
    | 'nav.education'
    | 'nav.experience'
    | 'nav.skills';
  icon: LucideIcon;
  end?: boolean;
}

const NAV_ITEMS: readonly NavItem[] = [
  { to: '/', labelKey: 'nav.home', icon: Home, end: true },
  { to: '/about', labelKey: 'nav.about', icon: User },
  { to: '/education', labelKey: 'nav.education', icon: GraduationCap },
  { to: '/experience', labelKey: 'nav.experience', icon: Briefcase },
  { to: '/skills', labelKey: 'nav.skills', icon: Sparkles },
];

export interface AppBarProps {
  onNavigate?: () => void;
}

export function AppBar({ onNavigate }: AppBarProps) {
  const { t } = useTranslation();

  return (
    <nav
      aria-label={t('nav.label')}
      className="flex flex-col gap-6"
    >
      <ul className="flex flex-col gap-1.5">
        {NAV_ITEMS.map(({ to, labelKey, icon: Icon, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              onClick={onNavigate}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-accent text-slate-deep shadow-sm'
                    : 'text-ink hover:bg-slate-surface hover:text-white'
                }`
              }
            >
              <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{t(labelKey)}</span>
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="border-t border-slate-border/70 pt-4">
        <LanguageSwitcher />
      </div>
    </nav>
  );
}
