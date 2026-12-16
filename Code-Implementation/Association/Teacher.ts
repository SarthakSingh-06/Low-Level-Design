import { Student } from "./Student";

export class Teacher {
    private readonly name: string;
    private readonly students: Array<Student> = []; // A teacher KNOWS many students

    constructor(name: string) {
        this.name = name;
    }

    // The student is created OUTSIDE and just linked here
    public addStudent(student: Student): void {
        this.students.push(student);
        student.addTeacher(this); // Two-way link: the student also knows this teacher
    }

    public printStudents(): void {
        let output = `${this.name} teaches: `;

        for (const student of this.students) {
            output += `${student.getName()}, `;
        }
        console.log(output);
    }

    public getName(): string {
        return this.name;
    }
};
