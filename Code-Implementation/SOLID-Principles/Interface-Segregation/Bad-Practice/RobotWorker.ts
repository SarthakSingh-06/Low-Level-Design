import type { Worker } from "./Worker";

// Forced to implement eat() and sleep() even though robots do neither
export class RobotWorker implements Worker {
    public work(): void {
        console.log("Robot is working");
    }

    public eat(): void {
        throw new Error("Robots don't eat!");
    }

    public sleep(): void {
        throw new Error("Robots don't sleep!");
    }
};
