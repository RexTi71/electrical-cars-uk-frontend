import {Component, effect, inject, input, signal} from '@angular/core';
import {ReservationService} from '../reservation-service';
import {toSignal} from '@angular/core/rxjs-interop';
import {ReservationResponse} from '../reservation-request';
import {DatePipe} from '@angular/common';
import {DateTime} from 'luxon';
import {RouterLink} from '@angular/router';

@Component({
  imports: [
    DatePipe,
    RouterLink
  ],
  selector: 'app-reservation-list',
  styleUrl: './reservation-list.css',
  templateUrl: './reservation-list.html',
})
export class ReservationList {
  private service = inject(ReservationService);
  email = input.required<string>();
  reservations = signal<ReservationResponse[]>([]);
  readonly ZONE = 'Europe/London';

  fmt(iso: string) {
    return DateTime.fromISO(iso, { zone: this.ZONE }).toFormat('d/M/yy, h.mm a');
  }
  constructor() {
    effect(() => {
      this.service.getAllReservationsForEmail(this.email()).subscribe({
        next: list => this.reservations.set(list),
      });
    });
  }
  cancel(id: number){
    this.service.cancelReservation(id).subscribe();
    this.reservations.update(a => a.splice(id,1));
  }
}
