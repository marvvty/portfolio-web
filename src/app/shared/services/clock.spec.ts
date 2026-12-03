import { TestBed } from '@angular/core/testing';
import { Clock } from './clock';

function setup() {
  vi.useFakeTimers({ now: new Date('2026-01-15T10:00:00.250Z') });
  const clock = TestBed.inject(Clock);

  return {
    now: () => clock.now()?.toISOString(),
    render: () => TestBed.tick(),
    advance: (ms: number) => vi.advanceTimersByTime(ms),
    destroy: () => TestBed.resetTestingModule(),
  };
}

describe('Clock', () => {
  afterEach(() => vi.useRealTimers());

  it('has no time before the first browser render', () => {
    expect(setup().now()).toBeUndefined();
  });

  it('starts ticking after the first render', () => {
    const clock = setup();

    clock.render();

    expect(clock.now()).toBe('2026-01-15T10:00:00.250Z');
  });

  it('ticks on every whole minute', () => {
    const clock = setup();
    clock.render();

    clock.advance(59750);
    expect(clock.now()).toBe('2026-01-15T10:01:00.000Z');

    clock.advance(60000);
    expect(clock.now()).toBe('2026-01-15T10:02:00.000Z');
  });

  it('stops ticking once destroyed', () => {
    const clock = setup();
    clock.render();

    clock.destroy();
    clock.advance(120000);

    expect(clock.now()).toBe('2026-01-15T10:00:00.250Z');
  });
});
