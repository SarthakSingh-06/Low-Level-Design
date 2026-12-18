import type { Notifier } from "./types";

export class EmailNotifier implements Notifier {
    public send(message: string): void {
        console.log(`Email: ${message}`);
    }
};
