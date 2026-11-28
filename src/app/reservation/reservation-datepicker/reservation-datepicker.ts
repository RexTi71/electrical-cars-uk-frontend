import {Component, computed, inject, input, signal} from '@angular/core';
import {FormControl, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {RouterLink} from '@angular/router';
import {ReservationService} from '../reservation-service';
import {ReservationRequest} from '../reservation-request';
import {DateTime} from 'luxon';

const toHours = (date: string, hour: number) => Date.parse(date) / 3_600_000 + hour;

@Component({
  imports: [
    FormsModule,
    RouterLink,
    ReactiveFormsModule
  ],
  selector: 'app-reservation-datepicker',
  styleUrl: './reservation-datepicker.css',
  templateUrl: './reservation-datepicker.html',
})
export class ReservationDatepicker {
  private service = inject(ReservationService);

  id = input.required<string>();

  day = signal(new Date().toLocaleDateString('en-GB'));
  duration = signal(1);
  selected = signal<number | null>(null);
  email = new FormControl('');
  error = signal<string | null>(null);
  readonly ZONE = 'Europe/London';
  readonly durations = [1, 2, 3, 4, 5, 6];
  readonly hours = Array.from({ length: 24 }, (_, i) => i);

  private readonly reservations = [
    { chargerId: 1, date: '2026-11-28', start: 10, duration: 2 },
    { chargerId: 1, date: '2026-11-28', start: 14, duration: 1 },
    { chargerId: 1, date: '2026-11-29', start: 9, duration: 3 },
    { chargerId: 1, date: '2026-11-28', start: 23, duration: 3 },
    { chargerId: 2, date: '2026-11-28', start: 10, duration: 1 },
    { chargerId: 3, date: '2026-11-28', start: 16, duration: 4 },
  ];

  slots = computed(() => {
    const d = this.duration();
    const sel = this.selected();

    const busy = this.reservations
      .filter(r => r.chargerId === Number(this.id()))
      .map(r => {
        const from = toHours(r.date, r.start);
        return { from, to: from + r.duration };
      });

    return this.hours.map(h => {
      const from = toHours(this.day(), h);
      return {
        hour: h,
        taken: busy.some(b => from < b.to && from + d > b.from),
        inRange: sel !== null && h >= sel && h < sel + d,
      };
    });
  });

  fmt(h: number) {
    return `${String(h % 24).padStart(2, '0')}:00`;
  }

  setDay(value: string) {
    this.day.set(value);
    this.selected.set(null);
  }

  setDuration(d: number) {
    this.duration.set(d);
    this.selected.set(null);
  }

  submit() {
    const sel = this.selected();
    if (sel === null) return;

    const start = DateTime.fromISO(this.day(),{zone: this.ZONE}).set({ hour: sel });
    const end = start.plus({ hours: this.duration() });
    const request: ReservationRequest ={
      chargerId: Number(this.id()),
      start: start.toJSDate(),
      end: end.toJSDate(),
      email: this.email.value ?? '',
    }
    this.service.sendBookingRequest(request);

  }
}
