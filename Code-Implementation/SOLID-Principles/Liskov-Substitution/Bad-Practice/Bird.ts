export class Bird {
    protected readonly name: string

    constructor(name: string) {
        this.name = name;
    }

    // The parent PROMISES: every bird can fly
    public fly(): void {
        console.log(`${this.name} is flying`);
    }
};
