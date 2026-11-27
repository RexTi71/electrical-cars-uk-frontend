import {Component, inject, input} from '@angular/core';
import type { EChartsCoreOption } from 'echarts/core';
import {NgxEchartsDirective} from 'ngx-echarts';
import {ThemeService} from '../../theme-switch/theme-service';

@Component({
  imports: [
    NgxEchartsDirective
  ],
  selector: 'app-card',
  styleUrl: './card.css',
  templateUrl: './card.html',
  host: {class: 'w-full md:w-1/4 min-w-64 shrink-0'}
})
export class Card {
  theme = inject(ThemeService);
  day = input("Day");
  energyShare = input("50")
  option: EChartsCoreOption ={
  backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item'
    },
    legend: {
      top: '0%',
      left: 'center'
    },
    series: [
      {
        name: 'Energy share',
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        label: {
          show: false,
          position: 'center'
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 40,
            fontWeight: 'bold'
          }
        },
        labelLine: {
          show: false
        },
        data: [
          { value: 1048, name: 'Other' },
          { value: 735, name: 'Biomass' },
          { value: 580, name: 'Hydro' },
          { value: 484, name: 'Solar' },
          { value: 300, name: 'Nuclear' },
          { value: 300, name: 'Coal' },
          { value: 300, name: 'Gas' },
          { value: 300, name: 'Imports' },
          { value: 300, name: 'Wind' }
        ]
      }
    ]
  };
}
