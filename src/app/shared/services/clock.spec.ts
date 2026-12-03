import { createClock } from './clock.testing';

describe('Clock', () => {
  afterEach(() => vi.useRealTimers());

  it('has no time before the first browser render', () => {
    expect(createClock().now).toBeNull();
  });

  it('starts ticking after the first render', () => {
    const clock = createClock();

    clock.render();

    expect(clock.now?.toISOString()).toBe('2026-01-15T10:00:00.250Z');
  });

  it('ticks on every whole minute', () => {
    const clock = createClock();
    clock.render();

    clock.advance(59750);
    expect(clock.now?.toISOString()).toBe('2026-01-15T10:01:00.000Z');

    clock.advance(60000);
    expect(clock.now?.toISOString()).toBe('2026-01-15T10:02:00.000Z');
  });

  it('stops ticking once destroyed', () => {
    const clock = createClock();
    clock.render();

    clock.destroy();
    clock.advance(120000);

    expect(clock.now?.toISOString()).toBe('2026-01-15T10:00:00.250Z');
  });
});
