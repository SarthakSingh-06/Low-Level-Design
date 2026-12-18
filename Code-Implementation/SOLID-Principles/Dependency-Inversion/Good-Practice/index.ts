import { EmailNotifier } from "./EmailNotifier";
import { OrderService } from "./OrderService";
import { SmsNotifier } from "./SmsNotifier";
import { PostgreSqlOrderRepository } from "./PostgreSqlOrderRepository";
import { InMemoryOrderRepository } from "./InMemoryOrderRepository";

// Production setup: PostgreSQL + Email
const live = new OrderService(new PostgreSqlOrderRepository(), new EmailNotifier());
live.placeOrder("2 x Paneer Tikka");

// Testing setup: fake DB + SMS. OrderService was NOT changed at all.
const test = new OrderService(new InMemoryOrderRepository(), new SmsNotifier());
test.placeOrder("1 x Masala Dosa");
