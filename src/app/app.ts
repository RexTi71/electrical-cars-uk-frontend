import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Navbar} from './shared/navbar/navbar';
import {EnergyMix} from './energy-mix/energy-mix';
import {ChargeWindow} from './charge-window/charge-window';

@Component({
  imports: [Navbar, EnergyMix, ChargeWindow, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('frontend');
}
