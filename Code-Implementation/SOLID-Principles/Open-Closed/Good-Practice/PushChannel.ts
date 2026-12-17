import type { NotificationChannel } from "./NotificationChannel";

// NEW feature added later. We only ADDED this file. No old file was edited.
export class PushChannel implements NotificationChannel {
    public send(message: string): void {
        console.log(`Push: ${message}`);
    }
};
