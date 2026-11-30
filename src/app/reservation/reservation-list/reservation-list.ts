import {Component, effect, inject, input, signal} from '@angular/core';
import {ReservationService} from '../reservation-service';
import {ReservationResponse} from '../reservation-request';
import {RouterLink} from '@angular/router';
import {DateTimeFmtPipe} from '../../shared/date-time-fmt-pipe';
import {ToastService} from '../../shared/toast/toast-service';

@Component({
  imports: [
    RouterLink,
    DateTimeFmtPipe
  ],
  selector: 'app-reservation-list',
  styleUrl: './reservation-list.css',
  templateUrl: './reservation-list.html',
})
export class ReservationList {
  private service = inject(ReservationService);
  private toastService = inject(ToastService);

  email = input.required<string>();
  reservations = signal<ReservationResponse[]>([]);

  constructor() {
    effect(() => {
      this.service.getAllReservationsForEmail(this.email()).subscribe({
        next: list => this.reservations.set(list),
      });
    });
  }
  cancel(id: number){
    this.service.cancelReservation(id).subscribe(res => {
      if (res.status === 204) {
        this.reservations.update(list => list.filter(r => r.id !== id));
        this.toastService.success('Successfully canceled reservation');
      }
    });
  }
}
