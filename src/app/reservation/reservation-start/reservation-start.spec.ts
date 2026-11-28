import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReservationStart } from './reservation-start';

describe('ReservationStart', () => {
  let component: ReservationStart;
  let fixture: ComponentFixture<ReservationStart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReservationStart],
    }).compileComponents();

    fixture = TestBed.createComponent(ReservationStart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
