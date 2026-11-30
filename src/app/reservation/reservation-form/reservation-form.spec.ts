import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReservationForm } from './reservation-form';
import {HttpTestingController, provideHttpClientTesting} from '@angular/common/http/testing';
import {provideHttpClient} from '@angular/common/http';
import {provideRouter} from '@angular/router';

describe('ReservationForm', () => {
  let component: ReservationForm;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const fixture = TestBed.createComponent(ReservationForm);
    fixture.componentRef.setInput('id', '1');
    fixture.detectChanges();
    http = TestBed.inject(HttpTestingController);
    http.match(() => true).forEach(r => r.flush([]));
    component = fixture.componentInstance;
  });

  const slot = (hour: number) =>
    component.slots().find(s => s.hour === hour)!;

  it('slots_BookingStartsAfterMidnight_Blocks2hFrom23ButNot1h', () => {
    component.day.set('2026-11-30');
    component.reservations.set([
      {
        id: 1, chargerName: 'x', start: '2026-12-01T01:00:00Z', end: '2026-12-01T04:00:00Z',
        chargerLocalization: "London, street X"
      },
    ]);

    component.duration.set(1);
    expect(slot(23).taken).toBeFalsy();

    component.duration.set(2);
    expect(slot(23).taken).toBeFalsy();
    component.duration.set(3);
    expect(slot(23).taken).toBeTruthy();
  });

  it('slots_NoReservations_NothingTaken', () => {
    component.reservations.set([]);
    expect(component.slots().every(s => !s.taken)).toBeTruthy();
  });

  it('slots_BookingInTheMiddle_BlocksOnlyItsHours', () => {
    component.day.set('2026-11-30');
    component.duration.set(1);
    component.reservations.set([
      { id:1, chargerName: 'x', start: '2026-11-30T10:00:00Z', end: '2026-11-30T12:00:00Z',
        chargerLocalization: 'Birmingham, street y'},
    ]);

    expect(slot(9).taken).toBeFalsy();
    expect(slot(10).taken).toBeTruthy();
    expect(slot(11).taken).toBeTruthy();
    expect(slot(12).taken).toBeFalsy();
  });

  it('submit_InvalidEmail_DoesNotSendRequest', () => {
    component.selected.set(10);
    component.email.setValue('not-an-email');

    component.submit();

    http.expectNone(r => r.method === 'POST');
  });
});
