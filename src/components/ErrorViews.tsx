import React from 'react';
import { WifiOff, AlertCircle, HelpCircle, ArrowLeft, RefreshCw } from 'lucide-react';

interface ErrorViewProps {
  onRetry?: () => void;
  onGoBack?: () => void;
}

/**
 * Highly polished Offline Gateway View
 */
export const OfflineView: React.FC<ErrorViewProps> = ({ onRetry, onGoBack }) => {
  return (
    <div className="bg-white border border-gov-border rounded-2xl shadow-xl max-w-lg w-full mx-auto p-8 text-center relative overflow-hidden my-6">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gov-saffron"></div>
      
      <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-50 text-gov-saffron rounded-full mb-6">
        <WifiOff className="w-8 h-8 animate-pulse" />
      </div>

      <h2 className="text-xl font-bold text-gov-text-primary mb-2">
        Offline Grid Sync Active
      </h2>
      
      <p className="text-sm text-gov-text-secondary mb-6 leading-relaxed">
        Your device is currently disconnected from the central Smart Bharat servers. 
        You can activate <strong className="text-gov-text-primary">Offline Grid Sync Mode</strong> in the accessibility panel to view and search previously cached government schemes.
      </p>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        {onRetry && (
          <button
            onClick={onRetry}
            className="inline-flex items-center justify-center px-4 py-2 bg-gov-saffron text-white text-xs font-semibold rounded-lg hover:bg-opacity-90 transition gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Check Connection
          </button>
        )}
        {onGoBack && (
          <button
            onClick={onGoBack}
            className="inline-flex items-center justify-center px-4 py-2 bg-gov-bg border border-gov-border text-gov-text-primary text-xs font-semibold rounded-lg hover:bg-gov-surface transition gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </button>
        )}
      </div>
    </div>
  );
};

/**
 * Polished 500 Server Error View
 */
export const ServerErrorView: React.FC<ErrorViewProps & { message?: string }> = ({ onRetry, onGoBack, message }) => {
  return (
    <div className="bg-white border border-gov-border rounded-2xl shadow-xl max-w-lg w-full mx-auto p-8 text-center relative overflow-hidden my-6">
      <div className="absolute top-0 left-0 right-0 h-1 bg-red-500"></div>
      
      <div className="inline-flex items-center justify-center w-16 h-16 bg-red-50 text-red-500 rounded-full mb-6">
        <AlertCircle className="w-8 h-8" />
      </div>

      <h2 className="text-xl font-bold text-gov-text-primary mb-2">
        Service Temporary Down
      </h2>
      
      <p className="text-sm text-gov-text-secondary mb-4 leading-relaxed">
        The government server is currently undergoing security validation or is under heavy citizen request volume.
      </p>

      {message && (
        <div className="mb-6 px-3 py-2 bg-gov-bg border border-gov-border rounded font-mono text-[10px] text-red-600 text-left">
          {message}
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        {onRetry && (
          <button
            onClick={onRetry}
            className="inline-flex items-center justify-center px-4 py-2 bg-gov-accent text-white text-xs font-semibold rounded-lg hover:bg-opacity-90 transition gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Retry Connection
          </button>
        )}
        {onGoBack && (
          <button
            onClick={onGoBack}
            className="inline-flex items-center justify-center px-4 py-2 bg-gov-bg border border-gov-border text-gov-text-primary text-xs font-semibold rounded-lg hover:bg-gov-surface transition gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </button>
        )}
      </div>
    </div>
  );
};

/**
 * Polished 404 Not Found View
 */
export const NotFoundView: React.FC<ErrorViewProps> = ({ onGoBack }) => {
  return (
    <div className="bg-white border border-gov-border rounded-2xl shadow-xl max-w-lg w-full mx-auto p-8 text-center relative overflow-hidden my-6">
      <div className="absolute top-0 left-0 right-0 h-1 bg-blue-500"></div>
      
      <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50 text-blue-500 rounded-full mb-6">
        <HelpCircle className="w-8 h-8" />
      </div>

      <h2 className="text-xl font-bold text-gov-text-primary mb-2">
        Sub-Service Not Found
      </h2>
      
      <p className="text-sm text-gov-text-secondary mb-6 leading-relaxed">
        The requested digital gateway page or reference document could not be located in the Smart Bharat index.
      </p>

      {onGoBack && (
        <button
          onClick={onGoBack}
          className="inline-flex items-center justify-center px-4 py-2 bg-gov-accent text-white text-xs font-semibold rounded-lg hover:bg-opacity-90 transition gap-2 mx-auto"
        >
          <ArrowLeft className="w-4 h-4" />
          Return to Portal
        </button>
      )}
    </div>
  );
};
