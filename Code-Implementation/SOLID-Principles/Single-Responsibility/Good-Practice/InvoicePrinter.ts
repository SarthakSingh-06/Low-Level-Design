import { Invoice } from "./Invoice";

// Job: show an invoice. Change this only if the print format changes.
export class InvoicePrinter {
    public print(invoice: Invoice): void {
        console.log(`Invoice for ${invoice.getCustomer()}: Rs.${invoice.calculateTotal()}`);
    }
};
