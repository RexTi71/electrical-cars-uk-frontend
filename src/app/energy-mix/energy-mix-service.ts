import {inject, Service} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {ChargeWindowType, GenerationPeriod} from './generation-period';
import {environment} from '../../environments/environment';

@Service()
export class EnergyMixService {
  private httpClient = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  getEnergyMixData(){
    return this.httpClient.get<GenerationPeriod[]>(`${this.apiUrl}energy/mix`);
  }
  getChargeWindow(hours: number) {
    return this.httpClient.get<ChargeWindowType>(`${this.apiUrl}energy/charge-window`, {params: {duration: hours}});
  }
}
