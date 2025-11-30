import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { FreelancerDetails } from '@/types/invoice';
import { User } from 'lucide-react';

interface FreelancerFormProps {
  data: FreelancerDetails;
  onChange: (data: FreelancerDetails) => void;
}

export function FreelancerForm({ data, onChange }: FreelancerFormProps) {
  const handleChange = (field: keyof FreelancerDetails, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="form-section animate-fade-in">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 rounded-lg bg-primary/10">
          <User className="h-4 w-4 text-primary" />
        </div>
        <h3 className="form-section-title mb-0">Your Details</h3>
      </div>
      
      <div className="grid gap-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="freelancer-name">Full Name *</Label>
            <Input
              id="freelancer-name"
              placeholder="John Doe"
              value={data.name}
              onChange={(e) => handleChange('name', e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="freelancer-business">Business Name</Label>
            <Input
              id="freelancer-business"
              placeholder="Acme Design Co."
              value={data.businessName}
              onChange={(e) => handleChange('businessName', e.target.value)}
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="freelancer-email">Email *</Label>
            <Input
              id="freelancer-email"
              type="email"
              placeholder="john@example.com"
              value={data.email}
              onChange={(e) => handleChange('email', e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="freelancer-phone">Phone</Label>
            <Input
              id="freelancer-phone"
              type="tel"
              placeholder="+1 (555) 123-4567"
              value={data.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
            />
          </div>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="freelancer-address">Address</Label>
          <Textarea
            id="freelancer-address"
            placeholder="123 Main Street, City, State, ZIP"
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
