import { Invoice } from "./Invoice";

// Job: store an invoice. Change this only if the storage changes (file, DB, cloud).
export class InvoiceRepository {
    public save(invoice: Invoice): void {
        console.log(`Saving invoice of ${invoice.getCustomer()} to invoices database`);
    }
};
