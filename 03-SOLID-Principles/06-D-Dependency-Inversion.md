# Dependency Inversion

High-level policy shouldn’t depend on low-level details. Point BOTH at an abstraction, and watch the dependency arrow flip.

> **High-level classes should not depend on low-level classes. Both should depend on abstractions (interfaces)**

- **High-level** = business logic (`OrderService`: "place an order").
- **Low-level** = details (`MySqlDatabase`, `EmailSender`).
- The business logic should talk to an **interface** (`OrderRepository`, `Notifier`), and the details are **plugged in from outside**.

## Bad Practice

```text
          ┌────────────────────────────────────────────┐
          │                OrderService                │
          ├────────────────────────────────────────────┤
          │ - database: PostgreSQLDatabase             │
          │ - emailSender: EmailSender                 │
          ├────────────────────────────────────────────┤
          │ + placeOrder(order: string): void          │
          └───┬────────────────────────────────────┬───┘
              ◆ 1                                  ◆ 1
              │ creates & owns                     │ creates & owns
              │ (composition)                      │ (composition)
              │ 1                                  │ 1
              v                                    v
┌───────────────────────────┐        ┌───────────────────────────┐
│    PostgreSQLDatabase     │        │        EmailSender        │
├───────────────────────────┤        ├───────────────────────────┤
│ + save(order: string)     │        │ + send(message: string)   │
└───────────────────────────┘        └───────────────────────────┘
```

* **`◆───>` (Composition + Direction):** `OrderService` directly instantiates (`new`) and owns `PostgreSQLDatabase` and `EmailSender`—creating tight coupling to concrete low-level classes.
* **`1`...`1` (Multiplicity):** Each `OrderService` instance holds exactly one `PostgreSQLDatabase` and one `EmailSender`.

### PostgreSqlDatabase Class (PostgreSQLDatabase.ts)
```typescript
export class PostgreSqlDatabase {
    public save(order: string): void {
        console.log(`Saved '${order}' in PostgreSQL`);
    }
};
```

### EmailSender Class (EmailSender.ts)
```typescript
export class EmailSender {
    public send(message: string): void {
        console.log(`Email: ${message}`);
    }
};
```

### OrderService Class (OrderService.ts)
```typescript
import { EmailSender } from "./EmailSender";
import { PostgreSqlDatabase } from "./PostgreSqlDatabase";

// HIGH-level class (business logic) that creates LOW-level classes itself
export class OrderService {
    private readonly database = new PostgreSqlDatabase(); // stuck with PostgreSQL forever
    private readonly emailSender = new EmailSender(); // stuck with email forever

    public placeOrder(order: string): void {
        this.database.save(order);
        this.emailSender.send(`Your order '${order}' is placed`);
    }
};
```

### Main Script (index.ts)
```typescript
import { OrderService } from "./OrderService";

const service = new OrderService();
service.placeOrder("2 x Paneer Tikka");
// Want MongoDB? Want SMS? Want a fake DB for testing? You must EDIT OrderService.
```

### Expected Output
```text
Saved '2 x Paneer Tikka' in PostgreSQL
Email: Your order '2 x Paneer Tikka' is placed
```

`OrderService` uses `new MySqlDatabase()` and `new EmailSender()` **inside itself**. So:

- Switching to MongoDB or SMS means **editing** `OrderService` (this also breaks OCP).
- You can't **test** `OrderService` without a real MySQL database and real emails.

## Good Practice

```text
                          ┌───────────────────────────────────────────────────────────┐
                          │                       OrderService                        │
                          ├───────────────────────────────────────────────────────────┤
                          │ - repository: OrderRepository                             │
                          │ - notifier: Notifier                                      │
                          ├───────────────────────────────────────────────────────────┤
                          │ + constructor(repo: OrderRepository, notifier: Notifier)  │
                          │ + placeOrder(order: string): void                         │
                          └──┬─────────────────────────────────────────────────────┬──┘
                             ◇ *                                                   ◇ *
                             │ injected reference                                  │ injected reference
                             │ (aggregation)                                       │ (aggregation)
                             │ 1                                                   │ 1
                             v                                                     v
              ┌─────────────────────────────┐                      ┌───────────────────────────────┐
              │         «interface»         │                      │          «interface»          │
              │       OrderRepository       │                      │           Notifier            │
              ├─────────────────────────────┤                      ├───────────────────────────────┤
              │ + save(order: string): void │                      │ + send(message: string): void │
              └──────────────┬──────────────┘                      └───────────────┬───────────────┘
                             △                                                     △
                             ┆ (implements)                                        ┆ (implements)
              ┌┄┄┄┄┄┄┄┄┄┄┄┄┄┄┴┄┄┄┄┄┄┄┄┄┄┄┄┄┄┐                           ┌┄┄┄┄┄┄┄┄┄┄┴┄┄┄┄┄┄┄┄┄┄┐
              ┆                             ┆                           ┆                     ┆
┌─────────────┴─────────────┐  ┌────────────┴────────────┐     ┌────────┴────────┐   ┌────────┴────────┐
│ PostgreSqlOrderRepository │  │ InMemoryOrderRepository │     │  EmailNotifier  │   │   SmsNotifier   │
├───────────────────────────┤  ├─────────────────────────┤     ├─────────────────┤   ├─────────────────┤
│ + save(order)             │  │ - orders: string[]      │     │ + send(message) │   │ + send(message) │
└───────────────────────────┘  ├─────────────────────────┤     └─────────────────┘   └─────────────────┘
                               │ + save(order)           │
                               └─────────────────────────┘
```

> **Relationship between `OrderService` and `OrderRepository`:<br />Strictly speaking, in UML class diagrams it is closest to a directed Association (`───>`) — neither pure `Aggregation` nor pure `Dependency` — though you will see both `◇───` and `┄┄>` used depending on what someone is trying to emphasize.**

### OrderRepository and Notifier Interface (types.ts)
```typescript
// Abstraction: "something that can save an order"
export interface OrderRepository {
    save(order: string): void;
};

// Abstraction: "something that can send a message"
export interface Notifier {
    send(message: string): void;
};
```

### PostgreSqlOrderRepository Class (PostgreSqlOrderRepository.ts)
```typescript
import type { OrderRepository } from "./types";

export class PostgreSqlOrderRepository implements OrderRepository {
    public save(order: string): void {
        console.log(`Saved '${order}' in PostgreSQL`);
    }
};
```

### InMemoryOrderRepository Class (InMemoryOrderRepository.ts)
```typescript
import type { OrderRepository } from "./types";

// A fake database, great for testing. No real DB needed.
export class InMemoryOrderRepository implements OrderRepository {
    private readonly orders: string[] = [];

    public save(order: string): void {
        this.orders.push(order);
        console.log(`Saved '${order}' in memory (total: ${this.orders.length})`);
    }
};
```

### EmailNotifier Class (EmailNotifier.ts)
```typescript
import type { Notifier } from "./types";

export class EmailNotifier implements Notifier {
    public send(message: string): void {
        console.log(`Email: ${message}`);
    }
};
```

### SmsNotifier Class (SmsNotifier.ts)
```typescript
import type { Notifier } from "./types";

export class SmsNotifier implements Notifier {
    public send(message: string): void {
        console.log(`SMS: ${message}`);
    }
};
```

### OrderService Class (OrderService.ts)
```typescript
import type { Notifier, OrderRepository } from "./types";

// HIGH-level class depends only on ABSTRACTIONS (interfaces)
export class OrderService {
    private readonly repository: OrderRepository;
    private readonly notifier: Notifier;

    // The real objects are PLUGGED IN from outside (dependency injection)
    constructor(repository: OrderRepository, notifier: Notifier) {
        this.repository = repository;
        this.notifier = notifier;
    };

    public placeOrder(order: string): void {
        this.repository.save(order);
        this.notifier.send(`Your order '${order}' is placed`);
    }
};
```

### Main Script (index.ts)
```typescript
import { EmailNotifier } from "./EmailNotifier";
import { OrderService } from "./OrderService";
import { SmsNotifier } from "./SmsNotifier";
import { PostgreSqlOrderRepository } from "./PostgreSqlOrderRepository";
import { InMemoryOrderRepository } from "./InMemoryOrderRepository";

// Production setup: PostgreSQL + Email
const live = new OrderService(new PostgreSqlOrderRepository(), new EmailNotifier());
live.placeOrder("2 x Paneer Tikka");

// Testing setup: fake DB + SMS. OrderService was NOT changed at all.
const test = new OrderService(new InMemoryOrderRepository(), new SmsNotifier());
test.placeOrder("1 x Masala Dosa");
```

### Expected Output
```text
Saved '2 x Paneer Tikka' in PostgreSQL
Email: Your order '2 x Paneer Tikka' is placed
Saved '1 x Masala Dosa' in memory (total: 1)
SMS: Your order '1 x Masala Dosa' is placed
```
