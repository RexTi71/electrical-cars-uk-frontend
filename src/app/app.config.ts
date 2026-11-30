import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import {provideRouter, withComponentInputBinding, withInMemoryScrolling} from '@angular/router';
import { routes } from './app.routes';

import { provideEchartsCore } from 'ngx-echarts';
import * as echarts from 'echarts/core';
import { PieChart } from 'echarts/charts';
import {TooltipComponent, LegendComponent, TitleComponent} from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';
import {provideHttpClient, withInterceptors} from '@angular/common/http';
import {globalErrorHandler} from './shared/global-error-handler';

echarts.use([PieChart, TooltipComponent, LegendComponent, CanvasRenderer]);

export const appConfig: ApplicationConfig = {

  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptors([globalErrorHandler])),
    provideRouter(routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ anchorScrolling: 'enabled'})),
    provideEchartsCore({ echarts }),
  ]
};
