import {inject, Service} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {ReservationRequest} from './reservation-request';

@Service()
export class ReservationService {
  private httpClient = inject(HttpClient);


  sendBookingRequest(request: ReservationRequest){
    this.httpClient.post('http://localhost:8080/api/reservations', request).subscribe();
  }
}
