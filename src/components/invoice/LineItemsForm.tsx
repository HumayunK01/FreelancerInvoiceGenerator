import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { LineItem } from '@/types/invoice';
import { Plus, Trash2, Package } from 'lucide-react';
import { createNewLineItem, formatCurrency, calculateLineTotal } from '@/lib/invoice-utils';

interface LineItemsFormProps {
  items: LineItem[];
  currency: string;
  onChange: (items: LineItem[]) => void;
}

export function LineItemsForm({ items, currency, onChange }: LineItemsFormProps) {
  const handleItemChange = (id: string, field: keyof LineItem, value: string | number) => {
    onChange(
      items.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const addItem = () => {
    onChange([...items, createNewLineItem()]);
  };

  const removeItem = (id: string) => {
    if (items.length > 1) {
      onChange(items.filter((item) => item.id !== id));
    }
  };

  return (
    <div className="form-section animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-primary/10">
            <Package className="h-4 w-4 text-primary" />
          </div>
          <h3 className="form-section-title mb-0">Line Items</h3>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={addItem}>
          <Plus className="h-4 w-4 mr-1" />
          Add Item
        </Button>
      </div>

      <div className="space-y-3">
        {/* Header */}
        <div className="hidden md:grid md:grid-cols-12 gap-3 text-xs font-medium text-muted-foreground uppercase tracking-wider px-1">
          <div className="col-span-5">Description</div>
          <div className="col-span-2 text-center">Qty</div>
          <div className="col-span-2 text-right">Rate</div>
          <div className="col-span-2 text-right">Amount</div>
          <div className="col-span-1"></div>
        </div>

        {/* Items */}
        {items.map((item, index) => (
          <div
            key={item.id}
            className="grid grid-cols-1 md:grid-cols-12 gap-3 p-3 rounded-lg bg-secondary/30 animate-fade-in"
          >
            <div className="md:col-span-5">
              <Input
                placeholder="Item description"
                value={item.description}
                onChange={(e) => handleItemChange(item.id, 'description', e.target.value)}
                className="bg-background"
              />
            </div>
            <div className="md:col-span-2">
              <Input
                type="number"
                placeholder="Qty"
                min="1"
                value={item.quantity || ''}
                onChange={(e) => handleItemChange(item.id, 'quantity', parseFloat(e.target.value) || 0)}
                className="bg-background text-center"
              />
            </div>
            <div className="md:col-span-2">
              <Input
                type="number"
                placeholder="Rate"
                min="0"
                step="0.01"
                value={item.rate || ''}
                onChange={(e) => handleItemChange(item.id, 'rate', parseFloat(e.target.value) || 0)}
                className="bg-background text-right font-mono"
              />
            </div>
            <div className="md:col-span-2 flex items-center justify-end">
              <span className="font-mono font-medium text-foreground">
                {formatCurrency(calculateLineTotal(item), currency)}
              </span>
            </div>
            <div className="md:col-span-1 flex justify-end">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => removeItem(item.id)}
                disabled={items.length === 1}
                className="h-9 w-9 text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
