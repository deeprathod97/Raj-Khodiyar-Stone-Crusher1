export interface Bill {
  id: string;
  billNumber: string;
  partyName: string;
  partyMobile: string;
  date: string;
  maal: string; // મમ size
  bhavParTone: number; // ભાવ પર ટન
  address: string;
  mapa: number; // બ્રાસ
  royaltyNumber: string;
  royaltyTone: number;
  vahanNumber: string; // વાહન નંબર
  bharelVajan: number; // ભરેલ વજન
  khaliVajan: number; // ખાલી વજન
  netVajan: number; // નેટ વજન
  totalAmount: number;
  paymentStatus: 'pending' | 'partial' | 'paid';
  paidAmount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Payment {
  id: string;
  billId: string;
  amount: number;
  date: string;
  method: 'cash' | 'cheque' | 'online';
  notes: string;
}

export interface Customer {
  id: string;
  partyName: string;
  address: string;
  phone: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}