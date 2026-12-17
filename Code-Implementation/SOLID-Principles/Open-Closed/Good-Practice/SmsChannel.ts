import type { NotificationChannel } from "./NotificationChannel";

export class SmsChannel implements NotificationChannel {
    public send(message: string): void {
        console.log(`SMS: ${message}`);
    }
};
