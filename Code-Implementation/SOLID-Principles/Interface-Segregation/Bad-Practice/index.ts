import type { Worker } from "./Worker";
import { HumanWorker } from "./HumanWorker";
import { RobotWorker } from "./RobotWorker";

const workers: Worker[] = [new HumanWorker(), new RobotWorker()];

for (const worker of workers) {
    worker.work();
    worker.eat();   // crashes on RobotWorker
    worker.sleep(); // crashes on RobotWorker
}
