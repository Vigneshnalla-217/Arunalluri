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
        <div className="min-h-screen flex items-center justify-center bg-[#F3F5F6] dark:bg-[#0F1B26] p-6">
          <div className="max-w-lg w-full bg-white dark:bg-[#16283A] border border-[#D9B25F] rounded-lg p-6 sm:p-8 space-y-4 text-center">
            <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#8A6518] dark:text-[#D9B25F]">
              Application Notice
            </p>
            <h1 className="font-serif-display text-2xl font-semibold text-[#0F1B26] dark:text-white">
              Something went wrong
            </h1>
            <p className="text-sm text-[#334454] dark:text-slate-300 leading-relaxed">
              The page encountered an unexpected issue. Please reload to continue browsing.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-md bg-[#0F1B26] dark:bg-[#D9B25F] text-white dark:text-[#0F1B26] text-sm font-semibold cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
