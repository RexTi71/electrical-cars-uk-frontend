import {Component, inject} from '@angular/core';
import {ThemeService} from './theme-service';

@Component({
  imports: [],
  selector: 'app-theme-switch',
  styleUrl: './theme-switch.css',
  templateUrl: './theme-switch.html',
})
export class ThemeSwitch {
  theme = inject(ThemeService);

}
