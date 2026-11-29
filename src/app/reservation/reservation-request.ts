import {DateTime} from 'luxon';

export interface ReservationRequest {
  chargerId: number,
  start: DateTime,
  end: DateTime,
  email: string
}

export interface ReservationResponse {
  id: number,
  chargerName: string,
  chargerLocalization: string,
  start: string,
  end: string
}

export interface Charger{
  id: number,
  name: string,
  localization: string
}
