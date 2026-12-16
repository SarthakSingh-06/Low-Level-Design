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
