import { Component } from '@angular/core';
import {RouterOutlet} from '@angular/router';

@Component({
  imports: [
    RouterOutlet
  ],
  selector: 'app-reservation-shell',
  styleUrl: './reservation-shell.css',
  templateUrl: './reservation-shell.html',
})
export class ReservationShell {}
