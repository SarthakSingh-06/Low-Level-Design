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
