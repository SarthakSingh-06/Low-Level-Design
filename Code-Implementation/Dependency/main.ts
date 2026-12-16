import { Document } from "./Document";
import { Printer } from "./Printer";

const printer = new Printer();

// After each print() call, the printer has forgotten the document.
printer.print(new Document("Resume", "TypeScript Developer, 2 years"));
printer.print(new Document("Invoice", "Rs.4999 paid"));
