import {Component, inject, signal, WritableSignal} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {EnergyMixService} from '../energy-mix/energy-mix-service';
import {ChargeWindowType} from '../energy-mix/generation-period';
import {DatePipe, DecimalPipe} from '@angular/common';
import {ErrorNotification} from '../error-notification/error-notification';
import {DateTime} from 'luxon';

@Component({
  imports: [
    ReactiveFormsModule,
    DecimalPipe,
    ErrorNotification
  ],
  selector: 'app-charge-window',
  styleUrl: './charge-window.css',
  templateUrl: './charge-window.html',
})
export class ChargeWindow {
  private ZONE = 'Europe/London';
  private apiService = inject(EnergyMixService);
  apiData = signal<ChargeWindowType | null>(null);
  chargeForm = new FormGroup({
   hours: new FormControl('',[
     Validators.required,
     Validators.max(6),
     Validators.min(1)
   ]),
  });
  fmt(iso: string) {
    return DateTime.fromISO(iso, { zone: this.ZONE }).toFormat("ccc d LLL, h.mma");
  }
  onSubmit():void {
    if (this.chargeForm.invalid) {
      this.chargeForm.markAllAsTouched();
      return;
    }
    const hours = this.chargeForm.controls.hours.value!;
      this.apiService.getChargeWindow(Number(hours)).subscribe(
        data => this.apiData.set(data)
        );
  }
}
