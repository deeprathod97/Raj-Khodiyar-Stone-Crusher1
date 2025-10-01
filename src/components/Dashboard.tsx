import React, { useState, useEffect } from 'react';
import { Plus, FileText, Download, CreditCard as Edit3, IndianRupee, Eye, Trash2, Users, BarChart3, Smartphone, Share2, Home, Copy, QrCode } from 'lucide-react';
import { Bill } from '../types';
import { getAllBills, deleteBill } from '../utils/storage';
import { downloadPDF } from '../utils/pdf';
import { downloadExcel } from '../utils/excel';
import BillPreview from './BillPreview';
import PaymentModal from './PaymentModal';
import PWAFeatures from './PWAFeatures';
import { usePWA } from '../hooks/usePWA';

interface DashboardProps {
  onNewBill: () => void;
  onEditBill: (bill: Bill) => void;
  onCustomerManagement: () => void;
  onCustomerReport: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNewBill, onEditBill, onCustomerManagement, onCustomerReport }) => {
  const [bills, setBills] = useState<Bill[]>([]);
  const [selectedBill, setSelectedBill] = useState<Bill | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'partial' | 'paid'>('all');
  const [showPWAFeatures, setShowPWAFeatures] = useState(false);
  const { shareApp, isInstalled, installApp, isInstallable, showNotification } = usePWA();

  useEffect(() => {
    loadBills();
  }, []);

  const loadBills = () => {
    const allBills = getAllBills();
    setBills(allBills.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
  };

  const handleDeleteBill = (bill: Bill) => {
    if (window.confirm(`શું તમે ખરેખર બિલ નંબર ${bill.billNumber} ને ડિલીટ કરવા માંગો છો?`)) {
      deleteBill(bill.id);
      loadBills();
    }
  };

  const handleShare = async () => {
    try {
      await shareApp({
        title: 'રાજ ખોડિયાર સ્ટોન ક્રશર',
        text: 'Stone Crusher Management App - બિલિંગ અને ગ્રાહક વ્યવસ્થાપન',
        url: window.location.origin
      });
    } catch (error) {
      console.error('Share failed:', error);
    }
  };

  const handleInstallApp = async () => {
    try {
      await installApp();
    } catch (error) {
      console.error('Install failed:', error);
    }
  };

  const copyAppLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin);
      showNotification('લિંક કોપી થઈ ગઈ!', {
        body: 'એપ લિંક ક્લિપબોર્ડમાં કોપી થઈ ગઈ છે'
      });
    } catch (error) {
      console.error('Failed to copy link:', error);
      alert('લિંક કોપી થઈ ગઈ!');
    }
  };

  const generateQRCode = () => {
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(window.location.origin)}`;
    window.open(qrUrl, '_blank');
  };

  const filteredBills = bills.filter(bill => {
    const matchesSearch = bill.partyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bill.billNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bill.vahanNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || bill.paymentStatus === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const totalAmount = filteredBills.reduce((sum, bill) => sum + bill.totalAmount, 0);
  const paidAmount = filteredBills.reduce((sum, bill) => sum + bill.paidAmount, 0);
  const pendingAmount = totalAmount - paidAmount;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'partial': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-red-100 text-red-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'paid': return 'ચૂકવેલ';
      case 'partial': return 'અધૂરું';
      default: return 'બાકી';
    }
  };

  if (showPWAFeatures) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-800">PWA ફીચર્સ</h1>
          <button
            onClick={() => setShowPWAFeatures(false)}
            className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            ← પાછા જાઓ
          </button>
        </div>
        <PWAFeatures />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">કુલ બિલ (Total Bills)</p>
              <p className="text-2xl font-bold text-gray-900">{filteredBills.length}</p>
            </div>
            <FileText className="h-8 w-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">કુલ રકમ (Total Amount)</p>
              <p className="text-2xl font-bold text-gray-900">₹{totalAmount.toFixed(2)}</p>
            </div>
            <IndianRupee className="h-8 w-8 text-green-600" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">ચૂકવેલ રકમ (Paid Amount)</p>
              <p className="text-2xl font-bold text-green-600">₹{paidAmount.toFixed(2)}</p>
            </div>
            <IndianRupee className="h-8 w-8 text-green-600" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">બાકી રકમ (Pending Amount)</p>
              <p className="text-2xl font-bold text-red-600">₹{pendingAmount.toFixed(2)}</p>
            </div>
            <IndianRupee className="h-8 w-8 text-red-600" />
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
            <input
              type="text"
              placeholder="પાર્ટી નામ, બિલ નંબર, વાહન નંબર શોધો..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">બધા સ્ટેટસ</option>
              <option value="pending">બાકી</option>
              <option value="partial">અધૂરું</option>
              <option value="paid">ચૂકવેલ</option>
            </select>
            <button
              onClick={() => downloadExcel(filteredBills)}
              className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              <Download className="h-4 w-4" />
              <span>Excel ડાઉનલોડ</span>
            </button>
          </div>
          <div className="flex space-x-3">
            {!isInstalled && isInstallable && (
              <button
                onClick={handleInstallApp}
                className="flex items-center space-x-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-2 rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all duration-200 shadow-lg animate-pulse border-2 border-green-300"
              >
                <Home className="h-4 w-4" />
                <span>1️⃣ PWA Install</span>
              </button>
            )}
            {isInstalled && (
              <div className="flex items-center space-x-2 bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 px-4 py-2 rounded-lg border-2 border-green-300">
                <CheckCircle className="h-4 w-4" />
                <span>✅ App Installed</span>
              </div>
            )}
            <button
              onClick={copyAppLink}
              className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Copy className="h-4 w-4" />
              <span>2️⃣ Share Link</span>
            </button>
            <button
              onClick={generateQRCode}
              className="flex items-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
            >
              <QrCode className="h-4 w-4" />
              <span>QR</span>
            </button>
            <button
              onClick={() => setShowPWAFeatures(true)}
              className="flex items-center space-x-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              <Smartphone className="h-4 w-4" />
              <span>PWA</span>
            </button>
            <button
              onClick={handleShare}
              className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              <Share2 className="h-4 w-4" />
              <span>શેર</span>
            </button>
            <button
              onClick={onCustomerManagement}
              className="flex items-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
            >
              <Users className="h-4 w-4" />
              <span>ગ્રાહકો</span>
            </button>
            <button
              onClick={onCustomerReport}
              className="flex items-center space-x-2 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors"
            >
              <BarChart3 className="h-4 w-4" />
              <span>રિપોર્ટ</span>
            </button>
            <button
              onClick={onNewBill}
              className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="h-5 w-5" />
              <span>નવો કપશી (New Bill)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bills Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  બિલ નંબર
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  પાર્ટી નામ
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  મોબાઇલ નંબર
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  તારીખ
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  વાહન નંબર
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  કુલ રકમ
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  સ્ટેટસ
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ક્રિયા
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredBills.map((bill) => (
                <tr key={bill.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {bill.billNumber}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {bill.partyName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {bill.partyMobile}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(bill.date).toLocaleDateString('en-GB')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {bill.vahanNumber}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ₹{bill.totalAmount.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(bill.paymentStatus)}`}>
                      {getStatusText(bill.paymentStatus)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => {
                          setSelectedBill(bill);
                          setShowPreview(true);
                        }}
                        className="text-blue-600 hover:text-blue-900 transition-colors"
                        title="જુઓ"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => onEditBill(bill)}
                        className="text-green-600 hover:text-green-900 transition-colors"
                        title="એડિટ"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => {
                          setSelectedBill(bill);
                          setShowPayment(true);
                        }}
                        className="text-orange-600 hover:text-orange-900 transition-colors"
                        title="પેમેન્ટ"
                      >
                        <IndianRupee className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => downloadPDF(bill)}
                        className="text-purple-600 hover:text-purple-900 transition-colors"
                        title="ડાઉનલોડ"
                      >
                        <Download className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteBill(bill)}
                        className="text-red-600 hover:text-red-900 transition-colors"
                        title="ડિલીટ"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modals */}
      {showPreview && selectedBill && (
        <BillPreview
          bill={selectedBill}
          onClose={() => {
            setShowPreview(false);
            setSelectedBill(null);
          }}
        />
      )}

      {showPayment && selectedBill && (
        <PaymentModal
          bill={selectedBill}
          onClose={() => {
            setShowPayment(false);
            setSelectedBill(null);
            loadBills();
          }}
        />
      )}
    </div>
  );
};

export default Dashboard;