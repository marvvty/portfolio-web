import { Component } from '@angular/core';
import { CURRENT_PROJECT } from '@features/home/constants/profile.constants';
import { Card } from '@shared/ui/card/card';

@Component({
  selector: 'mk-building',
  imports: [Card],
  templateUrl: './building.html',
  styleUrl: './building.scss',
})
export class Building {
  protected readonly project = CURRENT_PROJECT;
}
