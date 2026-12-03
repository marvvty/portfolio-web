import { Component, input, output } from '@angular/core';

export type ButtonVariant = 'primary' | 'outline';

@Component({
  selector: 'mk-button',
  templateUrl: './button.html',
  styleUrl: './button.scss',
})
export class Button {
  readonly label = input.required<string>();
  readonly variant = input<ButtonVariant>('primary');
  readonly href = input<string | null>(null);
  readonly external = input(false);
  readonly disabled = input(false);
  readonly loading = input(false);

  readonly pressed = output();

  protected press(): void {
    if (this.disabled() || this.loading()) return;
    this.pressed.emit();
  }
}
