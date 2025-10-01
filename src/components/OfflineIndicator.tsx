import React from 'react';
import { WifiOff, Wifi } from 'lucide-react';
import { usePWA } from '../hooks/usePWA';

const OfflineIndicator: React.FC = () => {
  const { isOnline } = usePWA();

  if (isOnline) {
    return null;
  }

  return (
    <div className="fixed top-16 left-4 right-4 md:left-auto md:right-4 md:max-w-sm bg-orange-100 border border-orange-200 rounded-lg p-3 z-40 animate-slide-down">
      <div className="flex items-center space-x-2">
        <WifiOff className="h-5 w-5 text-orange-600" />
        <div>
          <p className="text-sm font-medium text-orange-800">ઓફલાઇન મોડ (Offline Mode)</p>
          <p className="text-xs text-orange-600">ડેટા સ્થાનિક રીતે સેવ થશે</p>
        </div>
      </div>
    </div>
  );
};

export default OfflineIndicator;