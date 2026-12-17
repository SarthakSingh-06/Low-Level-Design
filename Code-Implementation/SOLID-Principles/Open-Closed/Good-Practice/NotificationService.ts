import type { NotificationChannel } from "./NotificationChannel";

// CLOSED for modification: this class never changes when a channel is added
export class NotificationService {
    public broadcast(channels: NotificationChannel[], message: string): void {
        for (const channel of channels) {
            channel.send(message);
        }
    }
};
