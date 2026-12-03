import { Component, input } from '@angular/core';
import { Tone } from '@shared/ui/tone';

@Component({
  selector: 'pw-tag',
  templateUrl: './tag.html',
  styleUrl: './tag.scss',
  host: {
    '[attr.data-tone]': 'tone()',
    '[class.tag--mono]': 'mono()',
  },
})
export class Tag {
  readonly label = input.required<string>();
  readonly tone = input<Tone>('neutral');
  readonly mono = input(false);
}
