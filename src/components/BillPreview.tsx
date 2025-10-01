import React from 'react';
import { X, Download, Printer as Print } from 'lucide-react';
import { Bill } from '../types';
import { downloadPDF } from '../utils/pdf';

interface BillPreviewProps {
  bill: Bill;
  onClose: () => void;
}

const BillPreview: React.FC<BillPreviewProps> = ({ bill, onClose }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-auto">
        <div className="flex items-center justify-between p-4 border-b sticky top-0 bg-white">
          <h3 className="text-lg font-semibold">બિલ પ્રીવ્યુ (Bill Preview)</h3>
          <div className="flex space-x-2">
            <button
              onClick={() => downloadPDF(bill)}
              className="flex items-center space-x-1 px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
            >
              <Download className="h-4 w-4" />
              <span>ડાઉનલોડ</span>
            </button>
            <button
              onClick={handlePrint}
              className="flex items-center space-x-1 px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
            >
              <Print className="h-4 w-4" />
              <span>પ્રિન્ટ</span>
            </button>
            <button
              onClick={onClose}
              className="p-1 text-gray-500 hover:text-red-500 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="p-8 print:p-4" id="bill-content">
          {/* Bill Header */}
          <div className="text-center border-b-2 border-gray-800 pb-4 mb-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">રાજ ખોડિયાર સ્ટોન ક્રશર</h1>
            <p className="text-xl text-gray-600 mb-1">Raj Khodiyar Stone Crusher</p>
            <p className="text-gray-600">મેથળી ની ધાર | Mobile: 9737468847</p>
          </div>

          {/* Bill Details */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="text-lg font-semibold mb-3 text-gray-800">બિલ વિગતો (Bill Details)</h3>
              <div className="space-y-2">
                <p><strong>બિલ નંબર:</strong> {bill.billNumber}</p>
                <p><strong>તારીખ:</strong> {new Date(bill.date).toLocaleDateString('en-GB')}</p>
                <p><strong>પાર્ટી નામ:</strong> {bill.partyName}</p>
                {bill.partyMobile && <p><strong>મોબાઇલ નંબર:</strong> {bill.partyMobile}</p>}
                <p><strong>વાહન નંબર:</strong> {bill.vahanNumber}</p>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3 text-gray-800">માલ વિગતો (Material Details)</h3>
              <div className="space-y-2">
                <p><strong>માલ (MM):</strong> {bill.maal}</p>
                <p><strong>ભાવ પર ટન:</strong> ₹{bill.bhavParTone}</p>
                <p><strong>માપા (Brass):</strong> {bill.mapa}</p>
                <p><strong>રોયલ્ટી નંબર:</strong> {bill.royaltyNumber}</p>
                <p><strong>રોયલ્ટી ટન:</strong> {bill.royaltyTone}</p>
              </div>
            </div>
          </div>

          {/* Weight Details */}
          <div className="bg-gray-50 p-4 rounded-lg mb-6">
            <h3 className="text-lg font-semibold mb-3 text-gray-800">વજન વિગતો (Weight Details)</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-sm text-gray-600">ભરેલ વજન</p>
                <p className="text-xl font-bold text-blue-600">{bill.bharelVajan} કિગ્રા</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600">ખાલી વજન</p>
                <p className="text-xl font-bold text-orange-600">{bill.khaliVajan} કિગ્રા</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600">નેટ વજન</p>
                <p className="text-xl font-bold text-green-600">{bill.netVajan} કિગ્રા</p>
              </div>
            </div>
          </div>

          {/* Address */}
          {bill.address && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2 text-gray-800">સરનામું (Address)</h3>
              <p className="text-gray-600">{bill.address}</p>
            </div>
          )}

          {/* Total Amount */}
          <div className="border-t-2 border-gray-800 pt-4">
            <div className="flex justify-between items-center">
              <span className="text-2xl font-bold text-gray-800">કુલ રકમ (Total Amount):</span>
              <span className="text-3xl font-bold text-green-600">₹{bill.totalAmount.toFixed(2)}</span>
            </div>
          </div>

          {/* Payment Status */}
          <div className="mt-4 p-3 bg-gray-100 rounded">
            <div className="flex justify-between items-center">
              <span className="font-semibold">ચૂકવેલ રકમ:</span>
              <span className="text-green-600 font-bold">₹{bill.paidAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-semibold">બાકી રકમ:</span>
              <span className="text-red-600 font-bold">₹{(bill.totalAmount - bill.paidAmount).toFixed(2)}</span>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center mt-8 pt-4 border-t border-gray-300">
            <p className="text-sm text-gray-500">આભાર | Thank You</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillPreview;