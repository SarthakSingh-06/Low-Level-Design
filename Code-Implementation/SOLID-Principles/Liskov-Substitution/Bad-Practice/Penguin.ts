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
