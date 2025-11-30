import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { InvoiceData } from '@/types/invoice';

export async function generatePDF(invoiceData: InvoiceData): Promise<void> {
  const element = document.getElementById('invoice-preview');
  
  if (!element) {
    throw new Error('Invoice preview element not found');
  }

  // Store original styles
  const originalStyle = element.getAttribute('style') || '';
  
  // Apply explicit styles for PDF generation to ensure colors render properly
  element.style.width = '800px';
  element.style.minHeight = 'auto';
  element.style.backgroundColor = '#ffffff';
  element.style.color = '#1a1a2e';

  // Force all text elements to have explicit colors
  const allElements = element.querySelectorAll('*');
  const originalStyles: { element: Element; style: string }[] = [];
  
  allElements.forEach((el) => {
    const htmlEl = el as HTMLElement;
    originalStyles.push({ element: el, style: htmlEl.getAttribute('style') || '' });
    
    const computedStyle = window.getComputedStyle(htmlEl);
    const color = computedStyle.color;
    const bgColor = computedStyle.backgroundColor;
    
    // Convert any light gray text to darker colors for better visibility
    if (htmlEl.classList.contains('text-muted-foreground') || 
        htmlEl.classList.contains('text-muted') ||
        color === 'rgb(107, 114, 128)' || 
        color === 'rgb(156, 163, 175)') {
      htmlEl.style.color = '#4b5563';
    } else if (!htmlEl.style.color) {
      htmlEl.style.color = '#1a1a2e';
    }
  });

  try {
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
      logging: false,
      onclone: (clonedDoc) => {
        const clonedElement = clonedDoc.getElementById('invoice-preview');
        if (clonedElement) {
          clonedElement.style.backgroundColor = '#ffffff';
          
          // Apply dark text colors to all elements in cloned document
          const clonedElements = clonedElement.querySelectorAll('*');
          clonedElements.forEach((el) => {
            const htmlEl = el as HTMLElement;
            const computedStyle = window.getComputedStyle(htmlEl);
            
            // Make header blue more vivid
            if (htmlEl.classList.contains('text-invoice-header') || 
                htmlEl.tagName === 'H1') {
              htmlEl.style.color = '#2563eb';
            }
            // Make accent text (totals) more vivid
            else if (htmlEl.classList.contains('text-invoice-accent')) {
              htmlEl.style.color = '#2563eb';
            }
            // Make muted text darker for visibility
            else if (htmlEl.classList.contains('text-muted-foreground') ||
                     htmlEl.classList.contains('text-muted')) {
              htmlEl.style.color = '#4b5563';
            }
            // Default dark text
            else if (htmlEl.classList.contains('text-foreground') ||
                     htmlEl.tagName === 'P' ||
                     htmlEl.tagName === 'SPAN' ||
                     htmlEl.tagName === 'TD' ||
                     htmlEl.tagName === 'TH') {
              if (!htmlEl.style.color || htmlEl.style.color === '') {
                htmlEl.style.color = '#1f2937';
              }
            }
            
            // Ensure borders are visible
            if (htmlEl.classList.contains('border-invoice-border') ||
                htmlEl.classList.contains('border-b')) {
              htmlEl.style.borderColor = '#e5e7eb';
            }
          });
        }
      }
    });

    const imgData = canvas.toDataURL('image/png');
    const imgWidth = 210; // A4 width in mm
    const pageHeight = 297; // A4 height in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    let heightLeft = imgHeight;
    let position = 0;

    // First page
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    // Add more pages if needed
    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    // Generate filename
    const fileName = `${invoiceData.info.invoiceNumber}.pdf`;
    pdf.save(fileName);
  } finally {
    // Restore original styles
    element.setAttribute('style', originalStyle);
    originalStyles.forEach(({ element, style }) => {
      (element as HTMLElement).setAttribute('style', style);
    });
  }
}
