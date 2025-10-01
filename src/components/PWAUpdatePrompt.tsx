import React from 'react';
import { RefreshCw, X } from 'lucide-react';
import { usePWA } from '../hooks/usePWA';

const PWAUpdatePrompt: React.FC = () => {
  const { isUpdateAvailable, updateApp } = usePWA();
  const [showPrompt, setShowPrompt] = React.useState(false);

  React.useEffect(() => {
    if (isUpdateAvailable) {
      setShowPrompt(true);
    }
  }, [isUpdateAvailable]);

  if (!showPrompt) {
    return null;
  }

  const handleUpdate = () => {
    updateApp();
    setShowPrompt(false);
  };

  const handleDismiss = () => {
    setShowPrompt(false);
  };

  return (
    <div className="fixed top-4 left-4 right-4 md:left-auto md:right-4 md:max-w-sm bg-blue-100 border border-blue-200 rounded-lg p-4 z-50 animate-slide-down">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <div className="bg-blue-600 p-2 rounded-lg">
            <RefreshCw className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-blue-800">નવું અપડેટ ઉપલબ્ધ</h3>
            <p className="text-sm text-blue-600">New Update Available</p>
          </div>
        </div>
        <button
          onClick={handleDismiss}
          className="text-blue-400 hover:text-blue-600 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <p className="text-sm text-blue-700 mb-4">
        નવા ફીચર્સ અને સુધારા ઉપલબ્ધ છે. એપ્લિકેશન અપડેટ કરો.
      </p>

      <div className="flex space-x-2">
        <button
          onClick={handleUpdate}
          className="flex-1 flex items-center justify-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <RefreshCw className="h-4 w-4" />
          <span>અપડેટ કરો</span>
        </button>
        <button
          onClick={handleDismiss}
          className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          પછીથી
        </button>
      </div>
    </div>
  );
};

export default PWAUpdatePrompt;