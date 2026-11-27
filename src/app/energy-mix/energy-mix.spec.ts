import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EnergyMix } from './energy-mix';

describe('EnergyMix', () => {
  let component: EnergyMix;
  let fixture: ComponentFixture<EnergyMix>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnergyMix],
    }).compileComponents();

    fixture = TestBed.createComponent(EnergyMix);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
