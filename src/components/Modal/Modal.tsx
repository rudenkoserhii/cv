import { useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import { useFocusTrap } from '../../hooks/useFocusTrap';

export interface ModalProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
  maxWidthClass?: string;
  className?: string;
  headerActions?: ReactNode;
}

export function Modal({
  title,
  onClose,
  children,
  maxWidthClass = 'max-w-md',
  className = '',
  headerActions,
}: ModalProps) {
  const { t } = useTranslation();
  const dialogRef = useRef<HTMLDivElement>(null);
  useFocusTrap(dialogRef, onClose);

  const portalRoot = document.getElementById('modal-root') ?? document.body;

  return createPortal(
    <div
      data-testid="modal-overlay"
      onClick={event => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className={`relative max-h-[90dvh] w-full overflow-y-auto rounded-2xl border border-slate-border bg-slate-deep p-6 text-ink shadow-2xl ${maxWidthClass} ${className}`}
      >
        <div className="no-print mb-4 flex items-center justify-between gap-4 border-b border-slate-border/70 pb-3">
          <h2 className="font-display text-xl font-bold text-white">{title}</h2>
          <div className="flex items-center gap-2">
            {headerActions}
            <button
              type="button"
              onClick={onClose}
              aria-label={t('actions.close')}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-border text-ink transition hover:border-accent hover:bg-slate-surface hover:text-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
        {children}
      </div>
    </div>,
    portalRoot
  );
}
