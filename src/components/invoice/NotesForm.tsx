import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { StickyNote } from 'lucide-react';

interface NotesFormProps {
  notes: string;
  onChange: (notes: string) => void;
}

export function NotesForm({ notes, onChange }: NotesFormProps) {
  return (
    <div className="form-section animate-fade-in">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 rounded-lg bg-primary/10">
          <StickyNote className="h-4 w-4 text-primary" />
        </div>
        <h3 className="form-section-title mb-0">Notes</h3>
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Additional Notes (Optional)</Label>
        <Textarea
          id="notes"
          placeholder="Payment terms, bank details, thank you message..."
          className="resize-none"
          rows={3}
          value={notes}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </div>
  );
}
