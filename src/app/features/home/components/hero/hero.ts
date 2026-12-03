import { Component } from '@angular/core';
import {
  PROFILE,
  PROFILE_TAGS,
} from '@features/home/constants/profile.constants';
import { Avatar } from '@shared/ui/avatar/avatar';
import { Card } from '@shared/ui/card/card';
import { Tag } from '@shared/ui/tag/tag';

@Component({
  selector: 'mk-hero',
  imports: [Avatar, Card, Tag],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  host: { 'aria-labelledby': 'hero-title', role: 'region' },
})
export class Hero {
  protected readonly profile = PROFILE;
  protected readonly tags = PROFILE_TAGS;
}
