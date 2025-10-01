import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { 
  registerServiceWorker, 
  requestNotificationPermission, 
  scheduleBackgroundSync,
  schedulePeriodicBackgroundSync 
} from './utils/pwaUtils';

// Register Service Worker
registerServiceWorker().then((registration) => {
  if (registration) {
    console.log('PWA: Service Worker registered successfully');
    
    // Request notification permission
    requestNotificationPermission().then((permission) => {
      console.log('PWA: Notification permission:', permission);
      
      // Show welcome notification if permission granted
      if (permission === 'granted') {
        setTimeout(() => {
          if ('Notification' in window) {
            new Notification('રાજ ખોડિયાર સ્ટોન ક્રશર', {
              body: 'એપ તૈયાર છે! હવે તમે ઓફલાઇન પણ ઉપયોગ કરી શકો છો.',
              icon: '/icons/icon-192x192.png',
              badge: '/icons/icon-72x72.png',
              vibrate: [200, 100, 200]
            });
          }
        }, 2000);
      }
    });
    
    // Schedule background sync
    scheduleBackgroundSync('background-sync-bills');
    scheduleBackgroundSync('background-sync-customers');
    scheduleBackgroundSync('background-sync-payments');
    
    // Schedule periodic sync (if supported)
    schedulePeriodicBackgroundSync('background-sync-data');
  }
});

// Handle app updates
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    window.location.reload();
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
