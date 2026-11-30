import { DateTimeFmtPipe } from './date-time-fmt-pipe';

describe('DateTimeFmtPipe', () => {
  const pipe = new DateTimeFmtPipe();

  it('transform_SummerInstant_ReturnsBritishSummerTime', () => {
    expect(pipe.transform('2026-07-05T08:00:00Z', 'long')).toContain('9.00');
  });

  it('transform_EmptyString_ReturnsEmptyString', () => {
    expect(pipe.transform('')).toBe('');
  });
});
