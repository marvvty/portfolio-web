import {
  DOCUMENT,
  DestroyRef,
  Injectable,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  animationFrameScheduler,
  auditTime,
  filter,
  fromEvent,
  merge,
} from 'rxjs';

const ACTIVE_LINE = 0.4;
const BOTTOM_TOLERANCE = 2;
const SCROLL_KEYS = new Set([
  'ArrowUp',
  'ArrowDown',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  ' ',
]);

@Injectable()
export class ActiveSection {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly current = signal('');
  private ids: string[] = [];
  private pinned = false;

  readonly id = this.current.asReadonly();

  observe(ids: string[]): void {
    this.ids = ids;
    this.current.set(this.resolve());

    const view = this.document.defaultView;
    if (!view) return;

    merge(
      fromEvent(view, 'scroll', { passive: true }),
      fromEvent(view, 'resize'),
    )
      .pipe(
        auditTime(0, animationFrameScheduler),
        filter(() => !this.pinned),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => this.current.set(this.resolve()));

    merge(
      fromEvent(view, 'wheel', { passive: true }),
      fromEvent(view, 'pointerdown'),
      fromEvent(view, 'scrollend'),
      fromEvent(view, 'touchmove', { passive: true }),
      fromEvent<KeyboardEvent>(view, 'keydown').pipe(
        filter((event) => SCROLL_KEYS.has(event.key)),
      ),
    )
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => (this.pinned = false));
  }

  pin(id: string): void {
    this.pinned = true;
    this.current.set(id);
  }

  private resolve(): string {
    const view = this.document.defaultView;
    const first = this.ids[0] ?? '';
    if (!view) return first;

    const root = this.document.documentElement;
    if (
      view.innerHeight + view.scrollY >=
      root.scrollHeight - BOTTOM_TOLERANCE
    ) {
      return this.ids[this.ids.length - 1] ?? first;
    }

    let active = first;
    for (const id of this.ids) {
      const top = this.document.getElementById(id)?.getBoundingClientRect().top;
      if (top !== undefined && top <= view.innerHeight * ACTIVE_LINE) {
        active = id;
      }
    }
    return active;
  }
}
