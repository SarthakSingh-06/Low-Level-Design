// Only what EVERY bird can really do
export abstract class Bird {
    protected readonly name: string

    constructor(name: string) {
        this.name = name;
    }

    public eat(): void {
        console.log(`${this.name} is eating`);
    }
};
