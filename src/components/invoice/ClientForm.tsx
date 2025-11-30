import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ClientDetails } from '@/types/invoice';
import { Building2 } from 'lucide-react';

interface ClientFormProps {
  data: ClientDetails;
  onChange: (data: ClientDetails) => void;
}

export function ClientForm({ data, onChange }: ClientFormProps) {
  const handleChange = (field: keyof ClientDetails, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="form-section animate-fade-in">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 rounded-lg bg-primary/10">
          <Building2 className="h-4 w-4 text-primary" />
        </div>
        <h3 className="form-section-title mb-0">Client Details</h3>
      </div>
      
      <div className="grid gap-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="client-name">Client Name *</Label>
            <Input
              id="client-name"
              placeholder="Jane Smith"
              value={data.name}
              onChange={(e) => handleChange('name', e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="client-company">Company Name</Label>
            <Input
              id="client-company"
              placeholder="Tech Corp Inc."
              value={data.companyName}
              onChange={(e) => handleChange('companyName', e.target.value)}
            />
          </div>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="client-email">Client Email</Label>
          <Input
            id="client-email"
            type="email"
            placeholder="jane@techcorp.com"
            value={data.email}
            onChange={(e) => handleChange('email', e.target.value)}
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="client-address">Client Address</Label>
          <Textarea
            id="client-address"
            placeholder="456 Business Ave, Suite 100, City, State, ZIP"
            className="resize-none"
            rows={2}
            value={data.address}
            onChange={(e) => handleChange('address', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
