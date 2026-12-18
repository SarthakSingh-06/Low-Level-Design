import type { Notifier, OrderRepository } from "./types";

// HIGH-level class depends only on ABSTRACTIONS (interfaces)
export class OrderService {
    private readonly repository: OrderRepository;
    private readonly notifier: Notifier;

    // The real objects are PLUGGED IN from outside (dependency injection)
    constructor(repository: OrderRepository, notifier: Notifier) {
        this.repository = repository;
        this.notifier = notifier;
    };

    public placeOrder(order: string): void {
        this.repository.save(order);
        this.notifier.send(`Your order '${order}' is placed`);
    }
};
