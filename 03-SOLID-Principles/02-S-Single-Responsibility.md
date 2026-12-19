# Single Responsibility

A class should have **ONE** reason to change. Bundle one responsibility per class; split it the moment a class starts juggling many.

## Bad Practice

```text
┌───────────────────────┐
│        Invoice        │
├───────────────────────┤
│ - items               │
│ - total               │
├───────────────────────┤
│ + calculateTotal()    │
│ + saveToDB()          │
│ + toPdf()             │
│ + emailTo(customer)   │
└───────────────────────┘
```

* Look at its four methods. `calculateTotal()` is business math, `saveToDB()` is the database, `toPdf()` is PDF layout, `emailTo()` is delivery. Four methods, and they touch four completely unrelated concerns.

* That is `FOUR` reasons to change: tax rules, DB schema, PDF layout, email template, each owned by a different team. Touch one and you risk the others, because they all live in one body. That is the `Single Responsibility` violation.

### Invoice Class (Invoice.ts)
```typescript
// ONE class doing THREE jobs: calculate, print, save
class Invoice {
    private readonly customer: string;
    private readonly prices: number[];

    constructor(customer: string, ...prices: number[]) {
        this.customer = customer;
        this.prices = prices;
    }

    // Job 1: business logic
    public calculateTotal(): number {
        const total = this.prices.reduce((sum, p) => sum + p, 0);
        return total * 1.18; // add 18% GST
    }

    // Job 2: printing
    public print(): void {
        console.log(`Invoice for ${this.customer}: Rs.${this.calculateTotal()}`);
    }

    // Job 3: saving
    public saveToDB(): void {
        console.log(`Saving invoice of ${this.customer} to invoices database`);
    }
};

export { Invoice };
```

### Main Script (index.ts)
```typescript
import { Invoice } from "./Invoice";

const inv = new Invoice("Sarthak", 1000, 2500, 7000);

inv.print();
inv.saveToDB();
```

### Expected Output
```text
Invoice for Sarthak: Rs.12390
Saving invoice of Sarthak to invoices database
```

## *Refactor*

* `Invoice` keeps only what is genuinely its own, the business math, `calculateTotal()`. The database, the PDF, the email all move out.
* Persistence becomes `InvoiceRepo` with `save(inv)`. The only reason it ever changes is the database, schema, queries, storage. Nothing else.
* Layout becomes `InvoicePrinter` with `toPdf(inv)`. Redesign the PDF all you want, the tax math and the database never even notice.
* Delivery becomes `InvoiceMailer` with `email(inv)`. A thin coordinator wires the four together: build the Invoice, repo.save it, printer.toPdf it, mailer.email it. Each class has exactly one reason to change, so changes stay isolated.

## Good Practice

```text
┌─────────────────────┐  ┌─────────────────────┐  ┌─────────────────────┐  ┌─────────────────────┐
│       Invoice       │  │     InvoiceRepo     │  │    InvoicePrinter   │  │    InvoiceMailer    │
├─────────────────────┤  ├─────────────────────┤  ├─────────────────────┤  ├─────────────────────┤
│ + calculateTotal()  │  │ + save(inv)         │  │ + toPdf(inv)        │  │ + email(inv)        │
└─────────────────────┘  └─────────────────────┘  └─────────────────────┘  └─────────────────────┘
```

### Invoice Class (Invoice.ts)
```typescript
// Job: hold invoice data and calculate the total. Nothing else.
export class Invoice {
    private readonly customer: string;
    private readonly prices: number[];

    constructor(customer: string, ...prices: number[]) {
        this.customer = customer;
        this.prices = prices;
    }

    public calculateTotal(): number {
        const total = this.prices.reduce((sum, p) => sum + p, 0);
        return total * 1.18; // add 18% GST
    }

    public getCustomer(): string {
        return this.customer;
    }
};
```

### InvoicePrinter (InvoicePrinter.ts)
```typescript
import { Invoice } from "./Invoice";

// Job: show an invoice. Change this only if the print format changes.
export class InvoicePrinter {
    public print(invoice: Invoice): void {
        console.log(`Invoice for ${invoice.getCustomer()}: Rs.${invoice.calculateTotal()}`);
    }
};
```

### InvoiceRepository (InvoiceRepository.ts)
```typescript
import { Invoice } from "./Invoice";

// Job: store an invoice. Change this only if the storage changes (file, DB, cloud).
export class InvoiceRepository {
    public save(invoice: Invoice): void {
        console.log(`Saving invoice of ${invoice.getCustomer()} to invoices database`);
    }
};
```

### Main Script (index.ts)
```typescript
import { Invoice } from "./Invoice";
import { InvoicePrinter } from "./InvoicePrinter";
import { InvoiceRepository } from "./InvoiceRepository";

const invoice = new Invoice("Sarthak", 1000, 2500, 7000);

new InvoicePrinter().print(invoice);
new InvoiceRepository().save(invoice);
```

### Expected Output
```text
Invoice for Sarthak: Rs.12390
Saving invoice of Sarthak to invoices database
```
