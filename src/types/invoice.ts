export interface FreelancerDetails {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  address: string;
}

export interface ClientDetails {
  name: string;
  companyName: string;
  email: string;
  address: string;
}

export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
}

export interface InvoiceInfo {
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  currency: Currency;
}

export type Currency = 'INR' | 'USD' | 'EUR' | 'GBP';

export interface TaxInfo {
  taxType: 'gst' | 'custom';
  gstRate: number;
  customRate: number;
}

export interface InvoiceData {
  freelancer: FreelancerDetails;
  client: ClientDetails;
  info: InvoiceInfo;
  lineItems: LineItem[];
  tax: TaxInfo;
  notes: string;
}

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  INR: '₹',
  USD: '$',
  EUR: '€',
  GBP: '£',
};

export const GST_RATES = [0, 5, 12, 18, 28] as const;
