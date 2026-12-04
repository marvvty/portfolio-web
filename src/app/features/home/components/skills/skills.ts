import { Component } from '@angular/core';
import {
  LANGUAGES,
  SKILL_GROUPS,
} from '@features/home/constants/skills.constants';
import { Card } from '@shared/ui/card/card';
import { Tag } from '@shared/ui/tag/tag';

@Component({
  selector: 'pw-skills',
  imports: [Card, Tag],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  protected readonly groups = SKILL_GROUPS;
  protected readonly languages = LANGUAGES;
}
