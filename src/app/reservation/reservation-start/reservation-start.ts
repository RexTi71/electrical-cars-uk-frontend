import {Component, inject, signal} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {ReservationService} from '../reservation-service';
import {toSignal} from '@angular/core/rxjs-interop';
import {FormControl, FormsModule, ReactiveFormsModule} from '@angular/forms';

@Component({
  imports: [
    RouterLink,
    FormsModule,
    ReactiveFormsModule
  ],
  selector: 'app-reservation-start',
  styleUrl: './reservation-start.css',
  templateUrl: './reservation-start.html',

})
export class ReservationStart {
  private service = inject(ReservationService);
  private router = inject(Router);
  email = new FormControl('');
  chargers = toSignal(this.service.getAllChargers(), {initialValue: []});

  submit(){
    const email = this.email.value
    this.router.navigate(['/reservations'], {queryParams: {email}});
  }
}
