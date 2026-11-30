import {Component, input} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-toast',
  styleUrl: './toast.css',
  templateUrl: './toast.html',
})
export class Toast {
  isError = input(false);
  message = input('')
}
