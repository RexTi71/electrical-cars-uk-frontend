import {Component, computed, inject, input, OnInit, signal, Signal, WritableSignal} from '@angular/core';
import type { EChartsCoreOption } from 'echarts/core';
import {NgxEchartsDirective} from 'ngx-echarts';
import {ThemeService} from '../../theme-switch/theme-service';
import {EnergyMixService} from '../energy-mix-service';
import {FuelShare, GenerationPeriod} from '../generation-period';
import {map} from 'rxjs';
import {DatePipe} from '@angular/common';
import {DateTime} from 'luxon';

@Component({
  imports: [
    NgxEchartsDirective,
    DatePipe
  ],
  selector: 'app-card',
  styleUrl: './card.css',
  templateUrl: './card.html',
  host: {class: 'w-full md:w-1/4 min-w-64 shrink-0'}
})
export class Card implements OnInit{
  private ZONE = 'Europe/London';
  theme = inject(ThemeService);
  private energyMixService = inject(EnergyMixService);
  day = input(0);
  apiData  = signal<GenerationPeriod | null>(null);
  ngOnInit(): void {
    this.energyMixService.getDataForDay(this.day())
      .subscribe(res => this.apiData.set(res));
  }

  fmt(iso: string) {
    return DateTime.fromISO(iso, { zone: this.ZONE }).toFormat("cccc");
  }

  option = computed<EChartsCoreOption>(() => ({
    backgroundColor: 'transparent',
    tooltip: { trigger: 'item' },
    legend: { top: '0%', left: 'center' },
    series: [{
      name: 'Energy share',
      type: 'pie',
      radius: ['40%', '70%'],
      avoidLabelOverlap: false,
      label: { show: false, position: 'center' },
      emphasis: { label: { show: true, fontSize: 40, fontWeight: 'bold' } },
      labelLine: { show: false },
      data: (this.apiData()?.generationMix ?? []).map(m => ({ name: m.fuel, value: m.perc })),
    }],
  }));
}
