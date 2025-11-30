import { InvoiceData } from '@/types/invoice';
import {
  formatCurrency,
  formatDate,
  calculateLineTotal,
  calculateSubtotal,
  calculateTaxAmount,
  calculateTotal,
  getTaxRate,
} from '@/lib/invoice-utils';

interface InvoicePreviewProps {
  data: InvoiceData;
}

export function InvoicePreview({ data }: InvoicePreviewProps) {
  const subtotal = calculateSubtotal(data.lineItems);
  const taxRate = getTaxRate(data.tax);
  const taxAmount = calculateTaxAmount(subtotal, taxRate);
  const total = calculateTotal(subtotal, taxAmount);

  return (
    <div 
      id="invoice-preview" 
      className="invoice-preview p-8 min-h-[800px] animate-slide-up"
      style={{ backgroundColor: '#ffffff' }}
    >
      {/* Header */}
      <div className="flex justify-between items-start mb-8 pb-6" style={{ borderBottom: '1px solid #e5e7eb' }}>
        <div>
          <h1 className="text-3xl font-bold mb-1" style={{ color: '#2563eb' }}>INVOICE</h1>
          <p className="font-mono text-sm" style={{ color: '#6b7280' }}>{data.info.invoiceNumber}</p>
        </div>
        <div className="text-right">
          <div 
            className="w-16 h-16 rounded-lg flex items-center justify-center mb-2 ml-auto"
            style={{ background: 'linear-gradient(135deg, #3b82f6, #60a5fa)' }}
          >
            <span className="font-bold text-xl" style={{ color: '#ffffff' }}>
              {data.freelancer.name ? data.freelancer.name.charAt(0).toUpperCase() : 'F'}
            </span>
          </div>
          {data.freelancer.businessName && (
            <p className="font-semibold" style={{ color: '#1f2937' }}>{data.freelancer.businessName}</p>
          )}
        </div>
      </div>

      {/* From / To */}
      <div className="grid grid-cols-2 gap-8 mb-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#6b7280' }}>From</p>
          <div className="text-sm space-y-1">
            <p className="font-semibold" style={{ color: '#1f2937' }}>{data.freelancer.name || 'Your Name'}</p>
            {data.freelancer.email && <p style={{ color: '#4b5563' }}>{data.freelancer.email}</p>}
            {data.freelancer.phone && <p style={{ color: '#4b5563' }}>{data.freelancer.phone}</p>}
            {data.freelancer.address && (
              <p className="whitespace-pre-line" style={{ color: '#4b5563' }}>{data.freelancer.address}</p>
            )}
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#6b7280' }}>Bill To</p>
          <div className="text-sm space-y-1">
            <p className="font-semibold" style={{ color: '#1f2937' }}>{data.client.name || 'Client Name'}</p>
            {data.client.companyName && <p style={{ color: '#4b5563' }}>{data.client.companyName}</p>}
            {data.client.email && <p style={{ color: '#4b5563' }}>{data.client.email}</p>}
            {data.client.address && (
              <p className="whitespace-pre-line" style={{ color: '#4b5563' }}>{data.client.address}</p>
            )}
          </div>
        </div>
      </div>

      {/* Dates */}
      <div className="flex gap-8 mb-8 text-sm">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: '#6b7280' }}>Invoice Date</p>
          <p className="font-medium" style={{ color: '#1f2937' }}>{formatDate(data.info.invoiceDate) || '-'}</p>
        </div>
        {data.info.dueDate && (
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: '#6b7280' }}>Due Date</p>
            <p className="font-medium" style={{ color: '#1f2937' }}>{formatDate(data.info.dueDate)}</p>
          </div>
        )}
      </div>

      {/* Line Items Table */}
      <div className="mb-8">
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
              <th className="text-left py-3 text-xs font-semibold uppercase tracking-wider" style={{ color: '#6b7280' }}>
                Description
              </th>
              <th className="text-center py-3 text-xs font-semibold uppercase tracking-wider w-20" style={{ color: '#6b7280' }}>
                Qty
              </th>
              <th className="text-right py-3 text-xs font-semibold uppercase tracking-wider w-28" style={{ color: '#6b7280' }}>
                Rate
              </th>
              <th className="text-right py-3 text-xs font-semibold uppercase tracking-wider w-32" style={{ color: '#6b7280' }}>
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {data.lineItems.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td className="py-3 text-sm" style={{ color: '#1f2937' }}>{item.description || '-'}</td>
                <td className="py-3 text-sm text-center font-mono" style={{ color: '#1f2937' }}>{item.quantity}</td>
                <td className="py-3 text-sm text-right font-mono" style={{ color: '#1f2937' }}>
                  {formatCurrency(item.rate, data.info.currency)}
                </td>
                <td className="py-3 text-sm text-right font-mono font-medium" style={{ color: '#1f2937' }}>
                  {formatCurrency(calculateLineTotal(item), data.info.currency)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary */}
      <div className="flex justify-end mb-8">
        <div className="w-64 space-y-2">
          <div className="flex justify-between text-sm">
            <span style={{ color: '#6b7280' }}>Subtotal</span>
            <span className="font-mono" style={{ color: '#1f2937' }}>{formatCurrency(subtotal, data.info.currency)}</span>
          </div>
          {taxRate > 0 && (
            <div className="flex justify-between text-sm">
              <span style={{ color: '#6b7280' }}>Tax ({taxRate}%)</span>
              <span className="font-mono" style={{ color: '#1f2937' }}>{formatCurrency(taxAmount, data.info.currency)}</span>
            </div>
          )}
          <div className="flex justify-between pt-2" style={{ borderTop: '1px solid #e5e7eb' }}>
            <span className="font-semibold" style={{ color: '#1f2937' }}>Total</span>
            <span className="font-mono font-bold text-lg" style={{ color: '#2563eb' }}>
              {formatCurrency(total, data.info.currency)}
            </span>
          </div>
        </div>
      </div>

      {/* Notes */}
      {data.notes && (
        <div className="pt-6" style={{ borderTop: '1px solid #e5e7eb' }}>
          <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#6b7280' }}>Notes</p>
          <p className="text-sm whitespace-pre-line" style={{ color: '#4b5563' }}>{data.notes}</p>
        </div>
      )}

      {/* Footer */}
      <div className="mt-12 pt-6 text-center" style={{ borderTop: '1px solid #e5e7eb' }}>
        <p className="text-xs" style={{ color: '#9ca3af' }}>Thank you for your business!</p>
      </div>
    </div>
  );
}
