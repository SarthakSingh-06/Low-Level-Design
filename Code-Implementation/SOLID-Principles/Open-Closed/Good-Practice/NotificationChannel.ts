// The extension point: any new channel just implements this

export interface NotificationChannel {
  send(message: string): void;
};
