// PWA Utility functions

export const registerServiceWorker = async (): Promise<ServiceWorkerRegistration | null> => {
  if ('serviceWorker' in navigator) {
    try {
      const registration = await navigator.serviceWorker.register('/sw.js', {
        scope: '/'
      });
      
      console.log('PWA: Service Worker registered successfully:', registration);
      
      // Handle updates
      registration.addEventListener('updatefound', () => {
        const newWorker = registration.installing;
        if (newWorker) {
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              // New content is available, show update notification
              showUpdateNotification();
            }
          });
        }
      });
      
      return registration;
    } catch (error) {
      console.warn('PWA: Service Worker registration failed:', error);
      return null;
    }
  }
  
  console.log('PWA: Service Worker not supported');
  return null;
};

export const showUpdateNotification = (): void => {
  if (confirm('નવું અપડેટ ઉપલબ્ધ છે. એપ્લિકેશન રીલોડ કરવું છે? (New update available. Reload app?)')) {
    window.location.reload();
  }
};

export const requestNotificationPermission = async (): Promise<NotificationPermission> => {
  if ('Notification' in window) {
    const permission = await Notification.requestPermission();
    console.log('PWA: Notification permission:', permission);
    return permission;
  }
  return 'denied';
};

export const showNotification = (title: string, options?: NotificationOptions): void => {
  if ('Notification' in window && Notification.permission === 'granted') {
    const defaultOptions: NotificationOptions = {
      icon: '/icons/icon-192x192.png',
      badge: '/icons/icon-72x72.png',
      vibrate: [200, 100, 200],
      ...options
    };
    
    new Notification(title, defaultOptions);
  }
};

export const scheduleBackgroundSync = (tag: string): void => {
  if ('serviceWorker' in navigator && 'sync' in window.ServiceWorkerRegistration.prototype) {
    navigator.serviceWorker.ready.then((registration) => {
      return registration.sync.register(tag);
    }).catch((error) => {
      console.error('PWA: Background sync registration failed:', error);
    });
  }
};

export const schedulePeriodicBackgroundSync = (tag: string): void => {
  if ('serviceWorker' in navigator && 'periodicSync' in window.ServiceWorkerRegistration.prototype) {
    navigator.serviceWorker.ready.then((registration) => {
      return (registration as any).periodicSync.register(tag, {
        minInterval: 24 * 60 * 60 * 1000, // 24 hours
      });
    }).catch((error) => {
      console.error('PWA: Periodic background sync registration failed:', error);
    });
  }
};

export const isAppInstalled = (): boolean => {
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches;
  const isInWebAppiOS = (window.navigator as any).standalone === true;
  return isStandalone || isInWebAppiOS;
};

export const getInstallPrompt = (): Promise<any> => {
  return new Promise((resolve) => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      resolve(e);
    };
    
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    
    // Timeout after 5 seconds
    setTimeout(() => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      resolve(null);
    }, 5000);
  });
};

export const shareContent = async (data: ShareData): Promise<void> => {
  if (navigator.share) {
    try {
      await navigator.share(data);
      console.log('PWA: Content shared successfully');
    } catch (error) {
      console.error('PWA: Error sharing content:', error);
      // Fallback to clipboard
      if (data.url) {
        await navigator.clipboard.writeText(data.url);
        showNotification('લિંક કોપી થઈ ગઈ (Link copied)', {
          body: 'લિંક ક્લિપબોર્ડમાં કોપી થઈ ગઈ છે'
        });
      }
    }
  } else {
    // Fallback for browsers that don't support Web Share API
    if (data.url) {
      await navigator.clipboard.writeText(data.url);
      showNotification('લિંક કોપી થઈ ગઈ (Link copied)', {
        body: 'લિંક ક્લિપબોર્ડમાં કોપી થઈ ગઈ છે'
      });
    }
  }
};

export const addToHomeScreen = (): void => {
  // For iOS Safari
  if ((navigator as any).standalone === false) {
    showNotification('હોમ સ્ક્રીન પર ઉમેરો (Add to Home Screen)', {
      body: 'Safari મેનુમાં "Add to Home Screen" પર ક્લિક કરો'
    });
  }
};