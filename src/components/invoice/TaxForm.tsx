import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { TaxInfo, GST_RATES } from '@/types/invoice';
import { Percent } from 'lucide-react';

interface TaxFormProps {
  data: TaxInfo;
  onChange: (data: TaxInfo) => void;
}

export function TaxForm({ data, onChange }: TaxFormProps) {
  return (
    <div className="form-section animate-fade-in">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 rounded-lg bg-primary/10">
          <Percent className="h-4 w-4 text-primary" />
        </div>
        <h3 className="form-section-title mb-0">Tax</h3>
      </div>

      <div className="space-y-4">
        <RadioGroup
          value={data.taxType}
          onValueChange={(value) => onChange({ ...data, taxType: value as 'gst' | 'custom' })}
          className="flex gap-6"
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="gst" id="tax-gst" />
            <Label htmlFor="tax-gst" className="font-normal cursor-pointer">GST Rate</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="custom" id="tax-custom" />
            <Label htmlFor="tax-custom" className="font-normal cursor-pointer">Custom Rate</Label>
          </div>
        </RadioGroup>

        {data.taxType === 'gst' ? (
          <div className="space-y-2">
            <Label htmlFor="gst-rate">GST Rate</Label>
            <Select
              value={String(data.gstRate)}
              onValueChange={(value) => onChange({ ...data, gstRate: parseFloat(value) })}
            >
              <SelectTrigger id="gst-rate" className="w-full md:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {GST_RATES.map((rate) => (
                  <SelectItem key={rate} value={String(rate)}>
                    {rate}%
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ) : (
          <div className="space-y-2">
            <Label htmlFor="custom-rate">Custom Tax Rate (%)</Label>
            <Input
              id="custom-rate"
              type="number"
              min="0"
              max="100"
              step="0.1"
              placeholder="Enter tax percentage"
              value={data.customRate || ''}
              onChange={(e) => onChange({ ...data, customRate: parseFloat(e.target.value) || 0 })}
              className="w-full md:w-48"
            />
          </div>
        )}
      </div>
    </div>
  );
}
