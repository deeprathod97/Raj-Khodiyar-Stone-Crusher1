import { Bill, Payment } from '../types';
import { Customer } from '../types';

const BILLS_KEY = 'stone_crusher_bills';
const PAYMENTS_KEY = 'stone_crusher_payments';
const CUSTOMERS_KEY = 'stone_crusher_customers';
const BILL_COUNTER_KEY = 'stone_crusher_bill_counter';

export const generateBillNumber = (): string => {
  const counter = parseInt(localStorage.getItem(BILL_COUNTER_KEY) || '0') + 1;
  localStorage.setItem(BILL_COUNTER_KEY, counter.toString());
  return `RKC-${counter.toString().padStart(4, '0')}`;
};

export const saveBill = (bill: Bill): void => {
  const bills = getAllBills();
  const existingIndex = bills.findIndex(b => b.id === bill.id);
  
  if (existingIndex >= 0) {
    bills[existingIndex] = bill;
  } else {
    bills.push(bill);
  }
  
  localStorage.setItem(BILLS_KEY, JSON.stringify(bills));
};

export const getAllBills = (): Bill[] => {
  const bills = localStorage.getItem(BILLS_KEY);
  return bills ? JSON.parse(bills) : [];
};

export const getBillById = (id: string): Bill | null => {
  const bills = getAllBills();
  return bills.find(bill => bill.id === id) || null;
};

export const deleteBill = (id: string): void => {
  const bills = getAllBills();
  const filteredBills = bills.filter(bill => bill.id !== id);
  localStorage.setItem(BILLS_KEY, JSON.stringify(filteredBills));
  
  // Also delete related payments
  const payments = getAllPayments();
  const filteredPayments = payments.filter(payment => payment.billId !== id);
  localStorage.setItem(PAYMENTS_KEY, JSON.stringify(filteredPayments));
};

export const savePayment = (payment: Payment): void => {
  const payments = getAllPayments();
  payments.push(payment);
  localStorage.setItem(PAYMENTS_KEY, JSON.stringify(payments));
};

export const getAllPayments = (): Payment[] => {
  const payments = localStorage.getItem(PAYMENTS_KEY);
  return payments ? JSON.parse(payments) : [];
};

export const getPaymentsByBill = (billId: string): Payment[] => {
  const payments = getAllPayments();
  return payments.filter(payment => payment.billId === billId);
};

// Customer management functions
export const saveCustomer = (customer: Customer): void => {
  const customers = getAllCustomers();
  const existingIndex = customers.findIndex(c => c.id === customer.id);
  
  if (existingIndex >= 0) {
    customers[existingIndex] = customer;
  } else {
    customers.push(customer);
  }
  
  localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(customers));
};

export const getAllCustomers = (): Customer[] => {
  const customers = localStorage.getItem(CUSTOMERS_KEY);
  return customers ? JSON.parse(customers) : [];
};

export const getCustomerById = (id: string): Customer | null => {
  const customers = getAllCustomers();
  return customers.find(customer => customer.id === id) || null;
};

export const deleteCustomer = (id: string): void => {
  const customers = getAllCustomers();
  const filteredCustomers = customers.filter(customer => customer.id !== id);
  localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(filteredCustomers));
};