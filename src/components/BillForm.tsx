import React, { useState, useEffect } from 'react';
import { Save, Calculator, X } from 'lucide-react';
import { Bill } from '../types';
import { generateBillNumber, saveBill, getAllCustomers } from '../utils/storage';

interface BillFormProps {
  editBill?: Bill | null;
  onSave: () => void;
  onCancel: () => void;
}

const BillForm: React.FC<BillFormProps> = ({ editBill, onSave, onCancel }) => {
  const [customers] = useState(getAllCustomers());
  const [formData, setFormData] = useState({
    partyName: '',
    partyMobile: '',
    date: new Date().toISOString().split('T')[0],
    maal: '',
    bhavParTone: 0,
    address: '',
    mapa: 0,
    royaltyNumber: '',
    royaltyTone: 0,
    vahanNumber: '',
    bharelVajan: 0,
    khaliVajan: 0,
  });

  const [calculatedValues, setCalculatedValues] = useState({
    netVajan: 0,
    netVajanTons: 0,
    bharelVajanTons: 0,
    khaliVajanTons: 0,
    totalAmount: 0,
  });

  useEffect(() => {
    if (editBill) {
      setFormData({
        partyName: editBill.partyName,
        partyMobile: editBill.partyMobile,
        date: editBill.date,
        maal: editBill.maal,
        bhavParTone: editBill.bhavParTone,
        address: editBill.address,
        mapa: editBill.mapa,
        royaltyNumber: editBill.royaltyNumber,
        royaltyTone: editBill.royaltyTone,
        vahanNumber: editBill.vahanNumber,
        bharelVajan: editBill.bharelVajan,
        khaliVajan: editBill.khaliVajan,
      });
    }
  }, [editBill]);

  useEffect(() => {
    const netVajan = Math.max(0, formData.bharelVajan - formData.khaliVajan);
    const netVajanTons = netVajan / 1000; // Convert kg to tons
    const bharelVajanTons = formData.bharelVajan / 1000;
    const khaliVajanTons = formData.khaliVajan / 1000;
    const totalAmount = netVajanTons * formData.bhavParTone;
    setCalculatedValues({ 
      netVajan, 
      netVajanTons,
      bharelVajanTons,
      khaliVajanTons,
      totalAmount 
    });
  }, [formData.bharelVajan, formData.khaliVajan, formData.bhavParTone]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const bill: Bill = {
      id: editBill?.id || Date.now().toString(),
      billNumber: editBill?.billNumber || generateBillNumber(),
      ...formData,
      netVajan: calculatedValues.netVajan,
      totalAmount: calculatedValues.totalAmount,
      paymentStatus: editBill?.paymentStatus || 'pending',
      paidAmount: editBill?.paidAmount || 0,
      createdAt: editBill?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    saveBill(bill);
    onSave();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name.includes('vajan') || name.includes('Tone') || name === 'bhavParTone' || name === 'mapa' 
        ? parseFloat(value) || 0 
        : value
    }));
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          {editBill ? 'બિલ એડિટ કરો (Edit Bill)' : 'નવો કપશી (New Kapshi)'}
        </h2>
        <button
          onClick={onCancel}
          className="p-2 text-gray-500 hover:text-red-500 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              પાર્ટી નામ (Party Name) *
            </label>
            <input
              name="partyName"
              list="customers"
              value={formData.partyName}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <datalist id="customers">
              {customers.map(customer => (
                <option key={customer.id} value={customer.partyName} />
              ))}
            </datalist>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              પાર્ટી મોબાઇલ નંબર (Party Mobile Number)
            </label>
            <input
              type="tel"
              name="partyMobile"
              value={formData.partyMobile}
              onChange={handleInputChange}
              placeholder="9876543210"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              તારીખ (Date) *
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              માલ (MM) *
            </label>
            <input
              type="text"
              name="maal"
              value={formData.maal}
              onChange={handleInputChange}
              placeholder="e.g., 10MM, 20MM"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ભાવ પર ટન (Rate per Ton) *
            </label>
            <input
              type="number"
              name="bhavParTone"
              value={formData.bhavParTone}
              onChange={handleInputChange}
              step="0.01"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              માપા (Brass)
            </label>
            <input
              type="number"
              name="mapa"
              value={formData.mapa}
              onChange={handleInputChange}
              step="0.01"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              રોયલ્ટી નંબર (Royalty Number)
            </label>
            <input
              type="text"
              name="royaltyNumber"
              value={formData.royaltyNumber}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              રોયલ્ટી ટન (Royalty Ton)
            </label>
            <input
              type="number"
              name="royaltyTone"
              value={formData.royaltyTone}
              onChange={handleInputChange}
              step="0.01"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              વાહન નંબર (Vehicle Number) *
            </label>
            <input
              type="text"
              name="vahanNumber"
              value={formData.vahanNumber}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ભરેલ વજન (Loaded Weight) *
            </label>
            <input
              type="number"
              name="bharelVajan"
              value={formData.bharelVajan}
              onChange={handleInputChange}
              step="0.01"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ખાલી વજન (Empty Weight) *
            </label>
            <input
              type="number"
              name="khaliVajan"
              value={formData.khaliVajan}
              onChange={handleInputChange}
              step="0.01"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            સરનામું (Address)
          </label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleInputChange}
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-3">
            <Calculator className="h-5 w-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-800">ગણતરી (Calculations)</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-white p-3 rounded border">
              <p className="text-sm text-gray-600">ભરેલ વજન ટન (Loaded Weight Tons)</p>
              <p className="text-xl font-bold text-blue-600">{calculatedValues.bharelVajanTons.toFixed(3)} ટન</p>
            </div>
            <div className="bg-white p-3 rounded border">
              <p className="text-sm text-gray-600">ખાલી વજન ટન (Empty Weight Tons)</p>
              <p className="text-xl font-bold text-orange-600">{calculatedValues.khaliVajanTons.toFixed(3)} ટન</p>
            </div>
            <div className="bg-white p-3 rounded border">
              <p className="text-sm text-gray-600">નેટ વજન (Net Weight)</p>
              <p className="text-xl font-bold text-blue-600">{calculatedValues.netVajan.toFixed(2)} કિગ્રા</p>
            </div>
            <div className="bg-white p-3 rounded border">
              <p className="text-sm text-gray-600">નેટ વજન ટન (Net Weight Tons)</p>
              <p className="text-xl font-bold text-green-600">{calculatedValues.netVajanTons.toFixed(3)} ટન</p>
            </div>
            <div className="bg-white p-3 rounded border">
              <p className="text-sm text-gray-600">કુલ રકમ (Total Amount)</p>
              <p className="text-xl font-bold text-green-600">₹{calculatedValues.totalAmount.toFixed(2)}</p>
              <p className="text-xs text-gray-500 mt-1">{calculatedValues.netVajanTons.toFixed(3)} ટન × ₹{formData.bhavParTone}</p>
            </div>
          </div>
        </div>

        <div className="flex space-x-4">
          <button
            type="submit"
            className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Save className="h-5 w-5" />
            <span>{editBill ? 'અપડેટ કરો' : 'સેવ કરો'} (Save)</span>
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            રદ કરો (Cancel)
          </button>
        </div>
      </form>
    </div>
  );
};

export default BillForm;