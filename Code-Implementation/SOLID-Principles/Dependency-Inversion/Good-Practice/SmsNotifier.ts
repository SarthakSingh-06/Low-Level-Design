import type { Notifier } from "./types";

export class SmsNotifier implements Notifier {
    public send(message: string): void {
        console.log(`SMS: ${message}`);
    }
};
