import { Invoice } from "./Invoice";
import { InvoicePrinter } from "./InvoicePrinter";
import { InvoiceRepository } from "./InvoiceRepository";

const invoice = new Invoice("Sarthak", 1000, 2500, 7000);

new InvoicePrinter().print(invoice);
new InvoiceRepository().save(invoice);
