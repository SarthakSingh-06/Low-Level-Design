import type { NotificationChannel } from "./NotificationChannel";

export class EmailChannel implements NotificationChannel {
    public send(message: string): void {
        console.log(`Email: ${message}`);
    }
};
