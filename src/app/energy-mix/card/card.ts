import {Component, computed, inject, input, OnInit, signal, Signal, WritableSignal} from '@angular/core';
import type { EChartsCoreOption } from 'echarts/core';
import {NgxEchartsDirective} from 'ngx-echarts';
import {ThemeService} from '../../theme-switch/theme-service';
import {GenerationPeriod} from '../generation-period';
import {DateTime} from 'luxon';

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
    NgxEchartsDirective
  ],
  selector: 'app-card',
  styleUrl: './card.css',
  templateUrl: './card.html',
  host: {class: 'w-full md:w-1/4 min-w-64 shrink-0'}
})
export class Card {
  private ZONE = 'Europe/London';
  theme = inject(ThemeService);
  energyMix = input<GenerationPeriod>()
  cleanest = input(false);

  fmt(iso: string) {
    return DateTime.fromISO(iso, { zone: this.ZONE }).toFormat("cccc");
  }

  option = computed<EChartsCoreOption>(() => {
    const d = this.energyMix();
    const mix = [...(d?.generationMix ?? [])].sort(
      (a, b) =>
        Number(CLEAN.includes(b.fuel)) - Number(CLEAN.includes(a.fuel)) ||
        b.perc - a.perc
    );
    const clean = d?.cleanEnergyShare ?? 0;

    return {
      backgroundColor: 'transparent',
      tooltip: { trigger: 'item', valueFormatter: (v: number) => v.toFixed(1) + '%' },
      series: [
        {
          name: 'Clean share',
          type: 'pie',
          radius: ['18%', '32%'],
          label: { show: false },
          labelLine: { show: false },
          data: [
            { name: 'Clean', value: clean, itemStyle: { color: '#16a34a' } },
            { name: 'Not clean', value: 100 - clean, itemStyle: { color: '#9ca3af' } },
          ],
        },
        {
          name: 'Energy share',
          type: 'pie',
          radius: ['48%', '70%'],
          avoidLabelOverlap: false,
          label: { show: false },
          labelLine: { show: false },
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
