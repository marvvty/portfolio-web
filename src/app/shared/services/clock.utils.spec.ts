import { clockParts, msToNextMinute } from './clock.utils';

describe('clockParts', () => {
  it('shows Kyiv winter time as UTC+2', () => {
    const date = new Date('2026-01-15T10:05:09Z');
    expect(clockParts(date, 'Europe/Kyiv')).toEqual({
      hours: '12',
      minutes: '05',
    });
  });

  it('shows Kyiv summer time as UTC+3', () => {
    const date = new Date('2026-07-15T10:05:09Z');
    expect(clockParts(date, 'Europe/Kyiv').hours).toBe('13');
  });

  it('uses 00 for midnight, never 24', () => {
    const date = new Date('2026-01-15T22:00:00Z');
    expect(clockParts(date, 'Europe/Kyiv').hours).toBe('00');
  });

  it('follows the requested time zone', () => {
    const date = new Date('2026-01-15T10:00:00Z');
    expect(clockParts(date, 'UTC').hours).toBe('10');
  });
});

describe('msToNextMinute', () => {
  it('returns the time left in the current minute', () => {
    expect(msToNextMinute(new Date('2026-01-15T10:00:30.250Z'))).toBe(29750);
  });

  it('waits a full minute right on the boundary', () => {
    expect(msToNextMinute(new Date('2026-01-15T10:00:00.000Z'))).toBe(60000);
  });
});
