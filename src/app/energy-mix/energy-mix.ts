import { Component } from '@angular/core';
import {Card} from './card/card';

@Component({
  imports: [
    Card
  ],
  selector: 'app-energy-mix',
  styleUrl: './energy-mix.css',
  templateUrl: './energy-mix.html',
})
export class EnergyMix {
  days = [
    "Today",
    "Tommorow",
    "The day after tommorow"
  ]
}
