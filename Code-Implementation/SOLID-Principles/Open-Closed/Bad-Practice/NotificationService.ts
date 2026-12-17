export class NotificationService {

    // Every new channel = open this file and add another "else if"
    public send(channel: string, message: string): void {
        if (channel === "EMAIL") {
            console.log(`Email: ${message}`);
        } else if (channel === "SMS") {
            console.log(`SMS: ${message}`);
        } else if (channel === "WHATSAPP") {
            console.log(`WhatsApp: ${message}`);
        } else {
            console.log(`Unknown channel: ${channel}`);
        }
    }
};
