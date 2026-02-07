import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotifyService } from '../../shared/services/notify-service';

@Component({
  selector: 'app-card-notify',
  imports: [CommonModule],
  templateUrl: './card-notify.html',
  styleUrl: './card-notify.css',
  host: {
    'class': 'fixed top-4 right-4 z-50 pointer-events-none'
  }
})
export class CardNotify {
  notifyService = inject(NotifyService);
  notifications = this.notifyService.notifications;

  removeNotification(id: string) {
    this.notifyService.removeNotification(id);
  }

  getColorClass(type: string): string {
    switch (type) {
      case 'success':
        return 'border-green-500 bg-green-50 text-green-800';
      case 'error':
        return 'border-red-500 bg-red-50 text-red-800';
      case 'warning':
        return 'border-yellow-500 bg-yellow-50 text-yellow-800';
      default:
        return 'border-blue-500 bg-blue-50 text-blue-800';
    }
  }
}
