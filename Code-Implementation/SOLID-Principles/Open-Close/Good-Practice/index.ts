import { NotificationService } from "./NotificationService";
import { EmailChannel } from "./EmailChannel";
import { SmsChannel } from "./SmsChannel";
import { WhatsAppChannel } from "./WhatsAppChannel";
import { PushChannel } from "./PushChannel";

const service = new NotificationService();

service.broadcast(
    [
        new EmailChannel(),
        new SmsChannel(),
        new WhatsAppChannel(),
        new PushChannel(),
    ],
    "Order placed"
);
