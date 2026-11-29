import {inject, Service} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Charger, ReservationRequest, ReservationResponse} from './reservation-request';
import {DateTime} from 'luxon';

@Service()
export class ReservationService {
  private httpClient = inject(HttpClient);

  getAllChargers(){
    return this.httpClient.get<Charger[]>('http://localhost:8080/api/chargers');
  }
  getAllReservationsForCharger(id: number, from: DateTime) {
    return this.httpClient.get<ReservationResponse[]>(
      `http://localhost:8080/api/reservations/${id}`,
      { params: { date: from.toUTC().toISO()! } }
    );
  }

  getAllReservationsForEmail(email: string){
    return this.httpClient.get<ReservationResponse[]>('http://localhost:8080/api/reservations',
      {params: {email: email}});
  }

  sendBookingRequest(request: ReservationRequest){
    return this.httpClient.post<{response: string}>('http://localhost:8080/api/reservations', request);
  }
  cancelReservation(id: number){
    return this.httpClient.delete(`http://localhost:8080/api/reservations/${id}`,
      {observe: 'response'});
  }
}
