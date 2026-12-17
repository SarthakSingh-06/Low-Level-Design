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
