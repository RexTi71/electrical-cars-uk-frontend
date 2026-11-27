import {inject, Service} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {GenerationPeriod} from './generation-period';
import {map, Observable} from 'rxjs';

@Service()
export class EnergyMixService {
  private httpClient = inject(HttpClient);

  //Temporary retrieving file to not call api everytime
  getDataForDay(day: number){
    return this.httpClient.get<GenerationPeriod[]>('/data/generation-mix-example.json')
      .pipe(map(res => res[day]));
  }
}
