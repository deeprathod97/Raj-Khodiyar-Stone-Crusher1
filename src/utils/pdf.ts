import { Bill } from '../types';

export const downloadPDF = (bill: Bill): void => {
  // Create a new window for printing
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('પૉપ-અપ બ્લોક થયેલ છે. કૃપા કરીને પૉપ-અપ્સને મંજૂરી આપો.');
    return;
  }

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Bill ${bill.billNumber}</title>
      <style>
        @media print {
          @page { 
            margin: 0.5in; 
            size: A4 portrait; 
            -webkit-print-color-adjust: exact;
            color-adjust: exact;
          }
          body { font-family: 'Noto Sans Gujarati', Arial, sans-serif; }
        }
        body {
          font-family: 'Noto Sans Gujarati', Arial, sans-serif;
          line-height: 1.6;
          color: #333;
          max-width: 210mm;
          width: 100%;
          margin: 0 auto;
          padding: 15mm;
          box-sizing: border-box;
          min-height: 297mm;
        }
        .header {
          text-align: center;
          border-bottom: 3px solid #333;
          padding-bottom: 15px;
          margin-bottom: 20px;
        }
        .header h1 {
          font-size: 2.2rem;
          margin: 0 0 10px 0;
          color: #1f2937;
        }
        .header p {
          margin: 5px 0;
          color: #6b7280;
        }
        .bill-info {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 20px;
        }
        .section h3 {
          color: #1f2937;
          border-bottom: 2px solid #e5e7eb;
          padding-bottom: 8px;
          margin-bottom: 12px;
        }
        .weight-details {
          background: #f9fafb;
          padding: 15px;
          border-radius: 8px;
          margin-bottom: 20px;
        }
        .weight-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 15px;
          text-align: center;
        }
        .weight-item p:first-child {
          color: #6b7280;
          font-size: 0.9rem;
          margin-bottom: 5px;
        }
        .weight-item p:last-child {
          font-size: 1.3rem;
          font-weight: bold;
        }
        .total-section {
          border-top: 3px solid #333;
          padding-top: 15px;
          margin-top: 20px;
        }
        .total-amount {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
        }
        .total-amount span:first-child {
          font-size: 1.3rem;
          font-weight: bold;
        }
        .total-amount span:last-child {
          font-size: 1.8rem;
          font-weight: bold;
          color: #059669;
        }
        .payment-status {
          background: #f3f4f6;
          padding: 12px;
          border-radius: 6px;
        }
        .payment-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 8px;
        }
        .footer {
          text-align: center;
          margin-top: 25px;
          padding-top: 15px;
          border-top: 1px solid #e5e7eb;
          color: #6b7280;
        }
        .info-row {
          margin-bottom: 6px;
        }
        .info-row strong {
          display: inline-block;
          width: 110px;
        }
        @media print {
          body {
            padding: 10mm;
            font-size: 12px;
          }
          .header h1 {
            font-size: 1.8rem;
          }
          .total-amount span:first-child {
            font-size: 1.1rem;
          }
          .total-amount span:last-child {
            font-size: 1.5rem;
          }
          .weight-item p:last-child {
            font-size: 1.1rem;
          }
        }
      </style>
      <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Gujarati:wght@400;700&display=swap" rel="stylesheet">
    </head>
    <body>
      <div class="header">
        <h1>રાજ ખોડિયાર સ્ટોન ક્રશર</h1>
        <p style="font-size: 1.2rem; font-weight: 600;">Raj Khodiyar Stone Crusher</p>
        <p>મેથળી ની ધાર | Mobile: 9737468847</p>
      </div>

      <div class="bill-info">
        <div class="section">
          <h3>બિલ વિગતો (Bill Details)</h3>
          <div class="info-row"><strong>બિલ નંબર:</strong> ${bill.billNumber}</div>
          <div class="info-row"><strong>તારીખ:</strong> ${new Date(bill.date).toLocaleDateString('en-GB')}</div>
          <div class="info-row"><strong>પાર્ટી નામ:</strong> ${bill.partyName}</div>
          ${bill.partyMobile ? `<div class="info-row"><strong>મોબાઇલ નંબર:</strong> ${bill.partyMobile}</div>` : ''}
          <div class="info-row"><strong>વાહન નંબર:</strong> ${bill.vahanNumber}</div>
        </div>
        
        <div class="section">
          <h3>માલ વિગતો (Material Details)</h3>
          <div class="info-row"><strong>માલ (MM):</strong> ${bill.maal}</div>
          <div class="info-row"><strong>ભાવ પર ટન:</strong> ₹${bill.bhavParTone}</div>
          <div class="info-row"><strong>માપા (Brass):</strong> ${bill.mapa}</div>
          <div class="info-row"><strong>રોયલ્ટી નંબર:</strong> ${bill.royaltyNumber}</div>
          <div class="info-row"><strong>રોયલ્ટી ટન:</strong> ${bill.royaltyTone}</div>
        </div>
      </div>

      <div class="weight-details">
        <h3>વજન વિગતો (Weight Details)</h3>
        <div class="weight-grid">
          <div class="weight-item">
            <p>ભરેલ વજન</p>
            <p style="color: #2563eb;">${bill.bharelVajan} કિગ્રા</p>
          </div>
          <div class="weight-item">
            <p>ખાલી વજન</p>
            <p style="color: #ea580c;">${bill.khaliVajan} કિગ્રા</p>
          </div>
          <div class="weight-item">
            <p>નેટ વજન</p>
            <p style="color: #059669;">${bill.netVajan} કિગ્રા</p>
          </div>
        </div>
      </div>

      ${bill.address ? `
        <div class="section">
          <h3>સરનામું (Address)</h3>
          <p>${bill.address}</p>
        </div>
      ` : ''}

      <div class="total-section">
        <div class="total-amount">
          <span>કુલ રકમ (Total Amount):</span>
          <span>₹${bill.totalAmount.toFixed(2)}</span>
        </div>
        
        <div class="payment-status">
          <div class="payment-row">
            <strong>ચૂકવેલ રકમ:</strong>
            <span style="color: #059669; font-weight: bold;">₹${bill.paidAmount.toFixed(2)}</span>
          </div>
          <div class="payment-row">
            <strong>બાકી રકમ:</strong>
            <span style="color: #dc2626; font-weight: bold;">₹${(bill.totalAmount - bill.paidAmount).toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div class="footer">
        <p>આભાર | Thank You</p>
      </div>
    </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
  
  // Wait for the content to load, then print
  printWindow.onload = () => {
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 250);
  };
};