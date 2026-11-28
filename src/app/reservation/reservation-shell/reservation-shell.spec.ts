import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReservationShell } from './reservation-shell';

describe('ReservationShell', () => {
  let component: ReservationShell;
  let fixture: ComponentFixture<ReservationShell>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReservationShell],
    }).compileComponents();

    fixture = TestBed.createComponent(ReservationShell);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
