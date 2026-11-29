import {inject, Service} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {ChargeWindowType, GenerationPeriod} from './generation-period';
import {map, Observable} from 'rxjs';
import {DateTime} from 'luxon';

@Service()
export class EnergyMixService {
  private httpClient = inject(HttpClient);

  //TODO:Temporary retrieving file to not call api everytime
  getDataForDay(){
    return this.httpClient.get<GenerationPeriod[]>('/data/generation-mix-example.json');
  }
  //TODO:Temporary retrieving file to not call api everytime
  getChargeWindow(hours: number) {
    return this.httpClient.get<ChargeWindowType>('/data/charge-window-example.json');
  }
}
