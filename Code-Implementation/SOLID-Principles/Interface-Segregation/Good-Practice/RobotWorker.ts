import type { Workable } from "./Workable";

// Robots only work. No dummy eat() or sleep() methods needed.
export class RobotWorker implements Workable {
    public work(): void {
        console.log("Robot is working");
    }
};
