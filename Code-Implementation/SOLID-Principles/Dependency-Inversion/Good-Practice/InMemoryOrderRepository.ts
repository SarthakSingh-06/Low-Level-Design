import type { OrderRepository } from "./types";

// A fake database, great for testing. No real DB needed.
export class InMemoryOrderRepository implements OrderRepository {
    private readonly orders: string[] = [];

    public save(order: string): void {
        this.orders.push(order);
        console.log(`Saved '${order}' in memory (total: ${this.orders.length})`);
    }
};
