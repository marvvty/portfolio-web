import { Directive, ElementRef, inject, signal } from '@angular/core';

@Directive({
  selector: '[mkGlow]',
  host: {
    '[style.--glow-x]': 'x()',
    '[style.--glow-y]': 'y()',
    '(pointermove)': 'follow($event)',
    '(pointerleave)': 'reset()',
  },
})
export class Glow {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly x = signal<string | null>(null);
  protected readonly y = signal<string | null>(null);

  protected follow(event: PointerEvent): void {
    const box = this.host.nativeElement.getBoundingClientRect();
    this.x.set(`${event.clientX - box.left}px`);
    this.y.set(`${event.clientY - box.top}px`);
  }

  protected reset(): void {
    this.x.set(null);
    this.y.set(null);
  }
}
