export interface FuelShare {
  fuel: string;
  perc: number;
}

export interface GenerationPeriod {
  day: string;
  generationMix: FuelShare[];
  cleanEnergyShare: number;
}
