import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { InvoiceInfo, Currency, CURRENCY_SYMBOLS } from '@/types/invoice';
import { FileText, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { generateInvoiceNumber } from '@/lib/invoice-utils';

interface InvoiceInfoFormProps {
  data: InvoiceInfo;
  onChange: (data: InvoiceInfo) => void;
}

export function InvoiceInfoForm({ data, onChange }: InvoiceInfoFormProps) {
  const handleChange = (field: keyof InvoiceInfo, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const regenerateInvoiceNumber = () => {
    onChange({ ...data, invoiceNumber: generateInvoiceNumber() });
  };

  return (
    <div className="form-section animate-fade-in">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 rounded-lg bg-primary/10">
          <FileText className="h-4 w-4 text-primary" />
        </div>
        <h3 className="form-section-title mb-0">Invoice Details</h3>
      </div>
      
      <div className="grid gap-4">
        <div className="space-y-2">
          <Label htmlFor="invoice-number">Invoice Number</Label>
          <div className="flex gap-2">
            <Input
              id="invoice-number"
              value={data.invoiceNumber}
              onChange={(e) => handleChange('invoiceNumber', e.target.value)}
              className="font-mono"
            />
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={regenerateInvoiceNumber}
              title="Generate new number"
            >
              <RefreshCw className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="invoice-date">Invoice Date</Label>
            <Input
              id="invoice-date"
              type="date"
              value={data.invoiceDate}
              onChange={(e) => handleChange('invoiceDate', e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="due-date">Due Date</Label>
            <Input
              id="due-date"
              type="date"
              value={data.dueDate}
              onChange={(e) => handleChange('dueDate', e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="currency">Currency</Label>
            <Select
              value={data.currency}
              onValueChange={(value: Currency) => handleChange('currency', value)}
            >
              <SelectTrigger id="currency">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {(Object.keys(CURRENCY_SYMBOLS) as Currency[]).map((code) => (
                  <SelectItem key={code} value={code}>
                    {CURRENCY_SYMBOLS[code]} {code}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </div>
  );
}
