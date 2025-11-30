import { InvoiceData, LineItem, CURRENCY_SYMBOLS } from '@/types/invoice';

export function generateInvoiceNumber(): string {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const random = String(Math.floor(Math.random() * 10000)).padStart(4, '0');
  return `INV-${year}${month}${day}-${random}`;
}

export function getTodayDate(): string {
  return new Date().toISOString().split('T')[0];
}

export function calculateLineTotal(item: LineItem): number {
  return item.quantity * item.rate;
}

export function calculateSubtotal(items: LineItem[]): number {
  return items.reduce((sum, item) => sum + calculateLineTotal(item), 0);
}

export function calculateTaxAmount(subtotal: number, taxRate: number): number {
  return (subtotal * taxRate) / 100;
}

export function calculateTotal(subtotal: number, taxAmount: number): number {
  return subtotal + taxAmount;
}

export function formatCurrency(amount: number, currency: string): string {
  const symbol = CURRENCY_SYMBOLS[currency] || currency;
  return `${symbol}${amount.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatDate(dateString: string): string {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function createNewLineItem(): LineItem {
  return {
    id: crypto.randomUUID(),
    description: '',
    quantity: 1,
    rate: 0,
  };
}

export function getInitialInvoiceData(): InvoiceData {
  return {
    freelancer: {
      name: '',
      businessName: '',
      email: '',
      phone: '',
      address: '',
    },
    client: {
      name: '',
      companyName: '',
      email: '',
      address: '',
    },
    info: {
      invoiceNumber: generateInvoiceNumber(),
      invoiceDate: getTodayDate(),
      dueDate: '',
      currency: 'USD',
    },
    lineItems: [createNewLineItem()],
    tax: {
      taxType: 'gst',
      gstRate: 0,
      customRate: 0,
    },
    notes: '',
  };
}

export function getTaxRate(tax: InvoiceData['tax']): number {
  return tax.taxType === 'gst' ? tax.gstRate : tax.customRate;
}
