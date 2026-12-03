import { Component, afterNextRender, inject, input } from '@angular/core';
import { NavLink } from '@layout/models/link.model';
import { ActiveSection } from './active-section';

@Component({
  selector: 'mk-header',
  templateUrl: './header.html',
  styleUrl: './header.scss',
  providers: [ActiveSection],
})
export class Header {
  readonly handle = input.required<string>();
  readonly zone = input.required<string>();
  readonly links = input.required<NavLink[]>();

  private readonly section = inject(ActiveSection);
  protected readonly active = this.section.id;

  protected select(id: string): void {
    this.section.pin(id);
  }

  constructor() {
    afterNextRender(() => this.section.observe(this.links().map((l) => l.id)));
  }
}
