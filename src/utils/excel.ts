import { Bill, Customer } from '../types';

export const downloadExcel = (bills: Bill[], filename: string = 'bills'): void => {
  // Create CSV content
  const headers = [
    'કંપની નામ',
    'કંપની સરનામું', 
    'કંપની મોબાઇલ',
    'બિલ નંબર',
    'તારીખ', 
    'પાર્ટી નામ',
    'પાર્ટી મોબાઇલ',
    'માલ (MM)',
    'ભાવ પર ટન',
    'માપા',
    'રોયલ્ટી નંબર',
    'રોયલ્ટી ટન',
    'વાહન નંબર',
    'ભરેલ વજન',
    'ખાલી વજન',
    'નેટ વજન',
    'કુલ રકમ',
    'ચૂકવેલ રકમ',
    'બાકી રકમ',
    'સ્ટેટસ',
    'સરનામું'
  ];

  const csvContent = [
    headers.join(','),
    ...bills.map(bill => [
      '"રાજ ખોડિયાર સ્ટોન ક્રશર"',
      '"મેથળી ની ધાર"',
      '9737468847',
      bill.billNumber,
      new Date(bill.date).toLocaleDateString('en-GB'),
      `"${bill.partyName}"`,
      bill.partyMobile || '',
      bill.maal,
      bill.bhavParTone,
      bill.mapa,
      bill.royaltyNumber,
      bill.royaltyTone,
      bill.vahanNumber,
      bill.bharelVajan,
      bill.khaliVajan,
      bill.netVajan,
      bill.totalAmount.toFixed(2),
      bill.paidAmount.toFixed(2),
      (bill.totalAmount - bill.paidAmount).toFixed(2),
      bill.paymentStatus === 'paid' ? 'ચૂકવેલ' : 
      bill.paymentStatus === 'partial' ? 'અધૂરું' : 'બાકી',
      `"${bill.address || ''}"`
    ].join(','))
  ].join('\n');

  // Create and download file
  const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const downloadCustomersExcel = (customers: Customer[], filename: string = 'customers'): void => {
  const headers = [
    'પાર્ટી નામ',
    'સરનામું',
    'ફોન',
    'ઈમેઈલ',
    'બનાવવાની તારીખ'
  ];

  const csvContent = [
    headers.join(','),
    ...customers.map(customer => [
      `"${customer.partyName}"`,
      `"${customer.address || ''}"`,
      customer.phone,
      customer.email,
      new Date(customer.createdAt).toLocaleDateString('en-GB')
    ].join(','))
  ].join('\n');

  const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};