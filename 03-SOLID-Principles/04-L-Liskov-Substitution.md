# Liskov Substitution

A subclass must be usable `ANYWHERE` its parent is, without surprising the caller. `If substituting it breaks behaviour, the inheritance is a lie`.

> **If B is a child of A, you must be able to use B anywhere A is used, without breaking anything.**

## Bad Practice

```text
            ┌─────────────────────────┐
            │          Bird           │
            ├─────────────────────────┤
            │ # name: string          │
            ├─────────────────────────┤
            │ + fly(): void           │
            └────────────-────────────┘
                         △
                         │ (extends)
          ┌──────────────┴──────────────┐
          │                             │
┌──────────────────┐          ┌───────────────────────────┐
│     Sparrow      │          │          Penguin          │
├──────────────────┤          ├───────────────────────────┤
└──────────────────┘          │ + fly(): void             │
                              │   // throws Error!        │
                              └───────────────────────────┘
```

### Bird Class (Bird.ts)
```typescript
export class Bird {
    protected readonly name: string

    constructor(name: string) {
        this.name = name;
    }

    // The parent PROMISES: every bird can fly
    public fly(): void {
        console.log(`${this.name} is flying`);
    }
};
```

### Sparrow Class (Sparrow.ts)
```typescript
import { Bird } from "./Bird";

export class Sparrow extends Bird {
    constructor() {
        super("Sparrow");
    }
};
```

### Penguin Class (Penguin.ts)
```typescript
import { Bird } from "./Bird";

export class Penguin extends Bird {
    constructor() {
        super("Penguin");
    }

    // The child BREAKS the parent's promise
    public override fly(): void {
        throw new Error("Penguins can't fly!");
    }
};
```

### Main Script (index.ts)
```typescript
import { Bird } from "./Bird";
import { Sparrow } from "./Sparrow";
import { Penguin } from "./Penguin";

const birds: Bird[] = [new Sparrow(), new Penguin()];

// This code trusts the parent's promise: "every Bird can fly()"
for (const bird of birds) {
    bird.fly(); // crashes on Penguin
};
```

### Expected Output
```text
Sparrow is flying
error: Penguins can't fly!
    at fly (E:\Low-Level-Design\Code-Implementation\SOLID-Principles\Liskov-Substitution\Bad-Practice\Penguin.ts:10:19)
    at E:\Low-Level-Design\Code-Implementation\SOLID-Principles\Liskov-Substitution\Bad-Practice\index.ts:9:10
```

> A penguin is a bird in real life, so `Penguin extends Bird` looked right. But `Bird` promised "every bird can fly", and `Penguin` broke that promise. Code written for `Bird` crashes when it gets a `Penguin`.

> Fix the promise, not the penguin. `Bird` should only promise what every bird can do. Flying goes into a separate `FlyingBird`.

## Good Practice

```text
            ┌─────────────────────────┐
            │      <<abstract>>       │
            │          Bird           │
            ├─────────────────────────┤
            │ # name: string          │
            ├─────────────────────────┤
            │ + eat(): void           │
            └────────────┬────────────┘
                         △
                         │ (extends)
          ┌──────────────┴──────────────┐
          │                             │
┌───────────────────┐         ┌───────────────────┐
│   <<abstract>>    │         │      Penguin      │
│    FlyingBird     │         ├───────────────────┤
├───────────────────┤         │ + swim(): void    │
│ + fly(): void     │         └───────────────────┘
└─────────┬─────────┘
          △
          │ (extends)
┌───────────────────┐
│      Sparrow      │
├───────────────────┤
└───────────────────┘
```

### Bird Class (Bird.ts)
```typescript
// Only what EVERY bird can really do
export abstract class Bird {
    protected readonly name: string

    constructor(name: string) {
        this.name = name;
    }

    public eat(): void {
        console.log(`${this.name} is eating`);
    }
};
```

### FlyingBird Class (FlyingBird.ts)
```typescript
import { Bird } from "./Bird";

// Only birds that can REALLY fly come here
export abstract class FlyingBird extends Bird {
    constructor(name: string) {
        super(name);
    }

    public fly(): void {
        console.log(`${this.name} is flying`);
    }
};
```

### Sparrow Class (Sparrow.ts)
```typescript
import { FlyingBird } from "./FlyingBird";

export class Sparrow extends FlyingBird {
    constructor() {
        super("Sparrow");
    }
};
```

### Penguin Class (Penguin.ts)
```typescript
import { Bird } from "./Bird";

// A penguin IS a bird, but NOT a flying bird. No broken promise.
export class Penguin extends Bird {
    constructor() {
        super("Penguin");
    }

    public swim(): void {
        console.log(`${this.name} is swimming`);
    }
};
```

### Main Script (index.ts)
```typescript
import type { Bird } from "./Bird";
import type { FlyingBird } from "./FlyingBird";
import { Penguin } from "./Penguin";
import { Sparrow } from "./Sparrow";

const sparrow = new Sparrow();
const penguin = new Penguin();

// Every Bird can eat: safe for ALL birds
const birds: Bird[] = [sparrow, penguin];
for (const bird of birds) {
  bird.eat();
}

// Only FlyingBirds go in this list. TypeScript won't even let you add a Penguin.
const flyers: FlyingBird[] = [sparrow];
for (const bird of flyers) {
  bird.fly();
}

penguin.swim();
```

### Expected Output
```text
Sparrow is eating
Penguin is eating
Sparrow is flying
Penguin is swimming
```
