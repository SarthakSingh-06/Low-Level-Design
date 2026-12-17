# Open / Closed

Add new features by adding code, not by editing old code.

> *Classes should be **OPEN** for extension, but **CLOSED** for modification.*

## Bad Practice

```text
┌───────────────────────────────────────────────────┐
│                NotificationService                │
├───────────────────────────────────────────────────┤
│ + send(channel: string, message: string): void    │
│   // grows with every new if-else branch          │
└───────────────────────────────────────────────────┘
```

### NotificationService Class (NotificationService.ts)
```typescript
export class NotificationService {

    // Every new channel = open this file and add another "else if"
    public send(channel: string, message: string): void {
        if (channel === "EMAIL") {
            console.log(`Email: ${message}`);
        } else if (channel === "SMS") {
            console.log(`SMS: ${message}`);
        } else if (channel === "WHATSAPP") {
            console.log(`WhatsApp: ${message}`);
        } else {
            console.log(`Unknown channel: ${channel}`);
        }
    }
};
```

### Main Script (index.ts)
```typescript
import { NotificationService } from "./NotificationService";

const service = new NotificationService();

service.send("EMAIL", "Order placed");
service.send("SMS", "Order placed");
service.send("WHATSAPP", "Order placed");
service.send("PUSH", "Order placed"); // not supported until we EDIT the class
```

### Expected Output
```text
Email: Order placed
SMS: Order placed
WhatsApp: Order placed
Unknown channel: PUSH
```

> To add **"PUSH"** we must open `NotificationService` and edit it. Every edit can break Email, SMS or WhatsApp, which were already working. And the `if-else` keeps growing forever.

## Good Practice

```text
┌───────────────────────────────────────┐        ┌─────────────────────────────┐
│          NotificationService          │  uses  │        <<interface>>        │
├───────────────────────────────────────┤- - - ->│     NotificationChannel     │
│ + broadcast(channels[], msg): void    │        ├─────────────────────────────┤
└───────────────────────────────────────┘        │ + send(msg: string): void   │
                                                 └──────────────-──────────────┘
                                                                △
                                                                ┆ (implements)
         ┌┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┬┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┬┄┄┄┄┄┄┄┄┄┄┴┄┄┄┄┄┄┄┄┄┄┐
         ┆                     ┆                     ┆                     ┆
┌─────────────────┐   ┌─────────────────┐   ┌─────────────────┐   ┌─────────────────┐
│  EmailChannel   │   │   SmsChannel    │   │ WhatsAppChannel │   │   PushChannel   │
├─────────────────┤   ├─────────────────┤   ├─────────────────┤   ├─────────────────┤
│ + send(msg)     │   │ + send(msg)     │   │ + send(msg)     │   │ + send(msg)     │
└─────────────────┘   └─────────────────┘   └─────────────────┘   └─────────────────┘
```

### NotificationChannel Interface (NotificationChannel.ts)
```typescript
// Job: hold invoice data and calculate the total. Nothing else.
// The extension point: any new channel just implements this

export interface NotificationChannel {
  send(message: string): void;
};
```

### EmailChannel (EmailChannel.ts)
```typescript
import type { NotificationChannel } from "./NotificationChannel";

export class EmailChannel implements NotificationChannel {
    public send(message: string): void {
        console.log(`Email: ${message}`);
    }
};
```

### SmsChannel (SmsChannel.ts)
```typescript
import type { NotificationChannel } from "./NotificationChannel";

export class SmsChannel implements NotificationChannel {
    public send(message: string): void {
        console.log(`SMS: ${message}`);
    }
};
```

### WhatsAppChannel (WhatsAppChannel.ts)
```typescript
import type { NotificationChannel } from "./NotificationChannel";

export class WhatsAppChannel implements NotificationChannel {
    public send(message: string): void {
        console.log(`WhatsApp: ${message}`);
    }
};
```

### PushChannel (PushChannel.ts)
```typescript
import type { NotificationChannel } from "./NotificationChannel";

// NEW feature added later. We only ADDED this file. No old file was edited.
export class PushChannel implements NotificationChannel {
    public send(message: string): void {
        console.log(`Push: ${message}`);
    }
};
```

### NotificationService (NotificationService.ts)
```typescript
import type { NotificationChannel } from "./NotificationChannel";

// CLOSED for modification: this class never changes when a channel is added
export class NotificationService {
    public broadcast(channels: NotificationChannel[], message: string): void {
        for (const channel of channels) {
            channel.send(message);
        }
    }
};
```

### Main Script (index.ts)
```typescript
import { NotificationService } from "./NotificationService";
import { EmailChannel } from "./EmailChannel";
import { SmsChannel } from "./SmsChannel";
import { WhatsAppChannel } from "./WhatsAppChannel";
import { PushChannel } from "./PushChannel";

const service = new NotificationService();

service.broadcast(
    [
        new EmailChannel(),
        new SmsChannel(),
        new WhatsAppChannel(),
        new PushChannel(),
    ],
    "Order placed"
);
```

### Expected Output
```text
Email: Order placed
SMS: Order placed
WhatsApp: Order placed
Push: Order placed
```
