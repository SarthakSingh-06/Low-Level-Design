# Association ("Knows")

When two classes know about each other and work together, but neither owns the other. Both are created separately and can live on their own.

```text
           *           *
┌─────────┐             ┌─────────┐
│ Teacher │<───────────>│ Student │
└─────────┘             └─────────┘
```
1. The line has arrows on both ends `:` Bi-directional  
   Student knows Teachers, and Teacher knows Students
2. `*` on both ends `:` many-to-many

### TypeScript Implementation

#### Teacher Class (Teacher.ts)
```typescript
import { Student } from "./Student";

class Teacher {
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

export { Teacher };
```

#### Student Class (Student.ts)
```typescript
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
```

#### Main Script (main.ts)
```typescript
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
```

#### Expected Output
```text
Hitesh Choudhary teaches: Sarthak, Krish, 
Piyush Garg teaches: Sarthak, Krish, 
Sarthak learns from: Hitesh Choudhary, Piyush Garg, 
Krish learns from: Hitesh Choudhary, Piyush Garg
```
