import { Component } from '@angular/core';
import { HIGHLIGHTS } from '@features/home/constants/highlights.constants';
import { Card } from '@shared/ui/card/card';
import { Tag } from '@shared/ui/tag/tag';

@Component({
  selector: 'pw-highlights',
  imports: [Card, Tag],
  templateUrl: './highlights.html',
  styleUrl: './highlights.scss',
  host: {
    id: 'highlights',
    role: 'region',
    'aria-labelledby': 'highlights-title',
  },
})
export class Highlights {
  protected readonly items = HIGHLIGHTS;
}
