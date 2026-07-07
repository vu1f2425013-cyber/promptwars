import React, { ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

interface Props {
  children?: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error captured by Smart Bharat ErrorBoundary:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  private handleGoHome = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = '/';
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen bg-[#F4F6F8] flex items-center justify-center p-6 font-sans">
          <div className="bg-white border-2 border-[#D1D5DB] rounded-2xl shadow-xl max-w-lg w-full p-8 text-center relative overflow-hidden">
            {/* Top decorative bar */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#FF9933] via-white to-[#138808]"></div>
            
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#FEF3C7] text-[#D97706] rounded-full mb-6 mt-2">
              <AlertTriangle className="w-8 h-8" />
            </div>

            <h1 className="text-2xl font-bold text-[#1F2937] tracking-tight mb-3">
              Application System Check Needed
            </h1>
            
            <p className="text-sm text-[#4B5563] mb-6 leading-relaxed">
              We apologize! The Smart Bharat secure gateway encountered an issue rendering this section. Your citizen session and details remain safe.
            </p>

            {this.state.error && (
              <div className="bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg p-3 text-left mb-6 font-mono text-[11px] text-[#374151] max-h-32 overflow-y-auto">
                <span className="font-semibold text-red-600">Error:</span> {this.state.error.message}
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={this.handleReset}
                className="inline-flex items-center justify-center px-5 py-2.5 bg-[#FF9933] hover:bg-[#E0801F] text-white text-xs font-semibold rounded-lg transition shadow-md gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Retry & Refresh Gateway
              </button>
              
              <button
                onClick={this.handleGoHome}
                className="inline-flex items-center justify-center px-5 py-2.5 bg-white border border-[#D1D5DB] hover:bg-[#F9FAFB] text-[#374151] text-xs font-semibold rounded-lg transition gap-2"
              >
                <Home className="w-4 h-4" />
                Return to Home Portal
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-[#F3F4F6] text-[10px] text-[#9CA3AF] uppercase tracking-wider font-mono">
              Smart Bharat Portal Safeguard Active
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
export default ErrorBoundary;
