# Dependency ("uses for a moment")

Class `A` uses class `B` only for a short time, usually inside one method. `A does not keep B as a field.`

```text
┌─────────┐     uses      ┌──────────┐
│ Printer │ - - - - - - ->│ Document │
└─────────┘               └──────────┘
```

### TypeScript Implementation

#### Document Class (Document.ts)
```typescript
class Document {
    private readonly title: string;
    private readonly content: string;

    constructor(title: string, content: string) {
        this.title = title;
        this.content = content;
    }

    public getTitle(): string {
        return this.title;
    }

    public getContent(): string {
        return this.content;
    }
};

export { Document };
```

#### Printer Class (Printer.ts)
```typescript
import { Document } from "./Document";

class Printer {
    // No Document field here! The printer does NOT keep the document.
    // Printer DEPENDS ON Document: it only uses it inside this one method

    public print(doc: Document): void {
        console.log(`Printing '${doc.getTitle()}': ${doc.getContent()}`);
    }
};

export { Printer };
```

#### Main Script (main.ts)
```typescript
import { Document } from "./Document";
import { Printer } from "./Printer";

const printer = new Printer();

// After each print() call, the printer has forgotten the document.
printer.print(new Document("Resume", "TypeScript Developer, 2 years"));
printer.print(new Document("Invoice", "Rs.4999 paid"));
```

#### Expected Output
```text
Printing 'Resume': TypeScript Developer, 2 years
Printing 'Invoice': Rs.4999 paid
```