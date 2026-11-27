import {Component, inject, signal, WritableSignal} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {EnergyMixService} from '../energy-mix/energy-mix-service';
import {ChargeWindowType} from '../energy-mix/generation-period';
import {DatePipe, DecimalPipe} from '@angular/common';

@Component({
  imports: [
    ReactiveFormsModule,
    DatePipe,
    DecimalPipe
  ],
  selector: 'app-charge-window',
  styleUrl: './charge-window.css',
  templateUrl: './charge-window.html',
})
export class ChargeWindow {
  private apiService = inject(EnergyMixService);
  apiData: WritableSignal<ChargeWindowType | null> = signal(null);
  chargeForm = new FormGroup({
   hours: new FormControl('',[
     Validators.required,
     Validators.max(6),
     Validators.min(1)
   ]),
  });

  onSubmit():void {
    if (this.chargeForm.invalid) {
      this.chargeForm.markAllAsTouched();
      return;
    }
    const hours = this.chargeForm.controls.hours.value!;
      this.apiService.getChargeWindow(Number(hours)).subscribe(
        res => this.apiData.set(res)
        );
  }
}
