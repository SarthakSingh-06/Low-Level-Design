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
