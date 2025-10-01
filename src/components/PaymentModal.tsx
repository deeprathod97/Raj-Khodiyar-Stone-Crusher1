import React, { useState } from 'react';
import { X, Save, CreditCard } from 'lucide-react';
import { Bill, Payment } from '../types';
import { saveBill, savePayment, getPaymentsByBill } from '../utils/storage';

interface PaymentModalProps {
  bill: Bill;
  onClose: () => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ bill, onClose }) => {
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState<Payment['method']>('cash');
  const [notes, setNotes] = useState('');
  const [payments, setPayments] = useState<Payment[]>(getPaymentsByBill(bill.id));

  const remainingAmount = bill.totalAmount - bill.paidAmount;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const paymentAmount = parseFloat(amount);
    if (paymentAmount <= 0 || paymentAmount > remainingAmount) {
      alert('અમાન્ય રકમ! કૃપા કરીને યોગ્ય રકમ દાખલ કરો.');
      return;
    }

    const payment: Payment = {
      id: Date.now().toString(),
      billId: bill.id,
      amount: paymentAmount,
      date: new Date().toISOString().split('T')[0],
      method,
      notes,
    };

    savePayment(payment);

    // Update bill payment status
    const newPaidAmount = bill.paidAmount + paymentAmount;
    const updatedBill: Bill = {
      ...bill,
      paidAmount: newPaidAmount,
      paymentStatus: newPaidAmount >= bill.totalAmount ? 'paid' : 'partial',
      updatedAt: new Date().toISOString(),
    };

    saveBill(updatedBill);
    
    // Refresh payments list
    setPayments(getPaymentsByBill(bill.id));
    setAmount('');
    setNotes('');
    
    if (newPaidAmount >= bill.totalAmount) {
      alert('પેમેન્ટ સફળતાપૂર્વક પૂર્ણ થઈ ગઈ!');
      onClose();
    }
  };

  const getMethodText = (method: string) => {
    switch (method) {
      case 'cash': return 'રોકડ';
      case 'cheque': return 'ચેક';
      case 'online': return 'ઓનલાઇન';
      default: return method;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h3 className="text-xl font-semibold">પેમેન્ટ મેનેજમેન્ટ (Payment Management)</h3>
          <button
            onClick={onClose}
            className="p-1 text-gray-500 hover:text-red-500 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          {/* Bill Summary */}
          <div className="bg-gray-50 p-4 rounded-lg mb-6">
            <h4 className="font-semibold mb-2">બિલ વિગતો (Bill Details)</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <p><strong>બિલ નંબર:</strong> {bill.billNumber}</p>
              <p><strong>પાર્ટી નામ:</strong> {bill.partyName}</p>
              <p><strong>કુલ રકમ:</strong> ₹{bill.totalAmount.toFixed(2)}</p>
              <p><strong>ચૂકવેલ રકમ:</strong> ₹{bill.paidAmount.toFixed(2)}</p>
              <p><strong>બાકી રકમ:</strong> ₹{remainingAmount.toFixed(2)}</p>
              <p>
                <strong>સ્ટેટસ:</strong>{' '}
                <span className={`px-2 py-1 text-xs rounded ${
                  bill.paymentStatus === 'paid' ? 'bg-green-100 text-green-800' :
                  bill.paymentStatus === 'partial' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {bill.paymentStatus === 'paid' ? 'ચૂકવેલ' :
                   bill.paymentStatus === 'partial' ? 'અધૂરું' : 'બાકી'}
                </span>
              </p>
            </div>
          </div>

          {/* Add Payment Form */}
          {remainingAmount > 0 && (
            <form onSubmit={handleSubmit} className="mb-6">
              <h4 className="font-semibold mb-4 flex items-center">
                <CreditCard className="h-5 w-5 mr-2" />
                નવી પેમેન્ટ ઉમેરો (Add New Payment)
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    રકમ (Amount) *
                  </label>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    max={remainingAmount}
                    step="0.01"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder={`મહત્તમ: ₹${remainingAmount.toFixed(2)}`}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    પેમેન્ટ રીત (Payment Method) *
                  </label>
                  <select
                    value={method}
                    onChange={(e) => setMethod(e.target.value as Payment['method'])}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="cash">રોકડ (Cash)</option>
                    <option value="cheque">ચેક (Cheque)</option>
                    <option value="online">ઓનલાઇન (Online)</option>
                  </select>
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  નોંધ (Notes)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="કોઈ વિશેષ નોંધ..."
                />
              </div>
              <button
                type="submit"
                className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Save className="h-4 w-4" />
                <span>પેમેન્ટ સેવ કરો</span>
              </button>
            </form>
          )}

          {/* Payment History */}
          <div>
            <h4 className="font-semibold mb-4">પેમેન્ટ હિસ્ટ્રી (Payment History)</h4>
            {payments.length === 0 ? (
              <p className="text-gray-500 text-center py-4">કોઈ પેમેન્ટ નથી</p>
            ) : (
              <div className="space-y-2">
                {payments.map((payment) => (
                  <div key={payment.id} className="bg-gray-50 p-3 rounded border">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-medium">₹{payment.amount.toFixed(2)}</p>
                        <p className="text-sm text-gray-600">
                          {new Date(payment.date).toLocaleDateString('en-GB')} - {getMethodText(payment.method)}
                        </p>
                        {payment.notes && (
                          <p className="text-sm text-gray-500 mt-1">{payment.notes}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;