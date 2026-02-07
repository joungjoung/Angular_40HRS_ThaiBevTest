import { Injectable, signal } from '@angular/core';

export interface Notification {
  id: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
}

@Injectable({
  providedIn: 'root',
})
export class NotifyService {
  notifications = signal<Notification[]>([]);

  addNotification(message: string, type: 'success' | 'error' | 'warning' | 'info' = 'info') {
    // console.log('NotifyService: Adding notification', message, type);
    const id = Math.random().toString(36).substring(2, 11);
    const notification: Notification = { id, message, type };
    
    this.notifications.update((notifs) => [...notifs, notification]);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
      this.removeNotification(id);
    }, 3000);
  }

  removeNotification(id: string) {
    this.notifications.update((notifs) => notifs.filter((n) => n.id !== id));
  }
}
