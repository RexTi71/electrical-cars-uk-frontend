import {Component, inject, signal} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {ReservationService} from '../reservation-service';
import {toSignal} from '@angular/core/rxjs-interop';
import {FormControl, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {ErrorNotification} from '../../shared/error-notification/error-notification';

@Component({
  imports: [
    RouterLink,
    FormsModule,
    ReactiveFormsModule,
    ErrorNotification
  ],
  selector: 'app-reservation-start',
  styleUrl: './reservation-start.css',
  templateUrl: './reservation-start.html',

})
export class ReservationStart {
  private service = inject(ReservationService);
  private router = inject(Router);
  email = new FormControl('',[Validators.required, Validators.email]);
  chargers = toSignal(this.service.getAllChargers(), {initialValue: []});
  hasErrors = signal(false);
  submit(){
    this.hasErrors.set(true);
    if(!this.email.valid){
      return;
    }
    const email = this.email.value
    this.router.navigate(['/reservations'], {queryParams: {email}});
    this.hasErrors.set(false);
  }
}
