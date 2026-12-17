// Job: hold invoice data and calculate the total. Nothing else.
export class Invoice {
    private readonly customer: string;
    private readonly prices: number[];

    constructor(customer: string, ...prices: number[]) {
        this.customer = customer;
        this.prices = prices;
    }

    public calculateTotal(): number {
        const total = this.prices.reduce((sum, p) => sum + p, 0);
        return total * 1.18; // add 18% GST
    }

    public getCustomer(): string {
        return this.customer;
    }
};
