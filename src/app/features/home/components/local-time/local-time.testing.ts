import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { Clock } from '@shared/services/clock';
import { LocalTime } from './local-time';

class LocalTimeView {
  private readonly fixture: ComponentFixture<LocalTime>;

  constructor(now: string, browser: boolean) {
    vi.useFakeTimers({ now: new Date(now) });
    if (!browser) {
      TestBed.overrideProvider(Clock, { useValue: { now: signal(null) } });
    }
    this.fixture = TestBed.createComponent(LocalTime);
    this.fixture.detectChanges();
  }

  private get clock(): HTMLElement {
    return this.fixture.nativeElement.querySelector('time');
  }

  get shown(): string {
    return (this.clock.textContent ?? '').replace(/\s/g, '');
  }

  get label(): string | null {
    return this.clock.getAttribute('aria-label');
  }

  get datetime(): string | null {
    return this.clock.getAttribute('datetime');
  }

  get place(): string {
    return this.fixture.nativeElement.querySelector('.local-time__place')
      .textContent;
  }
}

export function createLocalTime(
  options: { browser?: boolean; now?: string } = {},
): LocalTimeView {
  return new LocalTimeView(
    options.now ?? '2026-01-15T10:05:30Z',
    options.browser ?? true,
  );
}
