import { TestBed } from '@angular/core/testing';
import { EnergyMixService } from './energy-mix-service';

describe('EnergyMixService', () => {
  let service: EnergyMixService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EnergyMixService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
