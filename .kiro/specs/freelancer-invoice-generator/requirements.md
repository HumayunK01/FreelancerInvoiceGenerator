# Requirements Document

## Introduction

The Freelancer Invoice Generator is a client-side web application that enables freelancers to create professional invoices and export them as PDF documents. Built with Next.js 14+ (App Router), Tailwind CSS, and shadcn/ui, the system operates entirely in the browser without requiring backend services or databases. The application provides a streamlined interface for entering freelancer details, client information, line items, and tax calculations, then generates a pixel-perfect PDF invoice.

## Glossary

- **Invoice Generator**: The web application system that creates invoices
- **Freelancer**: The user of the system who is creating an invoice for their services
- **Client**: The recipient of the invoice; the party being billed
- **Line Item**: A single row in an invoice representing a service or product with description, quantity, rate, and calculated total
- **Tax Rate**: The percentage applied to the subtotal to calculate tax amount (e.g., GST)
- **Subtotal**: The sum of all line item totals before tax
- **Final Total**: The amount due after adding tax to the subtotal
- **PDF Export**: The process of converting the invoice data into a downloadable PDF document

## Requirements

### Requirement 1

**User Story:** As a freelancer, I want to enter my business details into the invoice form, so that my contact information appears on generated invoices.

#### Acceptance Criteria

1. WHEN the Invoice Generator loads THEN the system SHALL display input fields for freelancer name, business name, email, phone, and address
2. WHEN a freelancer enters text into any freelancer detail field THEN the system SHALL store the value in application state
3. WHEN a freelancer updates a previously entered field THEN the system SHALL update the stored value immediately
4. THE Invoice Generator SHALL validate that email fields contain properly formatted email addresses
5. THE Invoice Generator SHALL persist all entered data during the current session

### Requirement 2

**User Story:** As a freelancer, I want to enter client details into the invoice form, so that the recipient's information appears on the invoice.

#### Acceptance Criteria

1. WHEN the Invoice Generator loads THEN the system SHALL display input fields for client name, company name, email, and address
2. WHEN a freelancer enters text into any client detail field THEN the system SHALL store the value in application state
3. WHEN a freelancer updates a previously entered client field THEN the system SHALL update the stored value immediately
4. THE Invoice Generator SHALL validate that client email fields contain properly formatted email addresses

### Requirement 3

**User Story:** As a freelancer, I want to set invoice metadata including invoice number, dates, and currency, so that each invoice has proper identification and context.

#### Acceptance Criteria

1. WHEN the Invoice Generator loads THEN the system SHALL auto-generate a unique invoice number
2. WHEN the Invoice Generator loads THEN the system SHALL set the invoice date to the current date
3. THE Invoice Generator SHALL allow the freelancer to edit the auto-generated invoice number
4. THE Invoice Generator SHALL provide a date picker for selecting invoice date and due date
5. THE Invoice Generator SHALL provide a currency selector with options for INR, USD, and EUR
6. WHEN a freelancer selects a currency THEN the system SHALL apply that currency symbol to all monetary displays

### Requirement 4

**User Story:** As a freelancer, I want to add multiple line items with descriptions, quantities, and rates, so that I can itemize the services or products being billed.

#### Acceptance Criteria

1. WHEN the Invoice Generator loads THEN the system SHALL display at least one empty line item row
2. THE Invoice Generator SHALL provide input fields for description, quantity, and rate for each line item
3. WHEN a freelancer enters quantity and rate values THEN the system SHALL calculate and display the line item total automatically
4. WHEN a freelancer clicks an "Add Item" button THEN the system SHALL create a new empty line item row
5. WHEN a freelancer clicks a "Remove" button on a line item THEN the system SHALL delete that line item from the list
6. THE Invoice Generator SHALL prevent removal of the last remaining line item
7. WHEN line item values change THEN the system SHALL recalculate the subtotal immediately

### Requirement 5

**User Story:** As a freelancer, I want to apply tax or GST to my invoice, so that the correct tax amount is calculated and displayed.

#### Acceptance Criteria

1. THE Invoice Generator SHALL provide a tax rate selector with options for 0%, 5%, 12%, and 18%
2. THE Invoice Generator SHALL provide an optional custom tax rate input field
3. WHEN a freelancer selects a tax rate THEN the system SHALL calculate the tax amount based on the subtotal
4. WHEN a freelancer enters a custom tax rate THEN the system SHALL use that rate for tax calculation
5. WHEN the subtotal changes THEN the system SHALL recalculate the tax amount automatically
6. THE Invoice Generator SHALL calculate and display the final total as subtotal plus tax amount
7. WHEN any line item or tax value changes THEN the system SHALL update subtotal, tax amount, and final total immediately

### Requirement 6

**User Story:** As a freelancer, I want to generate a professional PDF invoice from my entered data, so that I can send it to clients or save it for records.

#### Acceptance Criteria

1. THE Invoice Generator SHALL display a "Generate PDF" button that remains accessible while scrolling
2. WHEN a freelancer clicks the "Generate PDF" button THEN the system SHALL create a PDF document containing all invoice data
3. THE Invoice Generator SHALL format the PDF with a clean, professional layout including all freelancer details, client details, line items, and totals
4. THE Invoice Generator SHALL generate the PDF entirely on the client side without server requests
5. WHEN the PDF is generated THEN the system SHALL trigger a download of the PDF file to the user's device
6. THE Invoice Generator SHALL name the PDF file using the invoice number and date
7. THE Invoice Generator SHALL ensure consistent formatting and spacing in the generated PDF across different browsers

### Requirement 7

**User Story:** As a freelancer using various devices, I want the invoice generator to work seamlessly on desktop and mobile, so that I can create invoices from any device.

#### Acceptance Criteria

1. WHEN the Invoice Generator is viewed on desktop screens THEN the system SHALL display a two-column layout with form and preview sections
2. WHEN the Invoice Generator is viewed on mobile screens THEN the system SHALL display a single-column layout with stacked sections
3. THE Invoice Generator SHALL ensure all interactive elements are touch-friendly on mobile devices
4. THE Invoice Generator SHALL maintain readability and usability across screen sizes from 320px to 1920px width
5. WHEN the viewport size changes THEN the system SHALL adapt the layout responsively without page reload

### Requirement 8

**User Story:** As a freelancer, I want the application to load quickly and perform smoothly, so that I can create invoices efficiently without delays.

#### Acceptance Criteria

1. THE Invoice Generator SHALL load the initial page in under 3 seconds on standard broadband connections
2. WHEN a freelancer interacts with form fields THEN the system SHALL respond to input changes within 100 milliseconds
3. THE Invoice Generator SHALL recalculate totals within 50 milliseconds of value changes
4. THE Invoice Generator SHALL generate PDF documents within 5 seconds for invoices with up to 20 line items
5. THE Invoice Generator SHALL include only necessary dependencies to minimize bundle size

### Requirement 9

**User Story:** As a developer maintaining this application, I want clean, well-structured code following TypeScript best practices, so that the codebase is maintainable and extensible.

#### Acceptance Criteria

1. THE Invoice Generator SHALL use TypeScript with strict type checking enabled
2. THE Invoice Generator SHALL organize components in a modular structure under a components directory
3. THE Invoice Generator SHALL implement the main invoice page at /app/invoice/page.tsx
4. THE Invoice Generator SHALL use shadcn/ui components for all UI elements including Input, Button, Card, Select, Table, and Dialog
5. THE Invoice Generator SHALL apply Tailwind CSS for all styling without custom CSS files
6. THE Invoice Generator SHALL manage state using React hooks (useState or useReducer)
7. THE Invoice Generator SHALL include comments only where technical complexity requires explanation
