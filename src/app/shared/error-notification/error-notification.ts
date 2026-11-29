import {Component, input} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-error-notification',
  styleUrl: './error-notification.css',
  templateUrl: './error-notification.html',
})
export class ErrorNotification {
  message = input<string>('');
}
