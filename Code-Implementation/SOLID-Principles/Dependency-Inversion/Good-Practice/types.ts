// Abstraction: "something that can save an order"
export interface OrderRepository {
    save(order: string): void;
};

// Abstraction: "something that can send a message"
export interface Notifier {
    send(message: string): void;
};
