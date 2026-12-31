import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'অপ্রত্যাশিত ত্রুটি হয়েছে।',
    };
  }

  componentDidCatch(error: Error) {
    console.error('UI ErrorBoundary caught error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen w-full bg-[#F3F4F6] text-[#111827] flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white border border-[#111827] rounded-[2px] p-5 space-y-3 text-center">
            <h1 className="text-[16px] font-extrabold text-[#111827]">
              দুঃখিত, পেজটি লোড করতে সমস্যা হয়েছে
            </h1>
            <p className="text-[12px] text-[#4B5563] break-words">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="w-full h-10 bg-[#0B0F19] hover:bg-[#2563EB] text-white text-[12.5px] font-bold rounded-[2px] cursor-pointer transition-colors"
            >
              পেজ রিলোড করুন
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
