import {DateTime} from 'luxon';

export interface FuelShare {
  fuel: string;
  perc: number;
}

export interface GenerationPeriod {
  day: string;
  generationMix: FuelShare[];
  cleanEnergyShare: number;
}

export interface ChargeWindowType {
  start: string,
  end: string,
  cleanEnergyShare: number
}
