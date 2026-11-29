import {Component, signal} from '@angular/core';
import {ThemeSwitch} from '../theme-switch/theme-switch';
import {RouterLink} from '@angular/router';

@Component({
  imports: [
    ThemeSwitch,
    RouterLink
  ],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  menuOpen = signal(false);
  links = [
    {fragment:'energy-mix', text: 'Energy Mix'},
    {fragment:'charge-window', text: 'Charge Window'},
    {fragment:'chargers', text: 'Chargers'},
  ]
}
