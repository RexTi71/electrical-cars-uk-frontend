import {Component, signal} from '@angular/core';
import {ThemeSwitch} from '../theme-switch/theme-switch';
import {EnergyMix} from '../energy-mix/energy-mix';

@Component({
  imports: [
    ThemeSwitch
  ],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  menuOpen = signal(false);
  links = [
    {path:"/#energy-mix", text: 'Energy Mix'},
    {path:"/#charge-window", text: 'Charge Window'},
    {path:"/#chargers", text: 'Chargers'},
  ]
}
