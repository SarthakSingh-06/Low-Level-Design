import { EmailSender } from "./EmailSender";
import { PostgreSqlDatabase } from "./PostgreSqlDatabase";

// HIGH-level class (business logic) that creates LOW-level classes itself
export class OrderService {
    private readonly database = new PostgreSqlDatabase(); // stuck with PostgreSQL forever
    private readonly emailSender = new EmailSender(); // stuck with email forever

    public placeOrder(order: string): void {
        this.database.save(order);
        this.emailSender.send(`Your order '${order}' is placed`);
    }
};
