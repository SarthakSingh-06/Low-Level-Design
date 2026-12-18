export class PostgreSqlDatabase {
    public save(order: string): void {
        console.log(`Saved '${order}' in PostgreSQL`);
    }
};