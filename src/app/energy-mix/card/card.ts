import {Component, computed, inject, input} from '@angular/core';
import type { EChartsCoreOption } from 'echarts/core';
import {NgxEchartsDirective} from 'ngx-echarts';
import {ThemeService} from '../../shared/theme-switch/theme-service';
import {GenerationPeriod} from '../generation-period';
import {DateTimeFmtPipe} from '../../shared/date-time-fmt-pipe';

const CLEAN = ['wind', 'solar', 'hydro', 'nuclear', 'biomass'];

const COLORS: Record<string, string> = {
  wind: '#22c55e',
  solar: '#facc15',
  hydro: '#06b6d4',
  nuclear: '#8b5cf6',
  biomass: '#84cc16',
  gas: '#9ca3af',
  coal: '#4b5563',
  imports: '#f97316',
  other: '#d1d5db',
};

@Component({
  imports: [
    NgxEchartsDirective,
    DateTimeFmtPipe
  ],
  selector: 'app-card',
  styleUrl: './card.css',
  templateUrl: './card.html',
  host: {class: 'w-full md:w-1/4 min-w-64 shrink-0'}
})
export class Card {
  theme = inject(ThemeService);
  energyMix = input<GenerationPeriod>()
  cleanest = input(false);

  option = computed<EChartsCoreOption>(() => {
    const d = this.energyMix();
    const mix = [...(d?.generationMix ?? [])]
      .filter(m => m.perc > 0)
      .sort(
        (a, b) =>
          Number(CLEAN.includes(b.fuel)) - Number(CLEAN.includes(a.fuel)) ||
          b.perc - a.perc
      );

    return {
      backgroundColor: 'transparent',
      tooltip: { trigger: 'item', valueFormatter: (v: number) => v.toFixed(1) + '%' },
      legend: {
        bottom: 0,
        left: 'center',
        itemWidth: 10,
        itemHeight: 10,
        textStyle: { fontSize: 12 },
      },
      series: [
        {
          name: 'Energy share',
          type: 'pie',
          center: ['50%', '45%'],
          radius: ['50%', '72%'],
          label: { show: false },
          labelLine: { show: false },
          padAngle: 3,
          itemStyle: {
            borderRadius: 5
          },
          data: mix.map(m => ({
            name: m.fuel,
            value: m.perc,
            itemStyle: { color: COLORS[m.fuel] },
          })),
        },
      ],
    };
  });
}
