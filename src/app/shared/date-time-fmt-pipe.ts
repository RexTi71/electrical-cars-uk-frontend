import { Pipe, PipeTransform } from '@angular/core';
import {DateTime} from 'luxon';

const ZONE = 'Europe/London';
@Pipe({
  name: 'dateTimeFmt',
})
export class DateTimeFmtPipe implements PipeTransform {
  transform(iso: string, format: string = 'short'): string {
    if(!iso) return '';
    const dt = DateTime.fromISO(iso, { zone: ZONE });

    switch (format){
      case 'short':
        return dt.toFormat('d/M/yy, h.mm a'); // 28/11/26, 12.00AM
      case 'long':
        return dt.toFormat('ccc d LLL, h.mma'); // Sat 28 Nov, 12.00AM
      case 'day':
        return dt.toFormat('cccc'); // Saturday
      default:
        return 'Invalid input'
    }

  }
}
