import { createLocalTime } from './local-time.testing';

describe('LocalTime', () => {
  afterEach(() => vi.useRealTimers());

  it('shows a placeholder and no label before the first browser render', () => {
    const time = createLocalTime({ browser: false });

    expect(time.shown).toBe('--:--');
    expect(time.label).toBeNull();
    expect(time.datetime).toBeNull();
  });

  it('shows Kyiv time with an accessible label after the first render', () => {
    const time = createLocalTime();

    expect(time.shown).toBe('12:05');
    expect(time.label).toBe('12:05');
    expect(time.datetime).toBe('12:05');
  });

  it('names the place', () => {
    expect(createLocalTime().place).toBe('Cherkasy, Ukraine');
  });
});
