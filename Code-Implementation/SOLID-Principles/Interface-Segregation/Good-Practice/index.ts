import type { Workable } from "./Workable";
import { HumanWorker } from "./HumanWorker";
import { RobotWorker } from "./RobotWorker";

const human = new HumanWorker();
const robot = new RobotWorker();

// Every Workable can work: safe for both humans and robots
const workers: Workable[] = [human, robot];
for (const worker of workers) {
    worker.work();
}

// Only classes that implement Eatable / Sleepable expose these methods
human.eat();
human.sleep();
