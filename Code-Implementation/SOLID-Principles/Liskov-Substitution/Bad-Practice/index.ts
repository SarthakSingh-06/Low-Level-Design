import { Bird } from "./Bird";
import { Sparrow } from "./Sparrow";
import { Penguin } from "./Penguin";

const birds: Bird[] = [new Sparrow(), new Penguin()];

// This code trusts the parent's promise: "every Bird can fly()"
for (const bird of birds) {
    bird.fly(); // crashes on Penguin
};
