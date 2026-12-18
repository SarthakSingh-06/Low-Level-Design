import type { OrderRepository } from "./types";

export class PostgreSqlOrderRepository implements OrderRepository {
    public save(order: string): void {
        console.log(`Saved '${order}' in PostgreSQL`);
    }
};
