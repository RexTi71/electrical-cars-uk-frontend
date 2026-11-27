import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChargeWindow } from './charge-window';

describe('ChargeWindow', () => {
  let component: ChargeWindow;
  let fixture: ComponentFixture<ChargeWindow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChargeWindow],
    }).compileComponents();

    fixture = TestBed.createComponent(ChargeWindow);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
