import {Component, computed, effect, inject, input, signal} from '@angular/core';
import {FormControl, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router, RouterLink} from '@angular/router';
import {ReservationService} from '../reservation-service';
import {ReservationRequest, ReservationResponse} from '../reservation-request';
import {DateTime} from 'luxon';
import {ErrorNotification} from '../../shared/error-notification/error-notification';
import {ToastService} from '../../shared/toast/toast-service';

const HOUR = 3_600_000;

@Component({
  imports: [FormsModule, RouterLink, ReactiveFormsModule, ErrorNotification],
  selector: 'app-reservation-datepicker',
  styleUrl: './reservation-form.css',
  templateUrl: './reservation-form.html'
})
export class ReservationForm {
  readonly ZONE = 'Europe/London';
  readonly durations = [1, 2, 3, 4, 5, 6];
  readonly hours = Array.from({ length: 24 }, (_, i) => i);
  readonly today = DateTime.now().setZone(this.ZONE).toISODate()!;

  private service = inject(ReservationService);
  private toastService = inject(ToastService);
  private router = inject(Router);

  id = input.required<string>();

  day = signal(this.today);
  duration = signal(1);
  selected = signal<number | null>(null);
  email = new FormControl('',
    [Validators.required, Validators.email]);

  reservations = signal<ReservationResponse[]>([]);

  constructor() {
    effect(() => {
      const id = Number(this.id());
      const from = DateTime.fromISO(this.day(), { zone: this.ZONE });
      this.load(id, from);
    });
  }

  private load(id: number, from: DateTime) {
    this.service.getAllReservationsForCharger(id, from).subscribe(
    list => this.reservations.set(list),);
  }

  slots = computed(() => {
    const d = this.duration();
    const sel = this.selected();
    const dayStart = DateTime.fromISO(this.day(), { zone: this.ZONE });

    const busy = this.reservations().map(r => ({
      from: DateTime.fromISO(r.start).toMillis(),
      to: DateTime.fromISO(r.end).toMillis(),
    }));

    return this.hours.map(h => {
      const from = dayStart.plus({ hours: h }).toMillis();
      return {
        hour: h,
        taken: busy.some(b => from < b.to && from + d * HOUR > b.from),
        inRange: sel !== null && h >= sel && h < sel + d,
      };
    });
  });

  fmt(h: number) {
    return `${String(h % 24).padStart(2, '0')}:00`;
  }

  setDay(value: string) {
    if (!value || value < this.today) return;
    this.day.set(value);
    this.selected.set(null);
  }

  setDuration(d: number) {
    this.duration.set(d);
    this.selected.set(null);
  }

  submit() {
    if (this.email.invalid) {
      this.email.markAsTouched();
      return;
    }
    const sel = this.selected();
    if (sel === null) return;

    const start = DateTime.fromISO(this.day(), { zone: this.ZONE }).set({ hour: sel });
    const request: ReservationRequest = {
      chargerId: Number(this.id()),
      start: start.toUTC(),
      end: start.plus({ hours: this.duration() }).toUTC(),
      email: this.email.value ?? '',
    };

    this.service.sendBookingRequest(request).subscribe(res => {
      this.toastService.success(res.response);
      this.router.navigate(['/']);
    });
  }
}
