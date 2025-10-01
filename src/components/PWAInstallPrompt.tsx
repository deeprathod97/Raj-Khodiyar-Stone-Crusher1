import React from 'react';
import { Download, X, Share2, Bell, Smartphone, Home, Zap, Monitor, Tablet } from 'lucide-react';
import { usePWA } from '../hooks/usePWA';

const PWAInstallPrompt: React.FC = () => {
  const { 
    showInstallPrompt, 
    installApp, 
    dismissInstallPrompt,
    shareApp,
    requestNotificationPermission
  } = usePWA();

  if (!showInstallPrompt) {
    return null;
  }

  const handleInstall = () => {
    installApp();
  };

  const handleShare = () => {
    shareApp();
  };

  const handleNotification = async () => {
    await requestNotificationPermission();
  };

  const getDeviceType = () => {
    const userAgent = navigator.userAgent;
    if (/Android/i.test(userAgent)) return 'Android';
    if (/iPhone|iPad|iPod/i.test(userAgent)) return 'iOS';
    if (/Windows/i.test(userAgent)) return 'Windows';
    if (/Mac/i.test(userAgent)) return 'Mac';
    return 'Desktop';
  };

  const deviceType = getDeviceType();

  const getInstallInstructions = () => {
    switch (deviceType) {
      case 'Android':
        return {
          icon: <Smartphone className="h-5 w-5" />,
          title: 'Android માં ઇન્સ્ટોલ કરો',
          steps: [
            '1. "ઇન્સ્ટોલ કરો" બટન દબાવો',
            '2. અથવા Chrome મેનુ → "Add to Home screen"',
            '3. હોમ સ્ક્રીન પર એપ આઇકન દેખાશે'
          ]
        };
      case 'iOS':
        return {
          icon: <Smartphone className="h-5 w-5" />,
          title: 'iPhone/iPad માં ઇન્સ્ટોલ કરો',
          steps: [
            '1. Safari બ્રાઉઝરમાં ખોલો',
            '2. Share બટન (📤) દબાવો',
            '3. "Add to Home Screen" પસંદ કરો'
          ]
        };
      case 'Windows':
        return {
          icon: <Monitor className="h-5 w-5" />,
          title: 'Windows માં ઇન્સ્ટોલ કરો',
          steps: [
            '1. Chrome/Edge બ્રાઉઝરમાં ખોલો',
            '2. Address bar માં ⬇️ આઇકન ક્લિક કરો',
            '3. "Install" બટન દબાવો'
          ]
        };
      default:
        return {
          icon: <Monitor className="h-5 w-5" />,
          title: 'Desktop માં ઇન્સ્ટોલ કરો',
          steps: [
            '1. "ઇન્સ્ટોલ કરો" બટન દબાવો',
            '2. અથવા browser menu → "Install app"',
            '3. Desktop પર shortcut બનશે'
          ]
        };
    }
  };

  const instructions = getInstallInstructions();
  return (
    <div className="fixed top-4 left-4 right-4 md:left-auto md:right-4 md:max-w-md bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl p-5 z-50 animate-slide-down shadow-xl">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-3 rounded-xl shadow-lg">
            <Smartphone className="h-6 w-6 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-blue-900 text-lg">1️⃣ એપ ઇન્સ્ટોલ કરો</h3>
            <p className="text-sm text-blue-700 font-medium">Installable PWA App</p>
          </div>
        </div>
        <button
          onClick={dismissInstallPrompt}
          className="text-blue-400 hover:text-red-500 transition-colors p-1 rounded-full hover:bg-red-50"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="bg-white rounded-lg p-4 mb-4 border border-blue-100">
        <div className="mb-3">
          <div className="flex items-center space-x-2 mb-2">
            <Home className="h-4 w-4 text-blue-600" />
            <span className="font-semibold text-blue-800">Add to Home Screen (A2HS)</span>
          </div>
          <p className="text-sm text-blue-700 mb-3">
            📱 Native app experience with own icon & splash screen
          </p>
        </div>
        
        <div className="grid grid-cols-2 gap-3 text-xs mb-3">
          <div className="flex items-center space-x-1 text-green-600">
            <CheckCircle className="h-3 w-3" />
            <span>Native App Feel</span>
          </div>
          <div className="flex items-center space-x-1 text-blue-600">
            <Zap className="h-3 w-3" />
            <span>Lightning Fast</span>
          </div>
          <div className="flex items-center space-x-1 text-purple-600">
            <Globe className="h-3 w-3" />
            <span>Cross-Platform</span>
          </div>
          <div className="flex items-center space-x-1 text-orange-600">
            <Download className="h-3 w-3" />
            <span>Works Offline</span>
          </div>
        </div>
        
        <div className="bg-blue-50 p-2 rounded text-xs">
          <div className="flex items-center space-x-1 text-blue-700">
            <Home className="h-3 w-3" />
            <span><strong>2️⃣ Cross-Platform:</strong> Works on Mobile, Desktop & Tablet</span>
          </div>
        </div>
      </div>

      <div className="flex space-x-2 mb-3">
        <button
          onClick={handleInstall}
          className="flex-1 flex items-center justify-center space-x-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-lg font-semibold animate-pulse"
        >
          <Download className="h-5 w-5" />
          <span>Install PWA App</span>
        </button>
        <button
          onClick={dismissInstallPrompt}
          className="px-4 py-3 text-gray-600 hover:text-gray-800 transition-colors rounded-lg hover:bg-gray-100"
        >
          પછીથી
        </button>
      </div>

      <div className="flex space-x-2">
        <button
          onClick={handleShare}
          className="flex-1 flex items-center justify-center space-x-2 bg-green-100 text-green-700 px-3 py-2 rounded-lg hover:bg-green-200 transition-colors text-sm font-medium"
        >
          <Share2 className="h-4 w-4" />
          <span>શેર કરો</span>
        </button>
        <button
          onClick={handleNotification}
          className="flex-1 flex items-center justify-center space-x-2 bg-purple-100 text-purple-700 px-3 py-2 rounded-lg hover:bg-purple-200 transition-colors text-sm font-medium"
        >
          <Bell className="h-4 w-4" />
          <span>નોટિફિકેશન</span>
        </button>
      </div>
      
      <div className="mt-3 pt-3 border-t border-blue-200">
       <div className="space-y-2">
         <div className="flex items-center space-x-2 text-blue-700">
           {instructions.icon}
           <span className="font-semibold text-sm">{instructions.title}</span>
         </div>
         <div className="text-xs text-blue-600 space-y-1">
           {instructions.steps.map((step, index) => (
             <p key={index}>{step}</p>
           ))}
         </div>
       </div>
      </div>
    </div>
  );
};

export default PWAInstallPrompt;