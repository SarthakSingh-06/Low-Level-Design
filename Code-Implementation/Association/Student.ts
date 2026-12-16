import { Teacher } from "./Teacher";

class Student {
    private readonly name: string;
    private readonly teachers: Teacher[] = []; // A student KNOWS many teachers

    constructor(name: string) {
        this.name = name;
    }

    // Called by Teacher.addStudent() to complete the two-way link
    public addTeacher(teacher: Teacher): void {
        this.teachers.push(teacher);
    }

    public printTeachers(): void {
        let output = `${this.name} learns from: `;

        for (const teacher of this.teachers) {
            output += `${teacher.getName()}, `;
        }
        console.log(output);
    }

    public getName(): string {
        return this.name;
    }
};

export { Student };
