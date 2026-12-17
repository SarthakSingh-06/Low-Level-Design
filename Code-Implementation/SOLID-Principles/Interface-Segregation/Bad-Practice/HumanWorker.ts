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
