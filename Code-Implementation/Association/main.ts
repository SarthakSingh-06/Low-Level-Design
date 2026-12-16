import { Student } from "./Student";
import { Teacher } from "./Teacher";

const hitesh = new Teacher("Hitesh Choudhary");
const piyush = new Teacher("Piyush Garg");

const sarthak = new Student("Sarthak");
const krish = new Student("Krish");

hitesh.addStudent(sarthak);
hitesh.addStudent(krish);
piyush.addStudent(sarthak);
piyush.addStudent(krish);

hitesh.printStudents();
piyush.printStudents();

sarthak.printTeachers();
krish.printTeachers();
