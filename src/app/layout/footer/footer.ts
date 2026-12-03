import { Component, input } from '@angular/core';
import { FooterLink } from '@layout/models/link.model';

@Component({
  selector: 'mk-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  readonly name = input.required<string>();
  readonly links = input.required<readonly FooterLink[]>();

  protected readonly year = new Date().getFullYear();
}
