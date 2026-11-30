import {Component, computed, inject} from '@angular/core';
import {Card} from './card/card';
import {EnergyMixService} from './energy-mix-service';
import {toSignal} from '@angular/core/rxjs-interop';
import {ErrorNotification} from '../shared/error-notification/error-notification';

@Component({
  imports: [
    Card,
    ErrorNotification
  ],
  selector: 'app-energy-mix',
  styleUrl: './energy-mix.css',
  templateUrl: './energy-mix.html',
})

export class EnergyMix {
  private service = inject(EnergyMixService);

  apiData = toSignal(this.service.getEnergyMixData(), {initialValue:[]})

  // Index of the entry with the highest cleanEnergyShare (-1 if empty)
  bestIndex = computed(() => {
    const list = this.apiData();
    if (!list.length) return -1;
    return list.reduce((best, d, i) =>
      d.cleanEnergyShare > list[best].cleanEnergyShare ? i : best, 0);
  });
}
