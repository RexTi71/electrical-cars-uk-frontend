import {inject, Service} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Charger, ReservationRequest, ReservationResponse} from './reservation-request';
import {DateTime} from 'luxon';
import {environment} from '../../environments/environment';

@Service()
export class ReservationService {
  private httpClient = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  getAllChargers(){
    return this.httpClient.get<Charger[]>(`${this.apiUrl}chargers`);
  }
  getAllReservationsForCharger(id: number, from: DateTime) {
    return this.httpClient.get<ReservationResponse[]>(
      `${this.apiUrl}reservations/${id}`,
      { params: { date: from.toUTC().toISO()! } }
    );
  }

  getAllReservationsForEmail(email: string){
    return this.httpClient.get<ReservationResponse[]>(`${this.apiUrl}reservations`,
      {params: {email: email}});
  }

  sendBookingRequest(request: ReservationRequest){
    return this.httpClient.post<{response: string}>(`${this.apiUrl}reservations`, request);
  }
  cancelReservation(id: number){
    return this.httpClient.delete(`${this.apiUrl}reservations/${id}`,
      {observe: 'response'});
  }
}
