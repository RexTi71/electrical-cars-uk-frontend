import { Routes } from '@angular/router';
import {ReservationStart} from './reservation/reservation-start/reservation-start';
import {ReservationShell} from './reservation/reservation-shell/reservation-shell';
import {ReservationForm} from './reservation/reservation-form/reservation-form.component';

export const routes: Routes = [
  {
    path: '',
    component: ReservationShell,
    children:[
    {
      path: '',
      component: ReservationStart,
    },
    {
      path: 'charger/:id',
      component: ReservationForm
    },
    ]
  },
];
