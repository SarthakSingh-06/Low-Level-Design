# Interface Segregation

No client should be forced to depend on methods it doesn’t use. Prefer many small, role-specific interfaces over one fat one.

> **Don't force a class to implement methods it doesn't use. Many small, specific interfaces are better than one general-purpose interface.**

## Bad Practice

```text
                ┌───────────────────┐
                │    «interface»    │
                │      Worker       │
                ├───────────────────┤
                │ + work()          │
                │ + eat()           │
                │ + sleep()         │
                └─────────┬─────────┘
                          △
                          ┆ (implements)
          ┌┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┴┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┐
┌───────────────────┐           ┌───────────────────┐
│    HumanWorker    │           │    RobotWorker    │
├───────────────────┤           ├───────────────────┤
│ + work()          │           │ + work()          │
│ + eat()           │           │ + eat()           │
│ + sleep()         │           │ + sleep()         │
└───────────────────┘           └───────────────────┘
```

> `RobotWorker` only needs `work()`, but the `Worker` interface forces it to implement `eat()` and `sleep()` too. That leaves us with dummy methods or runtime errors—a classic sign the interface is too fat.

### Worker Interface (Worker.ts)
```typescript
// Fat interface: forces every worker to implement methods they may not need
export interface Worker {
    work(): void;
    eat(): void;
    sleep(): void;
};
```

### HumanWorker Class (HumanWorker.ts)
```typescript
import type { Worker } from "./Worker";

export class HumanWorker implements Worker {
    public work(): void {
        console.log("Human is working");
    }

    public eat(): void {
        console.log("Human is eating");
    }

    public sleep(): void {
        console.log("Human is sleeping");
    }
};
```

### RobotWorker Class (RobotWorker.ts)
```typescript
import type { Worker } from "./Worker";

// Forced to implement eat() and sleep() even though robots do neither
export class RobotWorker implements Worker {
    public work(): void {
        console.log("Robot is working");
    }

    public eat(): void {
        throw new Error("Robots don't eat!");
    }

    public sleep(): void {
        throw new Error("Robots don't sleep!");
    }
};
```

### Main Script (index.ts)
```typescript
import type { Worker } from "./Worker";
import { HumanWorker } from "./HumanWorker";
import { RobotWorker } from "./RobotWorker";

const workers: Worker[] = [new HumanWorker(), new RobotWorker()];

for (const worker of workers) {
    worker.work();
    worker.eat();   // crashes on RobotWorker
    worker.sleep(); // crashes on RobotWorker
}
```

### Expected Output
```text
Human is working
Human is eating
Human is sleeping
Robot is working
error: Robots don't eat!
    at eat (RobotWorker.ts:10:15)
    at index.ts:9:12
```

## Good Practice

```text
┌───────────────────┐     ┌───────────────────┐     ┌───────────────────┐
│    «interface»    │     │    «interface»    │     │    «interface»    │
│     Workable      │     │      Eatable      │     │     Sleepable     │
├───────────────────┤     ├───────────────────┤     ├───────────────────┤
│ + work()          │     │ + eat()           │     │ + sleep()         │
└────┬─────────┬────┘     └─────────┬─────────┘     └─────────┬─────────┘
     △         △                    △                         △
     ┆         ┆ (implements)       ┆ (implements)            ┆ (implements)
     ┆         └┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┴┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┤
     ┆ (implements)                                           ┆
┌───────────────────┐                               ┌───────────────────┐
│    RobotWorker    │                               │    HumanWorker    │
└───────────────────┘                               └───────────────────┘
```

> By splitting `Worker` into `Workable`, `Eatable`, and `Sleepable`, each class only implements what it actually does. `RobotWorker` is no longer forced to lie about eating or sleeping.

### Workable Interface (Workable.ts)
```typescript
// Small, focused interface: only for things that can work
export interface Workable {
    work(): void;
};
```

### Eatable Interface (Eatable.ts)
```typescript
// Small, focused interface: only for things that can eat
export interface Eatable {
    eat(): void;
};
```

### Sleepable Interface (Sleepable.ts)
```typescript
// Small, focused interface: only for things that can sleep
export interface Sleepable {
    sleep(): void;
};
```

### HumanWorker Class (HumanWorker.ts)
```typescript
import type { Workable } from "./Workable";
import type { Eatable } from "./Eatable";
import type { Sleepable } from "./Sleepable";

// Humans do all three, so they implement all three interfaces
export class HumanWorker implements Workable, Eatable, Sleepable {
    public work(): void {
        console.log("Human is working");
    }

    public eat(): void {
        console.log("Human is eating");
    }

    public sleep(): void {
        console.log("Human is sleeping");
    }
};
```

### RobotWorker Class (RobotWorker.ts)
```typescript
import type { Workable } from "./Workable";

// Robots only work. No dummy eat() or sleep() methods needed.
export class RobotWorker implements Workable {
    public work(): void {
        console.log("Robot is working");
    }
};
```

### Main Script (index.ts)
```typescript
import type { Workable } from "./Workable";
import { HumanWorker } from "./HumanWorker";
import { RobotWorker } from "./RobotWorker";

const human = new HumanWorker();
const robot = new RobotWorker();

// Every Workable can work: safe for both humans and robots
const workers: Workable[] = [human, robot];
for (const worker of workers) {
    worker.work();
}

// Only classes that implement Eatable / Sleepable expose these methods
human.eat();
human.sleep();
```

### Expected Output
```text
Human is working
Robot is working
Human is eating
Human is sleeping
```
