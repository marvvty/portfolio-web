import { TestBed } from '@angular/core/testing';
import { Clock } from './clock';

class ClockView {
  private readonly clock = TestBed.inject(Clock);

  constructor(startsAt: string) {
    vi.useFakeTimers({ now: new Date(startsAt) });
  }

  get now(): Date | null {
    return this.clock.now();
  }

  render(): void {
    TestBed.tick();
  }

  advance(ms: number): void {
    vi.advanceTimersByTime(ms);
  }

  destroy(): void {
    TestBed.resetTestingModule();
  }
}

export function createClock(startsAt = '2026-01-15T10:00:00.250Z'): ClockView {
  return new ClockView(startsAt);
}
