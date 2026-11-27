import {Component, signal} from '@angular/core';
import type { EChartsCoreOption } from 'echarts/core';
import {NgxEchartsDirective} from 'ngx-echarts';

@Component({
  imports: [
    NgxEchartsDirective
  ],
  selector: 'app-card',
  styleUrl: './card.css',
  templateUrl: './card.html',
})
export class Card {
  day = signal("Day");
  option: EChartsCoreOption  = {
    tooltip: {
      trigger: 'item'
    },
    legend: {
      top: '5%',
      left: 'center'
    },
    series: [
      {
        name: 'Access From',
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2
        },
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
