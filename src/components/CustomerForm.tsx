import React, { useState, useEffect } from 'react';
import { Save, X, User } from 'lucide-react';
import { Customer } from '../types';
import { saveCustomer } from '../utils/storage';

interface CustomerFormProps {
  editCustomer?: Customer | null;
  onSave: () => void;
  onCancel: () => void;
}

const CustomerForm: React.FC<CustomerFormProps> = ({ editCustomer, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    partyName: '',
    address: '',
    phone: '',
    email: '',
  });

  useEffect(() => {
    if (editCustomer) {
      setFormData({
        partyName: editCustomer.partyName,
        address: editCustomer.address,
        phone: editCustomer.phone,
        email: editCustomer.email,
      });
    }
  }, [editCustomer]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const customer: Customer = {
      id: editCustomer?.id || Date.now().toString(),
      ...formData,
      createdAt: editCustomer?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    saveCustomer(customer);
    onSave();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center">
          <User className="h-6 w-6 mr-2 text-blue-600" />
          {editCustomer ? 'ગ્રાહક એડિટ કરો (Edit Customer)' : 'નવો ગ્રાહક (New Customer)'}
        </h2>
        <button
          onClick={onCancel}
          className="p-2 text-gray-500 hover:text-red-500 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              પાર્ટી નામ (Party Name) *
            </label>
            <input
              type="text"
              name="partyName"
              value={formData.partyName}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ફોન નંબર (Phone Number)
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ઈમેઈલ (Email)
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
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

        <div className="flex space-x-4">
          <button
            type="submit"
            className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Save className="h-5 w-5" />
            <span>{editCustomer ? 'અપડેટ કરો' : 'સેવ કરો'} (Save)</span>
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

export default CustomerForm;