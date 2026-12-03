import { Component } from '@angular/core';
import { VALUE_CARDS } from '@features/home/constants/values.constants';
import { Card } from '@shared/ui/card/card';

@Component({
  selector: 'mk-values',
  imports: [Card],
  templateUrl: './values.html',
  styleUrl: './values.scss',
})
export class Values {
  protected readonly cards = VALUE_CARDS;
}
