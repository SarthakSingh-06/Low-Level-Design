import type { NotificationChannel } from "./NotificationChannel";

export class WhatsAppChannel implements NotificationChannel {
    public send(message: string): void {
        console.log(`WhatsApp: ${message}`);
    }
};
