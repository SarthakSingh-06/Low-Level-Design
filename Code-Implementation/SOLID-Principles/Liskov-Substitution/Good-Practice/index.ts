import type { Bird } from "./Bird";
import type { FlyingBird } from "./FlyingBird";
import { Penguin } from "./Penguin";
import { Sparrow } from "./Sparrow";

const sparrow = new Sparrow();
const penguin = new Penguin();

// Every Bird can eat: safe for ALL birds
const birds: Bird[] = [sparrow, penguin];
for (const bird of birds) {
  bird.eat();
}

// Only FlyingBirds go in this list. TypeScript won't even let you add a Penguin.
const flyers: FlyingBird[] = [sparrow];
for (const bird of flyers) {
  bird.fly();
}

penguin.swim();
