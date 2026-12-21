import { Component, type ErrorInfo, type ReactNode } from 'react';
import i18n from '../i18n';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Error is intentionally handled with a user-facing fallback UI.
  }

  handleReload = (): void => {
    window.location.reload();
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center text-ink"
        >
          <h1 className="font-display text-3xl font-bold text-white">
            {i18n.t('sections.errorTitle')}
          </h1>
          <p className="max-w-md text-base text-ink-muted">
            {i18n.t('sections.errorDescription')}
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-slate-deep transition hover:bg-accent-bright cursor-pointer"
          >
            {i18n.t('sections.reload')}
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
