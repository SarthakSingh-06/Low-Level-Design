import { Document } from "./Document";

class Printer {
    // No Document field here! The printer does NOT keep the document.
    // Printer DEPENDS ON Document: it only uses it inside this one method

    public print(doc: Document): void {
        console.log(`Printing '${doc.getTitle()}': ${doc.getContent()}`);
    }
};

export { Printer };
