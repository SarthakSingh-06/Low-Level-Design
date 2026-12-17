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
