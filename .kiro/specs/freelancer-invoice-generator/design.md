# Design Document

## Overview

The Freelancer Invoice Generator is a single-page Next.js application that operates entirely on the client side. The architecture follows a component-based approach with React state management, utilizing shadcn/ui components for consistent UI patterns and Tailwind CSS for styling. The application will use the @react-pdf/renderer library for generating professional PDF invoices, as it provides declarative PDF creation with React components and runs entirely in the browser.

The application flow is straightforward: users fill out a form with freelancer details, client details, invoice metadata, and line items. As they input data, calculations happen in real-time. When ready, users click "Generate PDF" to create and download a professionally formatted invoice.

## Architecture

### Technology Stack

- **Framework**: Next.js 14+ with App Router (client-side only)
- **UI Library**: shadcn/ui components
- **Styling**: Tailwind CSS
- **PDF Generation**: @react-pdf/renderer
- **State Management**: React useState hook
- **Type Safety**: TypeScript with strict mode
- **Date Handling**: Native JavaScript Date API

### Application Structure

```
/app
  /invoice
    page.tsx          # Main invoice page (client component)
/components
  /invoice
    FreelancerForm.tsx
    ClientForm.tsx
    InvoiceMetadata.tsx
    LineItemsTable.tsx
    TaxCalculation.tsx
    InvoiceSummary.tsx
    GeneratePDFButton.tsx
  /pdf
    InvoicePDFDocument.tsx
  /ui
    [shadcn components]
/lib
  utils.ts
  invoice-calculations.ts
  invoice-types.ts
  pdf-styles.ts
/styles
  globals.css
```

### Data Flow

1. User inputs data into form components
2. Form components update centralized state in page.tsx
3. State changes trigger automatic recalculations
4. Summary components display calculated values
5. Generate PDF button creates PDF from current state
6. PDF is downloaded to user's device

## Components and Interfaces

### Core Data Types

```typescript
interface FreelancerDetails {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  address: string;
}

interface ClientDetails {
  name: string;
  companyName: string;
  email: string;
  address: string;
}

interface InvoiceMetadata {
  invoiceNumber: string;
  invoiceDate: Date;
  dueDate: Date;
  currency: 'INR' | 'USD' | 'EUR';
}

interface LineItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
  total: number;
}

interface TaxConfig {
  taxRate: number;
  customRate?: number;
}

interface InvoiceCalculations {
  subtotal: number;
  taxAmount: number;
  finalTotal: number;
}

interface InvoiceData {
  freelancer: FreelancerDetails;
  client: ClientDetails;
  metadata: InvoiceMetadata;
  lineItems: LineItem[];
  tax: TaxConfig;
  calculations: InvoiceCalculations;
}
```

### Component Interfaces

**FreelancerForm**
- Props: `{ value: FreelancerDetails, onChange: (details: FreelancerDetails) => void }`
- Renders input fields for all freelancer details
- Validates email format on blur
- Emits changes to parent component

**ClientForm**
- Props: `{ value: ClientDetails, onChange: (details: ClientDetails) => void }`
- Renders input fields for all client details
- Validates email format on blur
- Emits changes to parent component

**InvoiceMetadata**
- Props: `{ value: InvoiceMetadata, onChange: (metadata: InvoiceMetadata) => void }`
- Renders invoice number input (editable)
- Renders date pickers for invoice date and due date
- Renders currency selector dropdown
- Generates initial invoice number on mount

**LineItemsTable**
- Props: `{ items: LineItem[], onChange: (items: LineItem[]) => void }`
- Renders table with columns: Description, Quantity, Rate, Total, Actions
- Calculates line item total automatically (quantity × rate)
- Provides "Add Item" button
- Provides "Remove" button for each row (disabled if only one item)
- Emits updated items array on any change

**TaxCalculation**
- Props: `{ value: TaxConfig, subtotal: number, onChange: (config: TaxConfig) => void }`
- Renders tax rate selector (0%, 5%, 12%, 18%)
- Renders optional custom tax rate input
- Displays calculated tax amount
- Emits tax configuration changes

**InvoiceSummary**
- Props: `{ calculations: InvoiceCalculations, currency: string }`
- Displays subtotal, tax amount, and final total
- Formats currency values with appropriate symbols
- Read-only display component

**GeneratePDFButton**
- Props: `{ invoiceData: InvoiceData, disabled: boolean }`
- Renders sticky button at bottom of screen
- Triggers PDF generation on click
- Shows loading state during PDF creation
- Handles download of generated PDF

**InvoicePDFDocument**
- Props: `{ data: InvoiceData }`
- React-PDF component that defines PDF structure
- Renders professional invoice layout
- Applies consistent styling and spacing
- Returns PDFDownloadLink component

## Data Models

### State Management

The main page component will maintain a single state object containing all invoice data:

```typescript
const [invoiceData, setInvoiceData] = useState<InvoiceData>({
  freelancer: {
    name: '',
    businessName: '',
    email: '',
    phone: '',
    address: ''
  },
  client: {
    name: '',
    companyName: '',
    email: '',
    address: ''
  },
  metadata: {
    invoiceNumber: generateInvoiceNumber(),
    invoiceDate: new Date(),
    dueDate: addDays(new Date(), 30),
    currency: 'USD'
  },
  lineItems: [{
    id: generateId(),
    description: '',
    quantity: 1,
    rate: 0,
    total: 0
  }],
  tax: {
    taxRate: 0,
    customRate: undefined
  },
  calculations: {
    subtotal: 0,
    taxAmount: 0,
    finalTotal: 0
  }
});
```

### Calculation Logic

Calculations will be performed in a utility module and triggered whenever relevant data changes:

```typescript
function calculateLineItemTotal(quantity: number, rate: number): number {
  return quantity * rate;
}

function calculateSubtotal(lineItems: LineItem[]): number {
  return lineItems.reduce((sum, item) => sum + item.total, 0);
}

function calculateTaxAmount(subtotal: number, taxConfig: TaxConfig): number {
  const rate = taxConfig.customRate ?? taxConfig.taxRate;
  return subtotal * (rate / 100);
}

function calculateFinalTotal(subtotal: number, taxAmount: number): number {
  return subtotal + taxAmount;
}

function recalculateInvoice(data: InvoiceData): InvoiceData {
  // Recalculate all line item totals
  const updatedLineItems = data.lineItems.map(item => ({
    ...item,
    total: calculateLineItemTotal(item.quantity, item.rate)
  }));
  
  // Calculate subtotal
  const subtotal = calculateSubtotal(updatedLineItems);
  
  // Calculate tax
  const taxAmount = calculateTaxAmount(subtotal, data.tax);
  
  // Calculate final total
  const finalTotal = calculateFinalTotal(subtotal, taxAmount);
  
  return {
    ...data,
    lineItems: updatedLineItems,
    calculations: {
      subtotal,
      taxAmount,
      finalTotal
    }
  };
}
```

### Validation Rules

- Email fields must match pattern: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
- Quantity must be a positive number greater than 0
- Rate must be a non-negative number
- Tax rate must be between 0 and 100
- Invoice number must not be empty
- Due date must be equal to or after invoice date


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Form state updates

*For any* form field (freelancer or client details) and any valid input value, updating that field should result in the application state containing the new value.

**Validates: Requirements 1.2, 1.3, 2.2, 2.3**

### Property 2: Email validation

*For any* string input to an email field, the validation function should return true if and only if the string matches the email format pattern (contains @ symbol with text before and after, and a domain with at least one dot).

**Validates: Requirements 1.4, 2.4**

### Property 3: Line item total calculation

*For any* line item with quantity Q and rate R (where Q > 0 and R ≥ 0), the calculated total should equal Q × R.

**Validates: Requirements 4.3**

### Property 4: Adding line items increases count

*For any* invoice with N line items, adding a new line item should result in the invoice having N + 1 line items.

**Validates: Requirements 4.4**

### Property 5: Removing line items decreases count

*For any* invoice with N line items (where N > 1), removing a line item should result in the invoice having N - 1 line items.

**Validates: Requirements 4.5**

### Property 6: Subtotal calculation

*For any* set of line items, the subtotal should equal the sum of all individual line item totals.

**Validates: Requirements 4.7**

### Property 7: Tax amount calculation

*For any* subtotal S and tax rate T (where 0 ≤ T ≤ 100), the calculated tax amount should equal S × (T / 100).

**Validates: Requirements 5.3, 5.4**

### Property 8: Final total calculation

*For any* subtotal S and tax amount T, the final total should equal S + T.

**Validates: Requirements 5.6**

### Property 9: Calculation cascade

*For any* invoice, when any line item value changes, the system should recalculate subtotal, tax amount, and final total such that: subtotal = sum of line totals, tax = subtotal × (rate/100), and final = subtotal + tax.

**Validates: Requirements 5.7**

### Property 10: Currency symbol application

*For any* selected currency (INR, USD, or EUR), all monetary displays should show the corresponding currency symbol (₹, $, or €).

**Validates: Requirements 3.6**

### Property 11: Invoice number editability

*For any* valid invoice number string, setting the invoice number field to that value should result in the invoice metadata containing that exact value.

**Validates: Requirements 3.3**

### Property 12: PDF contains all invoice data

*For any* complete invoice data (freelancer details, client details, metadata, line items, and calculations), the generated PDF should contain all of these data elements in a readable format.

**Validates: Requirements 6.2, 6.3**

### Property 13: PDF filename format

*For any* invoice with invoice number N and date D, the generated PDF filename should contain both N and D in a consistent format.

**Validates: Requirements 6.6**

### Property 14: Responsive layout adaptation

*For any* viewport width change, the layout should adapt without triggering a page reload, maintaining all entered data.

**Validates: Requirements 7.5**

### Property 15: Session data persistence

*For any* invoice data entered during a session, performing any UI interaction (adding items, changing values, scrolling) should not cause data loss.

**Validates: Requirements 1.5**

## Error Handling

### Input Validation Errors

**Invalid Email Format**
- Display inline error message below email field
- Prevent form submission until corrected
- Error message: "Please enter a valid email address"

**Invalid Numeric Values**
- Quantity: Must be positive integer > 0
- Rate: Must be non-negative number ≥ 0
- Tax rate: Must be between 0 and 100
- Display inline error message
- Prevent invalid values from being stored

**Invalid Date Selection**
- Due date must be equal to or after invoice date
- Display error message: "Due date cannot be before invoice date"
- Prevent invalid date from being stored

### PDF Generation Errors

**Missing Required Data**
- Check for minimum required fields before PDF generation
- Display modal dialog listing missing fields
- Disable PDF generation button until requirements met

**PDF Creation Failure**
- Catch errors during PDF generation
- Display user-friendly error message: "Failed to generate PDF. Please try again."
- Log detailed error to console for debugging
- Allow user to retry

### Browser Compatibility Issues

**Unsupported Browser Features**
- Detect if required APIs are available (Blob, URL.createObjectURL)
- Display warning message if unsupported
- Provide fallback instructions or alternative download method

## Testing Strategy

### Unit Testing

Unit tests will verify specific examples and edge cases:

**Calculation Functions**
- Test calculateLineItemTotal with specific values (e.g., quantity=2, rate=50 → total=100)
- Test calculateSubtotal with empty array returns 0
- Test calculateTaxAmount with 0% rate returns 0
- Test calculateFinalTotal with zero tax

**Validation Functions**
- Test email validation with valid examples: "user@example.com", "test.user@domain.co.uk"
- Test email validation with invalid examples: "invalid", "@example.com", "user@", "user@domain"
- Test numeric validation with boundary values

**Date Functions**
- Test invoice number generation produces unique values
- Test date formatting produces expected output

**Edge Cases**
- Test removal of last line item is prevented
- Test custom tax rate overrides preset rate
- Test empty line items array handling

### Property-Based Testing

Property-based tests will verify universal properties across many randomly generated inputs. We will use **fast-check** as the property-based testing library for TypeScript/JavaScript.

**Configuration**
- Each property test should run a minimum of 100 iterations
- Use appropriate generators for each data type (strings, numbers, dates, arrays)
- Configure shrinking to find minimal failing examples

**Test Tagging**
- Each property-based test must include a comment with this format:
  - `// Feature: freelancer-invoice-generator, Property {N}: {property description}`
- This links the test to the correctness property in this design document

**Property Test Coverage**
- Property 1: Form state updates - Generate random field names and values, verify state updates
- Property 2: Email validation - Generate random strings (valid and invalid), verify validation
- Property 3: Line item total - Generate random quantities and rates, verify Q × R
- Property 4: Adding items - Generate random initial item counts, verify N + 1
- Property 5: Removing items - Generate random item counts > 1, verify N - 1
- Property 6: Subtotal - Generate random arrays of line items, verify sum
- Property 7: Tax calculation - Generate random subtotals and rates, verify S × (T/100)
- Property 8: Final total - Generate random subtotals and tax amounts, verify S + T
- Property 9: Calculation cascade - Generate random line item changes, verify all calculations update correctly
- Property 10: Currency symbols - Test all currency options, verify correct symbols appear
- Property 11: Invoice number - Generate random invoice numbers, verify storage
- Property 12: PDF content - Generate random invoice data, verify all data in PDF
- Property 13: PDF filename - Generate random invoice numbers and dates, verify filename format
- Property 14: Layout adaptation - Test viewport changes, verify no reload and data persistence
- Property 15: Session persistence - Generate random data and interactions, verify no data loss

**Integration Testing**
- Test complete invoice creation flow from empty form to PDF generation
- Test multiple line items with different values
- Test switching between currencies updates all displays
- Test form validation prevents invalid submissions

### Testing Tools
- **Test Framework**: Vitest (fast, modern, works well with Next.js)
- **Property Testing**: fast-check
- **Component Testing**: React Testing Library
- **PDF Testing**: Verify PDF structure and content using @react-pdf/renderer test utilities

## Implementation Notes

### PDF Generation with @react-pdf/renderer

The library provides React components for PDF creation:
- `<Document>`, `<Page>`, `<View>`, `<Text>` for structure
- StyleSheet API for styling (similar to React Native)
- Automatic pagination and layout
- Client-side rendering with `pdf()` function

Example structure:
```typescript
import { Document, Page, Text, View, StyleSheet, pdf } from '@react-pdf/renderer';

const InvoicePDF = ({ data }: { data: InvoiceData }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text>{data.freelancer.businessName}</Text>
      </View>
      {/* Additional sections */}
    </Page>
  </Document>
);

// Generate and download
const blob = await pdf(<InvoicePDF data={invoiceData} />).toBlob();
const url = URL.createObjectURL(blob);
const link = document.createElement('a');
link.href = url;
link.download = `invoice-${invoiceNumber}.pdf`;
link.click();
```

### State Management Pattern

Use a single state object with immutable updates:
```typescript
// Update nested state immutably
const updateFreelancer = (updates: Partial<FreelancerDetails>) => {
  setInvoiceData(prev => ({
    ...prev,
    freelancer: { ...prev.freelancer, ...updates }
  }));
};

// Trigger recalculation after state updates
useEffect(() => {
  setInvoiceData(prev => recalculateInvoice(prev));
}, [invoiceData.lineItems, invoiceData.tax]);
```

### Performance Optimizations

- Debounce recalculations on rapid input changes (100ms delay)
- Memoize calculation functions with useMemo
- Use React.memo for pure display components
- Lazy load PDF generation library (dynamic import)

### Responsive Design Breakpoints

- Mobile: < 768px (single column)
- Desktop: ≥ 768px (two columns)
- Use Tailwind's responsive prefixes: `md:grid-cols-2`

### Accessibility Considerations

- All form inputs must have associated labels
- Use semantic HTML elements
- Ensure keyboard navigation works for all interactive elements
- Provide ARIA labels for icon buttons
- Maintain sufficient color contrast (WCAG AA)
