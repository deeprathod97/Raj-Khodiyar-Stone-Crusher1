import React, { useState, useMemo } from 'react';
import { BarChart3, Users, FileText, DollarSign, Weight, Phone, Mail, MapPin, Calendar, TrendingUp, Download, Printer, ArrowLeft, Search, Filter, RotateCcw } from 'lucide-react';
import { Bill } from '../types';
import { downloadExcel } from '../utils/excel';

interface CustomerReportProps {
  bills: Bill[];
  onBack: () => void;
}

interface CustomerData {
  name: string;
  phone?: string;
  email?: string;
  address?: string;
  bills: Bill[];
  totalAmount: number;
  paidAmount: number;
  pendingAmount: number;
  totalWeight: number;
  lastBillDate: string;
  averageRate: number;
}

const CustomerReport: React.FC<CustomerReportProps> = ({ bills, onBack }) => {
  const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [paymentFilter, setPaymentFilter] = useState<'all' | 'paid' | 'pending' | 'partial'>('all');
  const [sortBy, setSortBy] = useState<'name' | 'amount' | 'pending' | 'bills' | 'weight'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Group bills by customer
  const customerData = useMemo(() => {
    const grouped = bills.reduce((acc, bill) => {
      const key = bill.partyName;
      if (!acc[key]) {
        acc[key] = {
          name: bill.partyName,
          phone: bill.partyMobile,
          email: '', // Not available in Bill interface
          address: bill.address,
          bills: [],
          totalAmount: 0,
          paidAmount: 0,
          pendingAmount: 0,
          totalWeight: 0,
          lastBillDate: '',
          averageRate: 0
        };
      }
      
      acc[key].bills.push(bill);
      acc[key].totalAmount += bill.totalAmount;
      acc[key].paidAmount += bill.paidAmount || 0;
      acc[key].pendingAmount += (bill.totalAmount - (bill.paidAmount || 0));
      acc[key].totalWeight += bill.netVajan / 1000; // Convert kg to tons
      
      // Update last bill date
      if (!acc[key].lastBillDate || new Date(bill.date) > new Date(acc[key].lastBillDate)) {
        acc[key].lastBillDate = bill.date;
      }
      
      return acc;
    }, {} as Record<string, CustomerData>);

    // Calculate average rate for each customer
    Object.values(grouped).forEach(customer => {
      if (customer.totalWeight > 0) {
        customer.averageRate = customer.totalAmount / customer.totalWeight;
      }
    });

    return Object.values(grouped);
  }, [bills]);

  // Apply filters
  const filteredCustomers = useMemo(() => {
    let filtered = customerData.filter(customer => {
      // Search filter
      const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           (customer.phone && customer.phone.includes(searchTerm));
      
      // Date range filter
      let matchesDate = true;
      if (dateRange.start || dateRange.end) {
        const customerBills = customer.bills.filter(bill => {
          const billDate = new Date(bill.date);
          const startDate = dateRange.start ? new Date(dateRange.start) : new Date('1900-01-01');
          const endDate = dateRange.end ? new Date(dateRange.end) : new Date('2100-12-31');
          return billDate >= startDate && billDate <= endDate;
        });
        matchesDate = customerBills.length > 0;
      }
      
      // Payment status filter
      let matchesPayment = true;
      if (paymentFilter !== 'all') {
        const paymentPercentage = customer.totalAmount > 0 ? (customer.paidAmount / customer.totalAmount) * 100 : 0;
        switch (paymentFilter) {
          case 'paid':
            matchesPayment = paymentPercentage >= 100;
            break;
          case 'pending':
            matchesPayment = paymentPercentage === 0;
            break;
          case 'partial':
            matchesPayment = paymentPercentage > 0 && paymentPercentage < 100;
            break;
        }
      }
      
      return matchesSearch && matchesDate && matchesPayment;
    });

    // Apply sorting
    filtered.sort((a, b) => {
      let aValue, bValue;
      switch (sortBy) {
        case 'name':
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case 'amount':
          aValue = a.totalAmount;
          bValue = b.totalAmount;
          break;
        case 'pending':
          aValue = a.pendingAmount;
          bValue = b.pendingAmount;
          break;
        case 'bills':
          aValue = a.bills.length;
          bValue = b.bills.length;
          break;
        case 'weight':
          aValue = a.totalWeight;
          bValue = b.totalWeight;
          break;
        default:
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
      }

      if (typeof aValue === 'string') {
        return sortOrder === 'asc' ? aValue.localeCompare(bValue as string) : (bValue as string).localeCompare(aValue);
      } else {
        return sortOrder === 'asc' ? (aValue as number) - (bValue as number) : (bValue as number) - (aValue as number);
      }
    });

    return filtered;
  }, [customerData, searchTerm, dateRange, paymentFilter, sortBy, sortOrder]);

  // Calculate overall statistics
  const overallStats = useMemo(() => {
    const stats = filteredCustomers.reduce((acc, customer) => {
      acc.totalCustomers += 1;
      acc.totalBills += customer.bills.length;
      acc.totalAmount += customer.totalAmount;
      acc.totalPaid += customer.paidAmount;
      acc.totalWeight += customer.totalWeight;
      return acc;
    }, {
      totalCustomers: 0,
      totalBills: 0,
      totalAmount: 0,
      totalPaid: 0,
      totalWeight: 0
    });

    return {
      ...stats,
      totalPending: stats.totalAmount - stats.totalPaid,
      paymentPercentage: stats.totalAmount > 0 ? (stats.totalPaid / stats.totalAmount) * 100 : 0
    };
  }, [filteredCustomers]);

  const resetFilters = () => {
    setSearchTerm('');
    setDateRange({ start: '', end: '' });
    setPaymentFilter('all');
    setSortBy('name');
    setSortOrder('asc');
  };

  const handleExportAll = () => {
    const allBills = filteredCustomers.flatMap(customer => customer.bills);
    downloadExcel(allBills, 'customer-reports');
  };

  const handleExportCustomer = (customer: CustomerData) => {
    downloadExcel(customer.bills, `customer-${customer.name}`);
  };

  const handlePrint = () => {
    window.print();
  };

  if (selectedCustomer) {
    const customer = customerData.find(c => c.name === selectedCustomer);
    if (!customer) return null;

    return (
      <div className="space-y-6 print:space-y-4">
        {/* Company Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6 rounded-lg print:bg-blue-600 print:text-black">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">રાજ ખોડિયાર સ્ટોન ક્રશર</h1>
              <p className="text-blue-100 print:text-gray-600">મેથાળી ની ધારે | મોબાઇલ: 9737468847</p>
              <p className="text-blue-100 print:text-gray-600">રિપોર્ટ તારીખ: {new Date().toLocaleDateString('gu-IN')}</p>
            </div>
            <button
              onClick={() => setSelectedCustomer(null)}
              className="px-4 py-2 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors print:hidden"
            >
              <ArrowLeft className="h-4 w-4 inline mr-2" />
              પાછા જાઓ
            </button>
          </div>
        </div>

        {/* Customer Info */}
        <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg border-l-4 border-green-500">
          <h2 className="text-xl font-bold text-gray-800 mb-4">ગ્રાહક વિગતો</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-green-600" />
              <span className="font-semibold">નામ:</span>
              <span>{customer.name}</span>
            </div>
            {customer.phone && (
              <div className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-green-600" />
                <span className="font-semibold">મોબાઇલ:</span>
                <span>{customer.phone}</span>
              </div>
            )}
            {customer.email && (
              <div className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-green-600" />
                <span className="font-semibold">ઇમેઇલ:</span>
                <span>{customer.email}</span>
              </div>
            )}
            <div className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-green-600" />
              <span className="font-semibold">છેલ્લું બિલ:</span>
              <span>{new Date(customer.lastBillDate).toLocaleDateString('gu-IN')}</span>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-lg shadow-md border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">કુલ બિલ</p>
                <p className="text-2xl font-bold text-blue-600">{customer.bills.length}</p>
              </div>
              <FileText className="h-8 w-8 text-blue-500" />
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">કુલ રકમ</p>
                <p className="text-2xl font-bold text-green-600">₹{customer.totalAmount.toLocaleString()}</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-500" />
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md border-l-4 border-yellow-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">બાકી રકમ</p>
                <p className="text-2xl font-bold text-yellow-600">₹{customer.pendingAmount.toLocaleString()}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-yellow-500" />
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md border-l-4 border-purple-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">કુલ વજન</p>
                <p className="text-2xl font-bold text-purple-600">{customer.totalWeight.toFixed(2)} ટન</p>
              </div>
              <Weight className="h-8 w-8 text-purple-500" />
            </div>
          </div>
        </div>

        {/* Payment Summary */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4">પેમેન્ટ સમરી</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span>ચૂકવેલ રકમ:</span>
              <span className="font-semibold text-green-600">₹{customer.paidAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>બાકી રકમ:</span>
              <span className="font-semibold text-red-600">₹{customer.pendingAmount.toLocaleString()}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${customer.totalAmount > 0 ? (customer.paidAmount / customer.totalAmount) * 100 : 0}%` }}
              ></div>
            </div>
            <div className="text-sm text-gray-600">
              {customer.totalAmount > 0 ? ((customer.paidAmount / customer.totalAmount) * 100).toFixed(1) : 0}% ચૂકવેલ
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-4 print:hidden">
          <button
            onClick={() => handleExportCustomer(customer)}
            className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Download className="h-4 w-4" />
            <span>Excel ડાઉનલોડ</span>
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Printer className="h-4 w-4" />
            <span>પ્રિન્ટ</span>
          </button>
        </div>

        {/* Bills Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b">
            <h3 className="text-lg font-semibold">બિલ વિગતો</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">બિલ નંબર</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">તારીખ</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">માલ</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ભરેલ વજન</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ખાલી વજન</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">નેટ વજન</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">વાહન નંબર</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ભાવ</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">કુલ રકમ</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">સ્થિતિ</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {customer.bills.map((bill) => {
                  const paymentPercentage = bill.totalAmount > 0 ? ((bill.paidAmount || 0) / bill.totalAmount) * 100 : 0;
                  return (
                    <tr key={bill.id} className="hover:bg-gray-50">
                      <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{bill.billNumber}</td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(bill.date).toLocaleDateString('gu-IN')}</td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">{bill.maal} MM</td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">{(bill.bharelVajan / 1000).toFixed(2)} ટન</td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">{(bill.khaliVajan / 1000).toFixed(2)} ટન</td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">{(bill.netVajan / 1000).toFixed(2)} ટન</td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">{bill.vahanNumber}</td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">₹{bill.bhavParTone.toLocaleString()}</td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">₹{bill.totalAmount.toLocaleString()}</td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          paymentPercentage >= 100 
                            ? 'bg-green-100 text-green-800' 
                            : paymentPercentage > 0 
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {paymentPercentage >= 100 ? 'ચૂકવેલ' : paymentPercentage > 0 ? 'આંશિક' : 'બાકી'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <BarChart3 className="h-8 w-8 text-blue-600" />
          <h1 className="text-3xl font-bold text-gray-800">ગ્રાહક રિપોર્ટ (Customer Report)</h1>
        </div>
        <button
          onClick={onBack}
          className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 inline mr-2" />
          પાછા જાઓ
        </button>
      </div>

      {/* Overall Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100">કુલ ગ્રાહકો</p>
              <p className="text-3xl font-bold">{overallStats.totalCustomers}</p>
            </div>
            <Users className="h-10 w-10 text-blue-200" />
          </div>
        </div>
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100">કુલ બિલ</p>
              <p className="text-3xl font-bold">{overallStats.totalBills}</p>
            </div>
            <FileText className="h-10 w-10 text-green-200" />
          </div>
        </div>
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100">કુલ રકમ</p>
              <p className="text-3xl font-bold">₹{overallStats.totalAmount.toLocaleString()}</p>
            </div>
            <DollarSign className="h-10 w-10 text-purple-200" />
          </div>
        </div>
        <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-100">બાકી રકમ</p>
              <p className="text-3xl font-bold">₹{overallStats.totalPending.toLocaleString()}</p>
            </div>
            <TrendingUp className="h-10 w-10 text-yellow-200" />
          </div>
        </div>
        <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-indigo-100">કુલ વજન</p>
              <p className="text-3xl font-bold">{overallStats.totalWeight.toFixed(1)} ટન</p>
            </div>
            <Weight className="h-10 w-10 text-indigo-200" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="ગ્રાહક શોધો..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <input
            type="date"
            value={dateRange.start}
            onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <input
            type="date"
            value={dateRange.end}
            onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <select
            value={paymentFilter}
            onChange={(e) => setPaymentFilter(e.target.value as any)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">બધા</option>
            <option value="paid">ચૂકવેલ</option>
            <option value="pending">બાકી</option>
            <option value="partial">આંશિક</option>
          </select>
          <select
            value={`${sortBy}-${sortOrder}`}
            onChange={(e) => {
              const [field, order] = e.target.value.split('-');
              setSortBy(field as any);
              setSortOrder(order as any);
            }}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="name-asc">નામ (A-Z)</option>
            <option value="name-desc">નામ (Z-A)</option>
            <option value="amount-desc">રકમ (વધુ)</option>
            <option value="amount-asc">રકમ (ઓછી)</option>
            <option value="pending-desc">બાકી (વધુ)</option>
            <option value="bills-desc">બિલ (વધુ)</option>
            <option value="weight-desc">વજન (વધુ)</option>
          </select>
          <button
            onClick={resetFilters}
            className="flex items-center justify-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            રીસેટ
          </button>
        </div>
      </div>

      {/* Export Buttons */}
      <div className="flex space-x-4">
        <button
          onClick={handleExportAll}
          className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          <Download className="h-4 w-4" />
          <span>બધા Excel ડાઉનલોડ</span>
        </button>
        <button
          onClick={handlePrint}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Printer className="h-4 w-4" />
          <span>પ્રિન્ટ</span>
        </button>
      </div>

      {/* Customer Selection Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCustomers.map((customer) => {
          const paymentPercentage = customer.totalAmount > 0 ? (customer.paidAmount / customer.totalAmount) * 100 : 0;
          
          return (
            <div
              key={customer.name}
              onClick={() => setSelectedCustomer(customer.name)}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer border-l-4 border-blue-500 hover:border-blue-600"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800 truncate">{customer.name}</h3>
                <Users className="h-6 w-6 text-blue-500" />
              </div>
              
              {customer.phone && (
                <div className="flex items-center space-x-2 mb-3 text-sm text-gray-600">
                  <Phone className="h-4 w-4" />
                  <span>{customer.phone}</span>
                </div>
              )}
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-blue-50 p-3 rounded-lg">
                  <p className="text-xs text-blue-600 font-medium">કુલ બિલ</p>
                  <p className="text-lg font-bold text-blue-800">{customer.bills.length}</p>
                </div>
                <div className="bg-green-50 p-3 rounded-lg">
                  <p className="text-xs text-green-600 font-medium">કુલ રકમ</p>
                  <p className="text-lg font-bold text-green-800">₹{customer.totalAmount.toLocaleString()}</p>
                </div>
                <div className="bg-yellow-50 p-3 rounded-lg">
                  <p className="text-xs text-yellow-600 font-medium">બાકી રકમ</p>
                  <p className="text-lg font-bold text-yellow-800">₹{customer.pendingAmount.toLocaleString()}</p>
                </div>
                <div className="bg-purple-50 p-3 rounded-lg">
                  <p className="text-xs text-purple-600 font-medium">કુલ વજન</p>
                  <p className="text-lg font-bold text-purple-800">{customer.totalWeight.toFixed(1)} ટન</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>પેમેન્ટ પ્રગતિ</span>
                  <span className="font-semibold">{paymentPercentage.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      paymentPercentage >= 100 ? 'bg-green-500' : 
                      paymentPercentage >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${paymentPercentage}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-xs text-gray-500">છેલ્લું બિલ: {new Date(customer.lastBillDate).toLocaleDateString('gu-IN')}</p>
              </div>
            </div>
          );
        })}
      </div>

      {filteredCustomers.length === 0 && (
        <div className="text-center py-12">
          <Users className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">કોઈ ગ્રાહક મળ્યા નથી</p>
          <p className="text-gray-400">ફિલ્ટર બદલીને ફરી પ્રયાસ કરો</p>
        </div>
      )}
    </div>
  );
};

export default CustomerReport;