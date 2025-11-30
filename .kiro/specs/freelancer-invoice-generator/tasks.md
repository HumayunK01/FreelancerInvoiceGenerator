# Implementation Plan

- [-] 1. Initialize Next.js project and install dependencies



  - Create Next.js 14+ project with App Router and TypeScript
  - Install shadcn/ui and configure Tailwind CSS
  - Install @react-pdf/renderer for PDF generation
  - Install fast-check for property-based testing
  - Install Vitest and React Testing Library for testing
  - Configure TypeScript with strict mode
  - Set up project structure: /app/invoice, /components, /lib directories
  - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5, 9.6_

- [ ] 2. Create core data types and utility functions
  - Define TypeScript interfaces in lib/invoice-types.ts for FreelancerDetails, ClientDetails, InvoiceMetadata, LineItem, TaxConfig, InvoiceCalculations, and InvoiceData
  - Implement calculation functions in lib/invoice-calculations.ts: calculateLineItemTotal, calculateSubtotal, calculateTaxAmount, calculateFinalTotal, recalculateInvoice
  - Implement validation functions: validateEmail, validateNumeric, validateDateRange
  - Implement utility functions: generateInvoiceNumber, formatCurrency, generateId
  - _Requirements: 1.4, 2.4, 4.3, 4.7, 5.3, 5.6_

- [ ] 2.1 Write property test for line item total calculation
  - **Property 3: Line item total calculation**
  - **Validates: Requirements 4.3**

- [ ] 2.2 Write property test for subtotal calculation
  - **Property 6: Subtotal calculation**
  - **Validates: Requirements 4.7**

- [ ] 2.3 Write property test for tax amount calculation
  - **Property 7: Tax amount calculation**
  - **Validates: Requirements 5.3, 5.4**

- [ ] 2.4 Write property test for final total calculation
  - **Property 8: Final total calculation**
  - **Validates: Requirements 5.6**

- [ ] 2.5 Write property test for email validation
  - **Property 2: Email validation**
  - **Validates: Requirements 1.4, 2.4**

- [ ] 2.6 Write unit tests for calculation edge cases
  - Test calculateSubtotal with empty array returns 0
  - Test calculateTaxAmount with 0% rate returns 0
  - Test email validation with specific valid and invalid examples
  - _Requirements: 1.4, 2.4, 4.7, 5.3_

- [ ] 3. Set up shadcn/ui components
  - Initialize shadcn/ui in the project
  - Add required components: Input, Button, Card, Select, Table, Label, Dialog
  - Configure component styling with Tailwind
  - _Requirements: 9.4, 9.5_

- [ ] 4. Create FreelancerForm component
  - Create components/invoice/FreelancerForm.tsx
  - Implement input fields for name, business name, email, phone, and address using shadcn Input components
  - Add email validation with inline error display
  - Implement onChange handler to emit updates to parent
  - Apply responsive styling with Tailwind
  - _Requirements: 1.1, 1.2, 1.3, 1.4_

- [ ] 4.1 Write property test for form state updates
  - **Property 1: Form state updates**
  - **Validates: Requirements 1.2, 1.3, 2.2, 2.3**

- [ ] 5. Create ClientForm component
  - Create components/invoice/ClientForm.tsx
  - Implement input fields for client name, company name, email, and address using shadcn Input components
  - Add email validation with inline error display
  - Implement onChange handler to emit updates to parent
  - Apply responsive styling with Tailwind
  - _Requirements: 2.1, 2.2, 2.3, 2.4_

- [ ] 6. Create InvoiceMetadata component
  - Create components/invoice/InvoiceMetadata.tsx
  - Implement invoice number input field (editable)
  - Implement date pickers for invoice date and due date using shadcn components
  - Implement currency selector dropdown with INR, USD, EUR options
  - Add date validation (due date >= invoice date)
  - Generate initial invoice number on component mount
  - Implement onChange handler to emit updates to parent
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

- [ ] 6.1 Write property test for invoice number editability
  - **Property 11: Invoice number editability**
  - **Validates: Requirements 3.3**

- [ ] 7. Create LineItemsTable component
  - Create components/invoice/LineItemsTable.tsx
  - Implement table with columns: Description, Quantity, Rate, Total, Actions using shadcn Table
  - Add input fields for description, quantity, and rate in each row
  - Calculate and display line item total automatically (quantity × rate)
  - Implement "Add Item" button to create new rows
  - Implement "Remove" button for each row (disabled when only one item remains)
  - Add numeric validation for quantity and rate fields
  - Implement onChange handler to emit updated items array
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6_

- [ ] 7.1 Write property test for adding line items
  - **Property 4: Adding line items increases count**
  - **Validates: Requirements 4.4**

- [ ] 7.2 Write property test for removing line items
  - **Property 5: Removing line items decreases count**
  - **Validates: Requirements 4.5**

- [ ] 7.3 Write unit test for last item removal prevention
  - Test that remove button is disabled when only one item exists
  - _Requirements: 4.6_

- [ ] 8. Create TaxCalculation component
  - Create components/invoice/TaxCalculation.tsx
  - Implement tax rate selector with options: 0%, 5%, 12%, 18% using shadcn Select
  - Implement optional custom tax rate input field
  - Display calculated tax amount based on subtotal
  - Implement onChange handler to emit tax configuration updates
  - Add validation for custom tax rate (0-100)
  - _Requirements: 5.1, 5.2, 5.3, 5.4_

- [ ] 9. Create InvoiceSummary component
  - Create components/invoice/InvoiceSummary.tsx
  - Display subtotal, tax amount, and final total using shadcn Card
  - Format currency values with appropriate symbols based on selected currency
  - Make component read-only (display only)
  - Apply clear visual hierarchy with Tailwind styling
  - _Requirements: 5.6, 3.6_

- [ ] 9.1 Write property test for currency symbol application
  - **Property 10: Currency symbol application**
  - **Validates: Requirements 3.6**

- [ ] 10. Implement main invoice page with state management
  - Create app/invoice/page.tsx as a client component
  - Initialize invoice state with default values
  - Integrate FreelancerForm, ClientForm, InvoiceMetadata, LineItemsTable, TaxCalculation, and InvoiceSummary components
  - Implement state update handlers for each form section
  - Add useEffect to trigger recalculation when line items or tax changes
  - Implement responsive two-column layout for desktop, single-column for mobile
  - Add debouncing for recalculations (100ms delay)
  - _Requirements: 1.2, 1.3, 1.5, 2.2, 2.3, 4.7, 5.5, 5.7, 7.1, 7.2, 7.5, 9.3, 9.6_

- [ ] 10.1 Write property test for calculation cascade
  - **Property 9: Calculation cascade**
  - **Validates: Requirements 5.7**

- [ ] 10.2 Write property test for session data persistence
  - **Property 15: Session data persistence**
  - **Validates: Requirements 1.5**

- [ ] 10.3 Write property test for responsive layout adaptation
  - **Property 14: Responsive layout adaptation**
  - **Validates: Requirements 7.5**

- [ ] 11. Create PDF document component
  - Create components/pdf/InvoicePDFDocument.tsx
  - Define PDF structure using @react-pdf/renderer components (Document, Page, View, Text)
  - Create professional invoice layout with header, freelancer details, client details, line items table, and totals
  - Define PDF styles in lib/pdf-styles.ts using StyleSheet.create
  - Ensure all invoice data is rendered in the PDF
  - Apply consistent formatting and spacing
  - _Requirements: 6.2, 6.3_

- [ ] 11.1 Write property test for PDF content completeness
  - **Property 12: PDF contains all invoice data**
  - **Validates: Requirements 6.2, 6.3**

- [ ] 12. Create GeneratePDFButton component
  - Create components/invoice/GeneratePDFButton.tsx
  - Implement sticky button at bottom of screen using Tailwind fixed positioning
  - Add click handler to generate PDF using @react-pdf/renderer pdf() function
  - Implement loading state during PDF generation
  - Generate PDF blob and trigger download with proper filename
  - Format filename using invoice number and date
  - Add error handling for PDF generation failures
  - Display error dialog if generation fails
  - Disable button if required fields are missing
  - _Requirements: 6.1, 6.2, 6.5, 6.6_

- [ ] 12.1 Write property test for PDF filename format
  - **Property 13: PDF filename format**
  - **Validates: Requirements 6.6**

- [ ] 12.2 Write unit test for PDF download trigger
  - Test that clicking button triggers download
  - Test that error handling displays appropriate message
  - _Requirements: 6.5_

- [ ] 13. Add input validation and error handling
  - Implement inline error messages for invalid email formats
  - Implement validation for numeric fields (quantity > 0, rate >= 0, tax 0-100)
  - Implement date validation (due date >= invoice date)
  - Add error dialog for missing required fields before PDF generation
  - Add error handling for PDF generation failures with user-friendly messages
  - Ensure validation prevents invalid data from being stored in state
  - _Requirements: 1.4, 2.4_

- [ ] 13.1 Write unit tests for validation error displays
  - Test email validation error messages
  - Test numeric validation error messages
  - Test date validation error messages
  - _Requirements: 1.4, 2.4_

- [ ] 14. Implement responsive design and mobile optimization
  - Verify two-column layout on desktop (>= 768px)
  - Verify single-column layout on mobile (< 768px)
  - Ensure all interactive elements have adequate touch targets (min 44x44px)
  - Test layout adaptation on viewport resize
  - Optimize form layout for mobile screens
  - Ensure sticky PDF button works on mobile
  - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_

- [ ] 15. Add performance optimizations
  - Implement debouncing for calculation triggers (100ms)
  - Add useMemo for expensive calculations
  - Add React.memo for pure display components
  - Implement dynamic import for PDF generation library
  - Verify bundle size is optimized
  - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5_

- [ ] 16. Final polish and accessibility
  - Add proper labels for all form inputs
  - Ensure keyboard navigation works for all interactive elements
  - Add ARIA labels for icon buttons
  - Verify color contrast meets WCAG AA standards
  - Test complete invoice creation flow
  - Test with different data combinations
  - Verify PDF output quality and formatting
  - _Requirements: 9.4_

- [ ] 16.1 Write integration test for complete invoice flow
  - Test full flow from empty form to PDF generation
  - Test multiple line items with different values
  - Test currency switching updates all displays
  - _Requirements: 1.1, 2.1, 3.1, 4.1, 5.1, 6.2_

- [ ] 17. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.
