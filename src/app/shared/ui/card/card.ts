import { Component, input } from '@angular/core';
import { Tone } from '@shared/ui/tone';
import { Glow } from '@shared/ui/glow/glow';

@Component({
  selector: 'mk-card',
  templateUrl: './card.html',
  styleUrl: './card.scss',
  hostDirectives: [Glow],
  host: { '[attr.data-tone]': 'tone()' },
})
export class Card {
  readonly tone = input<Tone>('violet');
}
