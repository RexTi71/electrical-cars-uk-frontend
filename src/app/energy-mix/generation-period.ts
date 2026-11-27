export interface FuelShare {
  fuel: string;
  perc: number;
}

export interface GenerationPeriod {
  day: Date;
  generationMix: FuelShare[];
  cleanEnergyShare: number;
}

export interface ChargeWindowType {
  start: Date,
  end: string,
  cleanEnergyShare: number
}
