# Aggregation ("has-a", weak)

The whole has parts, but the parts can live without the whole. The parts are made outside and can be shared or moved to another whole.


```text
        1             *
┌──────┐               ┌────────┐
│ Team │◇──────────────│ Player │
└──────┘               └────────┘
```

1. Hollow diamond is on the whole (`Team`) side.
2. One `Team` has many `Players` (but does not own their life).

### TypeScript Implementation

#### Player Class (Player.ts)
```typescript
class Player {
    private readonly name: string;

    constructor(name: string) {
        this.name = name;
    }

    public getName(): string {
        return this.name;
    }
};

export { Player };
```

#### Team Class (Team.ts)
```typescript
import { Player } from "./Player";

class Team {
    private readonly name: string;
    private readonly players: Player[] = []; // Team HAS players (weak)

    constructor(name: string) {
        this.name = name;
    }

    // Players come from OUTSIDE. The team doesn't create them.
    public addPlayer(player: Player): void {
        this.players.push(player);
    }

    public disband(): void {
        console.log(`${this.name} is disbanded`);
        this.players.length = 0; // Team lets go of the players, but players still exist
    }

    public printPlayers(): void {
        let output = `${this.name} players: `;

        for (const player of this.players) {
            output += `${player.getName()} `;
        }
        console.log(output);
    }
};

export { Team };
```

#### Main Script (main.ts)
```typescript
import { Player } from "./Player";
import { Team } from "./Team";

const virat = new Player("Virat");
const rohit = new Player("Rohit");

let rcb: Team | null = new Team("RCB");

rcb.addPlayer(rohit);
rcb.addPlayer(virat);

rcb.printPlayers();

rcb.disband();
rcb = null;

const india = new Team("India");
india.addPlayer(rohit);
india.addPlayer(virat);

india.printPlayers();
```

#### Expected Output
```text
RCB players: Rohit Virat 
RCB is disbanded
India players: Rohit Virat
```
