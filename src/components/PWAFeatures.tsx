import React from 'react';
import { 
  Wifi, 
  Download, 
  Bell, 
  Share2, 
  Smartphone, 
  Zap, 
  Shield, 
  RefreshCw,
  Home,
  Globe,
  CheckCircle,
  AlertCircle,
  Info,
  Monitor,
  Tablet,
  QrCode,
  Link,
  Copy
} from 'lucide-react';
import { usePWA } from '../hooks/usePWA';

const PWAFeatures: React.FC = () => {
  const { 
    isInstalled, 
    isInstallable,
    isOnline, 
    installApp,
    shareApp, 
    requestNotificationPermission,
    showNotification 
  } = usePWA();

  const [showAdvancedFeatures, setShowAdvancedFeatures] = useState(false);

  const handleTestNotification = async () => {
    const permission = await requestNotificationPermission();
    if (permission === 'granted') {
      showNotification('ટેસ્ટ નોટિફિકેશન', {
        body: 'આ એક ટેસ્ટ નોટિફિકેશન છે!',
        vibrate: [200, 100, 200]
      });
    }
  };

  const handleInstallApp = async () => {
    try {
      await installApp();
    } catch (error) {
      console.error('Install failed:', error);
    }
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
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches;
  const isInWebAppiOS = (window.navigator as any).standalone === true;
  const isRunningAsApp = isStandalone || isInWebAppiOS;

  const copyAppLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin);
      showNotification('લિંક કોપી થઈ ગઈ!', {
        body: 'એપ લિંક ક્લિપબોર્ડમાં કોપી થઈ ગઈ છે'
      });
    } catch (error) {
      console.error('Failed to copy link:', error);
    }
  };

  const generateQRCode = () => {
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(window.location.origin)}`;
    window.open(qrUrl, '_blank');
  };

  const platformSupport = [
    {
      platform: 'Android',
      icon: <Smartphone className="h-6 w-6" />,
      support: 'Full Support',
      features: ['Add to Home Screen', 'Native App Feel', 'Offline Mode', 'Push Notifications'],
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      platform: 'Windows',
      icon: <Monitor className="h-6 w-6" />,
      support: 'Full Support',
      features: ['Desktop Install', 'Taskbar Icon', 'Start Menu', 'Offline Mode'],
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      platform: 'Chrome/Edge',
      icon: <Globe className="h-6 w-6" />,
      support: 'Full Support',
      features: ['Browser Install', 'Desktop Shortcut', 'App Window', 'Background Sync'],
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      platform: 'iOS Safari',
      icon: <Tablet className="h-6 w-6" />,
      support: 'Limited Support',
      features: ['Add to Home Screen', 'Full Screen', 'Basic Offline', 'Web App'],
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  const features = [
    {
      icon: <Wifi className="h-6 w-6" />,
      title: 'ઓફલાઇન કામ',
      description: 'ઇન્ટરનેટ વિના પણ કામ કરે છે',
      status: isOnline ? 'ઓનલાઇન' : 'ઓફલાઇન',
      color: isOnline ? 'text-green-600' : 'text-orange-600'
    },
    {
      icon: <Download className="h-6 w-6" />,
      title: 'ઇન્સ્ટોલેશન',
      description: 'ફોન પર એપ જેવું ઇન્સ્ટોલ કરો અને હોમ સ્ક્રીન પર ઉમેરો',
      status: isInstalled ? 'ઇન્સ્ટોલ થયેલ' : 'ઇન્સ્ટોલ કરો',
      color: isInstalled ? 'text-green-600' : 'text-blue-600',
      action: !isInstalled && isInstallable ? handleInstallApp : undefined,
      actionText: 'ઇન્સ્ટોલ કરો'
    },
    {
      icon: <Bell className="h-6 w-6" />,
      title: 'નોટિફિકેશન',
      description: 'મહત્વપૂર્ણ અપડેટ્સ મેળવો',
      action: handleTestNotification,
      actionText: 'ટેસ્ટ કરો',
      color: 'text-purple-600'
    },
    {
      icon: <Share2 className="h-6 w-6" />,
      title: 'શેર કરો',
      description: 'અન્ય લોકો સાથે શેર કરો',
      action: () => shareApp(),
      actionText: 'શેર કરો',
      color: 'text-green-600'
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: 'ઝડપી લોડિંગ',
      description: 'કેશ થયેલ ડેટા ઝડપથી લોડ થાય છે',
      color: 'text-yellow-600'
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: 'સુરક્ષિત',
      description: 'HTTPS અને સુરક્ષિત કનેક્શન',
      color: 'text-blue-600'
    }
  ];

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center space-x-3 mb-6">
        <Smartphone className="h-8 w-8 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-800">PWA ફીચર્સ (PWA Features)</h2>
      </div>

      {/* App Status Banner */}
      {isRunningAsApp && (
        <div className="mb-6 p-4 bg-gradient-to-r from-green-100 to-emerald-100 border-2 border-green-200 rounded-lg">
          <div className="flex items-center space-x-3">
            <CheckCircle className="h-8 w-8 text-green-600" />
            <div>
              <h3 className="text-lg font-bold text-green-800">🎉 એપ સફળતાપૂર્વક ઇન્સ્ટોલ થયેલ છે!</h3>
              <p className="text-green-700">તમે હવે આ એપને નેટિવ એપ તરીકે ઉપયોગ કરી રહ્યા છો!</p>
            </div>
          </div>
        </div>
      )}

      {/* 1️⃣ Installable App Section */}
      <div className="mb-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border-l-4 border-blue-500">
        <div className="flex items-center space-x-3 mb-4">
          <div className="bg-blue-600 p-3 rounded-full">
            <Home className="h-6 w-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-blue-800">1️⃣ Installable App (ઇન્સ્ટોલેબલ એપ)</h3>
            <p className="text-blue-600">Add to Home Screen (A2HS) - હોમ સ્ક્રીન પર ઉમેરો</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div className="bg-white p-4 rounded-lg border border-blue-200">
            <div className="flex items-center space-x-2 mb-2">
              <Smartphone className="h-5 w-5 text-blue-600" />
              <span className="font-semibold text-blue-800">Native App Experience</span>
            </div>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Own app icon on home screen</li>
              <li>• Custom splash screen</li>
              <li>• Full-screen experience</li>
              <li>• No browser UI</li>
            </ul>
          </div>
          
          <div className="bg-white p-4 rounded-lg border border-blue-200">
            <div className="flex items-center space-x-2 mb-2">
              <Download className="h-5 w-5 text-blue-600" />
              <span className="font-semibold text-blue-800">Easy Installation</span>
            </div>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• One-click install</li>
              <li>• No app store needed</li>
              <li>• Instant updates</li>
              <li>• Small download size</li>
            </ul>
          </div>
        </div>
        
        {!isInstalled && isInstallable && (
          <button
            onClick={handleInstallApp}
            className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-lg font-semibold"
          >
            <Download className="h-5 w-5" />
            <span>હવે ઇન્સ્ટોલ કરો (Install Now)</span>
          </button>
        )}
      </div>

      {/* 2️⃣ Cross-Platform Section */}
      <div className="mb-8 p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border-l-4 border-purple-500">
        <div className="flex items-center space-x-3 mb-4">
          <div className="bg-purple-600 p-3 rounded-full">
            <Globe className="h-6 w-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-purple-800">2️⃣ Cross-Platform (ક્રોસ-પ્લેટફોર્મ)</h3>
            <p className="text-purple-600">Same code runs everywhere - એક જ કોડ બધે ચાલે છે</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="bg-white p-4 rounded-lg border border-purple-200 text-center">
            <Smartphone className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <h4 className="font-semibold text-purple-800">📱 Mobile</h4>
            <p className="text-sm text-purple-600">Android & iOS</p>
            <p className="text-xs text-purple-500">Touch-optimized UI</p>
          </div>
          
          <div className="bg-white p-4 rounded-lg border border-purple-200 text-center">
            <Monitor className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <h4 className="font-semibold text-purple-800">💻 Desktop</h4>
            <p className="text-sm text-purple-600">Windows & Mac</p>
            <p className="text-xs text-purple-500">Keyboard shortcuts</p>
          </div>
          
          <div className="bg-white p-4 rounded-lg border border-purple-200 text-center">
            <Tablet className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <h4 className="font-semibold text-purple-800">📟 Tablet</h4>
            <p className="text-sm text-purple-600">iPad & Android</p>
            <p className="text-xs text-purple-500">Adaptive layout</p>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg border border-purple-200">
          <h4 className="font-semibold text-purple-800 mb-2">✨ Responsive Design Benefits:</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-purple-700">
            <div>• Smooth UI across all devices</div>
            <div>• No separate Android/iOS apps needed</div>
            <div>• Automatic screen size adaptation</div>
            <div>• Consistent user experience</div>
          </div>
        </div>
      </div>

      {/* Platform Support Details */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">🌐 Platform Support (પ્લેટફોર્મ સપોર્ટ)</h3>
          <button
            onClick={() => setShowAdvancedFeatures(!showAdvancedFeatures)}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            {showAdvancedFeatures ? 'Hide Details' : 'Show Details'}
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {platformSupport.map((platform, index) => (
            <div key={index} className={`${platform.bgColor} p-4 rounded-lg border`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <div className={platform.color}>
                    {platform.icon}
                  </div>
                  <span className="font-semibold text-gray-800">{platform.platform}</span>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  platform.support === 'Full Support' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-orange-100 text-orange-800'
                }`}>
                  {platform.support}
                </span>
              </div>
              
              {showAdvancedFeatures && (
                <div className="space-y-1">
                  {platform.features.map((feature, idx) => (
                    <div key={idx} className="text-xs text-gray-600 flex items-center">
                      <CheckCircle className="h-3 w-3 text-green-500 mr-1" />
                      {feature}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Installation Status */}
      <div className="mb-6 p-4 rounded-lg border-2 border-dashed border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {isInstalled ? (
              <CheckCircle className="h-6 w-6 text-green-600" />
            ) : isInstallable ? (
              <AlertCircle className="h-6 w-6 text-orange-600" />
            ) : (
              <Info className="h-6 w-6 text-blue-600" />
            )}
            <div>
              <h3 className="font-semibold text-gray-800">
                {isInstalled ? 'એપ ઇન્સ્ટોલ થયેલ છે' : isInstallable ? 'એપ ઇન્સ્ટોલ કરવા તૈયાર છે' : 'PWA સપોર્ટ ચેક કરી રહ્યા છીએ'}
              </h3>
              <p className="text-sm text-gray-600">
                {isInstalled 
                  ? 'તમે આ એપને સફળતાપૂર્વક ઇન્સ્ટોલ કર્યું છે!' 
                  : isInstallable 
                  ? 'હવે તમે આ એપને તમારા ડિવાઇસ પર ઇન્સ્ટોલ કરી શકો છો.'
                  : 'કૃપા કરીને થોડી રાહ જુઓ...'
                }
              </p>
            </div>
          </div>
          {!isInstalled && isInstallable && (
            <button
              onClick={handleInstallApp}
              className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-lg"
            >
              <Download className="h-4 w-4" />
              <span>હવે ઇન્સ્ટોલ કરો</span>
            </button>
          )}
        </div>
      </div>

      {/* Export Buttons */}
      <div className="flex flex-wrap gap-3 mb-6">
        <button
          onClick={copyAppLink}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Copy className="h-4 w-4" />
          <span>લિંક કોપી કરો</span>
        </button>
        <button
          onClick={generateQRCode}
          className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          <QrCode className="h-4 w-4" />
          <span>QR કોડ બનાવો</span>
        </button>
        <button
          onClick={() => shareApp()}
          className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          <Share2 className="h-4 w-4" />
          <span>એપ શેર કરો</span>
        </button>
      </div>

      {/* Device-Specific Download Instructions */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6 mb-6">
        <div className="flex items-center space-x-3 mb-4">
          {deviceType === 'Android' || deviceType === 'iOS' ? (
            <Smartphone className="h-6 w-6 text-green-600" />
          ) : (
            <Monitor className="h-6 w-6 text-blue-600" />
          )}
          <h3 className="text-lg font-semibold text-gray-800">
            {deviceType} માં ડાઉનલોડ કરો (Download on {deviceType})
          </h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-lg border">
            <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
              <Download className="h-4 w-4 mr-2 text-blue-600" />
              ઝડપી ઇન્સ્ટોલ (Quick Install)
            </h4>
            {deviceType === 'Android' && (
              <div className="space-y-2 text-sm text-gray-600">
                <p>• ઉપરના "હવે ઇન્સ્ટોલ કરો" બટન દબાવો</p>
                <p>• Chrome બ્રાઉઝર મેનુ → "Add to Home screen"</p>
                <p>• હોમ સ્ક્રીન પર એપ આઇકન દેખાશે</p>
              </div>
            )}
            {deviceType === 'iOS' && (
              <div className="space-y-2 text-sm text-gray-600">
                <p>• Safari બ્રાઉઝરમાં ખોલો</p>
                <p>• Share બટન (📤) દબાવો</p>
                <p>• "Add to Home Screen" પસંદ કરો</p>
              </div>
            )}
            {(deviceType === 'Windows' || deviceType === 'Mac' || deviceType === 'Desktop') && (
              <div className="space-y-2 text-sm text-gray-600">
                <p>• ઉપરના "હવે ઇન્સ્ટોલ કરો" બટન દબાવો</p>
                <p>• Browser address bar માં ⬇️ આઇકન ક્લિક કરો</p>
                <p>• Desktop પર shortcut બનશે</p>
              </div>
            )}
          </div>
          
          <div className="bg-white p-4 rounded-lg border">
            <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
              <Share2 className="h-4 w-4 mr-2 text-green-600" />
              અન્ય ડિવાઇસમાં (Other Devices)
            </h4>
            <div className="space-y-2 text-sm text-gray-600">
              <p>• QR કોડ બનાવો અને સ્કેન કરો</p>
              <p>• લિંક કોપી કરીને WhatsApp/SMS મોકલો</p>
              <p>• Share બટન વાપરીને મોકલો</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {features.map((feature, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-all duration-200 hover:border-blue-300"
          >
            <div className="flex items-center space-x-3 mb-3">
              <div className={`${feature.color}`}>
                {feature.icon}
              </div>
              <h3 className="font-semibold text-gray-800">{feature.title}</h3>
            </div>
            
            <p className="text-sm text-gray-600 mb-3">{feature.description}</p>
            
            {feature.status && (
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">સ્થિતિ:</span>
                <span className={`text-xs font-medium ${feature.color}`}>
                  {feature.status}
                </span>
              </div>
            )}
            
            {feature.action && (
              <button
                onClick={feature.action}
                className="w-full mt-3 px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm font-medium"
              >
                {feature.actionText || 'ટેસ્ટ કરો'}
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <div className="flex items-center space-x-2 mb-2">
          <Home className="h-5 w-5 text-blue-600" />
          <h3 className="font-semibold text-blue-800">વિગતવાર ગાઇડ (Detailed Guide)</h3>
        </div>
        <div className="text-sm text-blue-700 space-y-1">
          <p><strong>📱 Android/Chrome:</strong> "Add to Home Screen" બટન દબાવો અથવા ઉપરના install બટન પર ક્લિક કરો</p>
          <p><strong>🍎 iOS Safari:</strong> Share બટન (📤) → "Add to Home Screen" પર ક્લિક કરો</p>
          <p><strong>💻 Desktop:</strong> Address bar માં install આઇકન (⬇️) ક્લિક કરો</p>
          <p><strong>🔗 શેર કરવા:</strong> QR કોડ બનાવો, લિંક કોપી કરો, અથવા share બટન વાપરો</p>
          <p><strong>💡 ફાયદા:</strong> ઝડપી એક્સેસ, ઓફલાઇન કામ, નોટિફિકેશન, બેટર પરફોર્મન્સ</p>
        </div>
      </div>
    </div>
  );
};

export default PWAFeatures;