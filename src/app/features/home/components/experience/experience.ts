import { Component, signal } from '@angular/core';
import { JOBS } from '@features/home/constants/experience.constants';
import { PROFILE } from '@features/home/constants/profile.constants';
import { Card } from '@shared/ui/card/card';
import { Tag } from '@shared/ui/tag/tag';

@Component({
  selector: 'pw-experience',
  imports: [Card, Tag],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
  host: {
    id: 'experience',
    role: 'region',
    'aria-labelledby': 'experience-title',
  },
})
export class Experience {
  protected readonly jobs = JOBS;
  protected readonly duration = PROFILE.experience;

  protected readonly openId = signal<string | null>(JOBS[0].id);

  protected toggle(id: string): void {
    this.openId.update((open) => (open === id ? null : id));
  }
}
