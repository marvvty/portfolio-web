import { Component, input } from '@angular/core';

@Component({
  selector: 'pw-avatar',
  templateUrl: './avatar.html',
  styleUrl: './avatar.scss',
  host: { role: 'img', '[attr.aria-label]': 'label()' },
})
export class Avatar {
  readonly initials = input.required<string>();
  readonly label = input.required<string>();
}
