// ONE class doing THREE jobs: calculate, print, save
class Invoice {
    private readonly customer: string;
    private readonly prices: number[];

    constructor(customer: string, ...prices: number[]) {
        this.customer = customer;
        this.prices = prices;
    }

    // Job 1: business logic
    public calculateTotal(): number {
        const total = this.prices.reduce((sum, p) => sum + p, 0);
        return total * 1.18; // add 18% GST
    }

    // Job 2: printing
    public print(): void {
        console.log(`Invoice for ${this.customer}: Rs.${this.calculateTotal()}`);
    }

    // Job 3: saving
    public saveToDB(): void {
        console.log(`Saving invoice of ${this.customer} to invoices database`);
    }
};

export { Invoice };
