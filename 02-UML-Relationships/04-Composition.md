# Composition ("owns" or "has-a", strong)

A whole owns its parts completely. The parts are created by the whole, not shared with anyone else, and die when the whole dies.

```text
         1           1..*
┌───────┐                ┌──────┐
│ House │◆───────────────│ Room │
└───────┘                └──────┘
```

1. Filled diamond is on the whole (`House`) side.
2. One `House` owns many `Rooms`, and they live and die together.

### TypeScript Implementation

#### Room Class (Room.ts)
```typescript
class Room {
    private readonly name: string;

    constructor(name: string) {
        this.name = name;
    }

    public getName(): string {
        return this.name;
    }
};

export { Room };
```

#### House Class (House.ts)
```typescript
import { Room } from "./Room";

class House {
    private readonly address: string;
    private readonly rooms: Room[] = []; // House OWNS its rooms (strong)

    constructor(address: string, ...roomNames: string[]) {
        this.address = address;

        // Rooms are created INSIDE the house. Nobody outside made them.
        for (const roomName of roomNames) {
            this.rooms.push(new Room(roomName));
        }
    }

    public printRooms(): void {
        let output = `House at ${this.address} has: `;

        for (const room of this.rooms) {
            output += `${room.getName()} `;
        }
        console.log(output);
    }

    // Others can LOOK at the rooms, but can't add or remove them
    public getRooms(): readonly Room[] {
        return Object.freeze([...this.rooms]);
    }
};

export { House };
```

#### Main Script (main.ts)
```typescript
import { House } from "./House";

let house: House | null = new House(
    "Lucknow",
    "Kitchen",
    "Bedroom",
    "Hall"
);

house.printRooms();

// house.getRooms().push(new Room("Garage"));
// TypeScript error: Cannot modify a readonly array.

house = null;

// The house reference is removed.
// Its rooms become eligible for garbage collection
// if no other references to them exist.

console.log("House demolished. Its rooms are gone with it.");
```

#### Expected Output
```text
House at Lucknow has: Kitchen Bedroom Hall 
House demolished. Its rooms are gone with it
```
