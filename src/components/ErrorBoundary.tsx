import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected application error occurred.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('[ErrorBoundary] Uncaught render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F9F7F2] dark:bg-[#0B1526] p-6">
          <div className="max-w-lg w-full bg-white dark:bg-[#11213A] border border-[#B5945B] rounded-lg p-6 sm:p-8 space-y-4 text-center">
            <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#7A5E2E] dark:text-[#B5945B]">
              Chambers Notice
            </p>
            <h1 className="font-serif-display text-2xl font-semibold text-[#0F1E36] dark:text-white">
              Something went wrong. Please call +91 8790274174.
            </h1>
            <p className="text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
              The page encountered an unexpected issue. You may reload this page or contact the chambers directly by phone.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <a
                href="tel:+918790274174"
                className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-[#0F1E36] dark:bg-[#B5945B] text-white dark:text-[#0F1E36] text-sm font-semibold hover:bg-[#1C3557] dark:hover:bg-[#C9A86A] transition-colors"
              >
                Call +91 8790274174
              </a>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0B1526] text-[#0F1E36] dark:text-white text-sm font-semibold hover:border-[#B5945B] transition-colors cursor-pointer"
              >
                Reload Page
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
