class Document {
    private readonly title: string;
    private readonly content: string;

    constructor(title: string, content: string) {
        this.title = title;
        this.content = content;
    }

    public getTitle(): string {
        return this.title;
    }

    public getContent(): string {
        return this.content;
    }
};

export { Document };
