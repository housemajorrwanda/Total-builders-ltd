import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = {
  children: ReactNode;
};

type State = {
  hasError: boolean;
};

class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Unhandled UI error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center px-6 bg-[#FEF9E1] text-[#0F172A]">
          <div className="max-w-xl text-center">
            <p className="text-[#fd9800] font-bold text-lg mb-2">Something went wrong</p>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Unexpected error</h1>
            <p className="text-[#454F5E] mb-8">
              An unexpected error occurred. Please refresh the page. If the problem continues,
              contact us for help.
            </p>
            <div className="flex flex-row gap-4 justify-center flex-wrap">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="rounded-full py-3 px-6 text-white bg-[#fd9800] hover:brightness-110 font-semibold"
              >
                Reload page
              </button>
              <a
                href="/"
                className="rounded-full py-3 px-6 text-[#0F172A] border-2 border-[#0F172A] hover:bg-[#0F172A] hover:text-white transition-colors font-semibold"
              >
                Go to Home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
