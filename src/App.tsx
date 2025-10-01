import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import BillForm from './components/BillForm';
import CustomerManagement from './components/CustomerManagement';
import CustomerReport from './components/CustomerReport';
import { getAllBills } from './utils/storage';
import { Bill } from './types';
import PWAInstallPrompt from './components/PWAInstallPrompt';
import PWAUpdatePrompt from './components/PWAUpdatePrompt';
import OfflineIndicator from './components/OfflineIndicator';
import { usePWA } from './hooks/usePWA';

type CurrentView = 'dashboard' | 'new-bill' | 'edit-bill' | 'customers' | 'customer-report';

function App() {
  const [currentView, setCurrentView] = useState<CurrentView>('dashboard');
  const [editingBill, setEditingBill] = useState<Bill | null>(null);
  const [bills] = useState<Bill[]>(() => getAllBills());
  const { showNotification } = usePWA();

  const handleNewBill = () => {
    setEditingBill(null);
    setCurrentView('new-bill');
  };

  const handleEditBill = (bill: Bill) => {
    setEditingBill(bill);
    setCurrentView('edit-bill');
  };

  const handleBillSaved = () => {
    setCurrentView('dashboard');
    setEditingBill(null);
  };

  const handleCancelEdit = () => {
    setCurrentView('dashboard');
    setEditingBill(null);
  };

  const handleCustomerManagement = () => {
    setCurrentView('customers');
  };

  const handleCustomerReport = () => {
    setCurrentView('customer-report');
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
  };

  // Handle URL parameters for shortcuts
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const action = urlParams.get('action');
    
    switch (action) {
      case 'new-bill':
        handleNewBill();
        break;
      case 'customers':
        handleCustomerManagement();
        break;
      case 'reports':
        handleCustomerReport();
        break;
      case 'download':
        showNotification('એપ ડાઉનલોડ કરો!', {
          body: 'આ એપને તમારા ડિવાઇસ પર ઇન્સ્ટોલ કરો',
          vibrate: [200, 100, 200]
        });
        break;
      case 'cross-platform':
        showNotification('2️⃣ Cross-Platform PWA!', {
          body: 'Same app works on Mobile, Desktop & Tablet',
          vibrate: [200, 100, 200]
        });
        break;
      case 'share':
        if (navigator.share) {
          navigator.share({
            title: 'રાજ ખોડિયાર સ્ટોન ક્રશર',
            text: 'Stone Crusher Management App',
            url: window.location.origin
          });
        }
        break;
    }
  }, []);
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {currentView === 'dashboard' && (
          <Dashboard 
            onNewBill={handleNewBill}
            onEditBill={handleEditBill}
            onCustomerManagement={handleCustomerManagement}
            onCustomerReport={handleCustomerReport}
          />
        )}
        
        {currentView === 'customers' && (
          <CustomerManagement onBack={handleBackToDashboard} />
        )}
        
        {currentView === 'customer-report' && (
          <CustomerReport bills={bills} onBack={handleBackToDashboard} />
        )}
        
        {(currentView === 'new-bill' || currentView === 'edit-bill') && (
          <BillForm
            editBill={editingBill}
            onSave={handleBillSaved}
            onCancel={handleCancelEdit}
          />
        )}
      </main>
      
      {/* PWA Components */}
      <PWAInstallPrompt />
      <PWAUpdatePrompt />
      <OfflineIndicator />
    </div>
  );
}

export default App;