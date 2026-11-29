import {Component, effect, inject, input, signal} from '@angular/core';
import {ReservationService} from '../reservation-service';
import {toSignal} from '@angular/core/rxjs-interop';
import {ReservationResponse} from '../reservation-request';

@Component({
  imports: [],
  selector: 'app-reservation-list',
  styleUrl: './reservation-list.css',
  templateUrl: './reservation-list.html',
})
export class ReservationList {
  private service = inject(ReservationService);
  email = input.required<string>();
  reservations = signal<ReservationResponse[]>([]);

  constructor() {
    effect(() => {
      this.service.getAllReservationsForEmail(this.email()).subscribe({
        next: list => this.reservations.set(list),
      });
    });
  }
}
