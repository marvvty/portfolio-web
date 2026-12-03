import {
  DestroyRef,
  Injectable,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { msToNextMinute } from './clock.utils';

@Injectable({ providedIn: 'root' })
export class Clock {
  private readonly current = signal<Date | null>(null);
  private timer?: ReturnType<typeof setTimeout>;

  readonly now = this.current.asReadonly();

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
    afterNextRender(() => this.tick());
  }

  private tick(): void {
    const now = new Date();
    this.current.set(now);
    this.timer = setTimeout(() => this.tick(), msToNextMinute(now));
  }
}
