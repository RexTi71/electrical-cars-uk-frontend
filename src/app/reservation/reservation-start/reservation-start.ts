import {Component, inject, signal} from '@angular/core';
import {RouterLink} from '@angular/router';
import {ReservationService} from '../reservation-service';
import {toSignal} from '@angular/core/rxjs-interop';

@Component({
  imports: [
    RouterLink
  ],
  selector: 'app-reservation-start',
  styleUrl: './reservation-start.css',
  templateUrl: './reservation-start.html',

})
export class ReservationStart {
  private service = inject(ReservationService);

  chargers = toSignal(this.service.getAllChargers(), {initialValue: []});
}
