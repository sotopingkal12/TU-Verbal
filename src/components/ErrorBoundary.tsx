import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Terjadi kesalahan tidak terduga.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[var(--canvas)] p-6 text-[var(--ink)]">
          <div className="max-w-md rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 space-y-3">
            <h1 className="font-display text-lg font-bold text-[var(--ink)]">
              Terjadi Gangguan Sementara
            </h1>
            <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
              Beberapa data atau sinkronisasi mengalami kendala. Data lokal Anda tetap aman.
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, message: '' });
                window.location.reload();
              }}
              className="rounded-lg bg-[var(--accent-btn)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--accent-btn-hover)] cursor-pointer"
            >
              Muat Ulang Halaman
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
