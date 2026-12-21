import { useCallback, useEffect, useState } from 'react';
import { Link, Outlet } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Menu, X } from 'lucide-react';
import { AppBar } from '../AppBar/AppBar';
import { Footer } from '../Footer/Footer';
import { AmbientStars } from '../AmbientStars/AmbientStars';
import { ModalContacts } from '../Modal/ModalContacts';
import { ModalPrint } from '../Modal/ModalPrint';
import { LanguageSwitcher } from '../LanguageSwitcher/LanguageSwitcher';
import { useDocumentLang } from '../../hooks/useDocumentLang';

export interface LayoutOutletContext {
  openContacts: () => void;
  openPrint: () => void;
}

export function Layout() {
  const { t } = useTranslation();
  useDocumentLang();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showContacts, setShowContacts] = useState(false);
  const [showPrint, setShowPrint] = useState(false);

  const openContacts = useCallback(() => setShowContacts(true), []);
  const closeContacts = useCallback(() => setShowContacts(false), []);
  const openPrint = useCallback(() => setShowPrint(true), []);
  const closePrint = useCallback(() => setShowPrint(false), []);
  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isMenuOpen]);

  const outletContext: LayoutOutletContext = { openContacts, openPrint };

  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-slate-deep"
      >
        {t('nav.skipToContent')}
      </a>

      <AmbientStars />

      {/* Mobile / Tablet Top Header */}
      <header className="no-print sticky top-0 z-30 border-b border-slate-border/70 bg-slate-deep/90 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <Link
            to="/"
            className="font-display text-lg font-bold tracking-tight text-white"
          >
            {t('brand.name')}
            <span className="ml-2 text-sm font-medium text-accent">
              | {t('brand.roleShort')}
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <LanguageSwitcher className="hidden sm:inline-flex" />
            <button
              type="button"
              aria-label={
                isMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')
              }
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setIsMenuOpen(prev => !prev)}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-border bg-slate-surface/80 text-ink transition hover:border-accent hover:text-white"
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="border-t border-slate-border/70 bg-slate-deep px-4 py-4 shadow-xl"
          >
            <AppBar onNavigate={closeMenu} />
          </div>
        )}
      </header>

      {/* Main Responsive Shell */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 gap-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* Desktop Persistent Labeled Sidebar */}
        <aside className="no-print hidden w-56 shrink-0 lg:block">
          <div className="sticky top-12 rounded-2xl border border-slate-border/70 bg-slate-surface/55 p-4 backdrop-blur">
            <AppBar />
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="mb-8 hidden lg:block">
            <Link
              to="/"
              className="inline-flex flex-wrap items-baseline gap-x-4 gap-y-1 font-display"
            >
              <span className="text-4xl font-bold tracking-tight text-white xl:text-5xl">
                {t('brand.name')}
              </span>
              <span className="border-l-4 border-accent pl-4 text-2xl font-medium text-accent xl:text-3xl">
                {t('brand.roleShort')}
              </span>
            </Link>
          </header>

          <main id="main-content" className="min-w-0 flex-1">
            <Outlet context={outletContext} />
          </main>
        </div>
      </div>

      <Footer onOpenContacts={openContacts} onOpenPrint={openPrint} />

      {showContacts && <ModalContacts onClose={closeContacts} />}
      {showPrint && <ModalPrint onClose={closePrint} />}
    </div>
  );
}
