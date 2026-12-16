import { House } from "./House";

let house: House | null = new House(
    "Lucknow",
    "Kitchen",
    "Bedroom",
    "Hall",
);

house.printRooms();

// house.getRooms().push(new Room("Garage"));
// TypeScript error: Cannot modify a readonly array.

house = null;

// The house reference is removed.
// Its rooms become eligible for garbage collection
// if no other references to them exist.

console.log("House demolished. Its rooms are gone with it.");
