import {Component, computed, inject, input, OnInit, signal, Signal, WritableSignal} from '@angular/core';
import type { EChartsCoreOption } from 'echarts/core';
import {NgxEchartsDirective} from 'ngx-echarts';
import {ThemeService} from '../../theme-switch/theme-service';
import {EnergyMixService} from '../energy-mix-service';
import {FuelShare, GenerationPeriod} from '../generation-period';
import {map} from 'rxjs';

@Component({
  imports: [
    NgxEchartsDirective
  ],
  selector: 'app-card',
  styleUrl: './card.css',
  templateUrl: './card.html',
  host: {class: 'w-full md:w-1/4 min-w-64 shrink-0'}
})
export class Card implements OnInit{

  theme = inject(ThemeService);
  private energyMixService = inject(EnergyMixService);
  day = input(0);
  dayText = signal("Day");
  energyShare = signal(50);
  fuelShare: WritableSignal<FuelShare[] | null> = signal(null);

  ngOnInit(): void {
    this.energyMixService.getDataForDay(this.day())
      .subscribe(res => {
        this.dayText.set(res.day);
        this.energyShare.set(res.cleanEnergyShare)
        this.fuelShare.set(res.generationMix)
      });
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
      data: (this.fuelShare() ?? []).map(m => ({ name: m.fuel, value: m.perc })),
    }],
  }));
}
