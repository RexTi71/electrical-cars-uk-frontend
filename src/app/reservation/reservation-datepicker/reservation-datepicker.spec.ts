import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReservationDatepicker } from './reservation-datepicker';

describe('ReservationDatepicker', () => {
  let component: ReservationDatepicker;
  let fixture: ComponentFixture<ReservationDatepicker>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReservationDatepicker],
    }).compileComponents();

    fixture = TestBed.createComponent(ReservationDatepicker);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
