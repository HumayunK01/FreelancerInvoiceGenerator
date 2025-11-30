import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { FreelancerForm } from './FreelancerForm';
import { ClientForm } from './ClientForm';
import { InvoiceInfoForm } from './InvoiceInfoForm';
import { LineItemsForm } from './LineItemsForm';
import { TaxForm } from './TaxForm';
import { NotesForm } from './NotesForm';
import { InvoicePreview } from './InvoicePreview';
import { InvoiceData } from '@/types/invoice';
import { getInitialInvoiceData } from '@/lib/invoice-utils';
import { generatePDF } from '@/lib/pdf-generator';
import { Download, FileText, Copy, Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function InvoiceGenerator() {
  const [invoiceData, setInvoiceData] = useState<InvoiceData>(getInitialInvoiceData);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleGeneratePDF = async () => {
    setIsGenerating(true);
    try {
      await generatePDF(invoiceData);
      toast({
        title: 'PDF Generated!',
        description: `Invoice ${invoiceData.info.invoiceNumber} has been downloaded.`,
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to generate PDF. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyJSON = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(invoiceData, null, 2));
      setCopied(true);
      toast({
        title: 'Copied!',
        description: 'Invoice data copied to clipboard.',
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to copy data.',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary">
                <FileText className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Invoice Generator</h1>
                <p className="text-xs text-muted-foreground">Create professional invoices instantly</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopyJSON}
                className="hidden sm:flex"
              >
                {copied ? <Check className="h-4 w-4 mr-1" /> : <Copy className="h-4 w-4 mr-1" />}
                {copied ? 'Copied!' : 'Copy Data'}
              </Button>
              <Button
                onClick={handleGeneratePDF}
                disabled={isGenerating}
                size="sm"
                className="bg-primary hover:bg-primary/90"
              >
                <Download className="h-4 w-4 mr-1" />
                {isGenerating ? 'Generating...' : 'Download PDF'}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Form Column */}
          <div className="space-y-4">
            <Card className="invoice-card overflow-hidden">
              <FreelancerForm
                data={invoiceData.freelancer}
                onChange={(freelancer) => setInvoiceData({ ...invoiceData, freelancer })}
              />
              <ClientForm
                data={invoiceData.client}
                onChange={(client) => setInvoiceData({ ...invoiceData, client })}
              />
              <InvoiceInfoForm
                data={invoiceData.info}
                onChange={(info) => setInvoiceData({ ...invoiceData, info })}
              />
              <LineItemsForm
                items={invoiceData.lineItems}
                currency={invoiceData.info.currency}
                onChange={(lineItems) => setInvoiceData({ ...invoiceData, lineItems })}
              />
              <TaxForm
                data={invoiceData.tax}
                onChange={(tax) => setInvoiceData({ ...invoiceData, tax })}
              />
              <NotesForm
                notes={invoiceData.notes}
                onChange={(notes) => setInvoiceData({ ...invoiceData, notes })}
              />
            </Card>
          </div>

          {/* Preview Column */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                Live Preview
              </h2>
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopyJSON}
                className="sm:hidden"
              >
                {copied ? <Check className="h-4 w-4 mr-1" /> : <Copy className="h-4 w-4 mr-1" />}
                Copy
              </Button>
            </div>
            <div className="overflow-auto max-h-[calc(100vh-8rem)] rounded-lg shadow-xl">
              <InvoicePreview data={invoiceData} />
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Sticky Footer */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-background/95 backdrop-blur border-t border-border">
        <Button
          onClick={handleGeneratePDF}
          disabled={isGenerating}
          className="w-full bg-primary hover:bg-primary/90"
          size="lg"
        >
          <Download className="h-5 w-5 mr-2" />
          {isGenerating ? 'Generating PDF...' : 'Download Invoice PDF'}
        </Button>
      </div>
    </div>
  );
}
