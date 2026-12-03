import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Clock } from '@shared/services/clock';
import { LocalTime } from './local-time';

function setup(options: { browser: boolean } = { browser: true }) {
  vi.useFakeTimers({ now: new Date('2026-01-15T10:05:30Z') });
  if (!options.browser) {
    TestBed.overrideProvider(Clock, { useValue: { now: signal(null) } });
  }
  const fixture = TestBed.createComponent(LocalTime);
  const root: HTMLElement = fixture.nativeElement;
  fixture.detectChanges();
  const clock = root.querySelector('time') as HTMLElement;

  return {
    shown: (clock.textContent ?? '').replace(/\s/g, ''),
    label: clock.getAttribute('aria-label'),
    datetime: clock.getAttribute('datetime'),
    place: root.querySelector('.local-time__place')?.textContent,
  };
}

describe('LocalTime', () => {
  afterEach(() => vi.useRealTimers());

  it('shows a placeholder and no label before the first browser render', () => {
    const time = setup({ browser: false });

    expect(time.shown).toBe('--:--');
    expect(time.label).toBeNull();
    expect(time.datetime).toBeNull();
  });

  it('shows Kyiv time with an accessible label after the first render', () => {
    const time = setup();

    expect(time.shown).toBe('12:05');
    expect(time.label).toBe('12:05');
    expect(time.datetime).toBe('12:05');
  });

  it('names the place', () => {
    expect(setup().place).toBe('Cherkasy, Ukraine');
  });
});
