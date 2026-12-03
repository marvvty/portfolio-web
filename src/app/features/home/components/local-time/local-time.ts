import { Component, computed, inject } from '@angular/core';
import { PROFILE } from '@features/home/constants/profile.constants';
import { Clock } from '@shared/services/clock';
import { clockParts } from '@shared/services/clock.utils';
import { Card } from '@shared/ui/card/card';

@Component({
  selector: 'mk-local-time',
  imports: [Card],
  templateUrl: './local-time.html',
  styleUrl: './local-time.scss',
})
export class LocalTime {
  protected readonly location = PROFILE.location;
  private readonly clock = inject(Clock);

  protected readonly parts = computed(() => {
    const now = this.clock.now();
    return now ? clockParts(now, PROFILE.timeZone) : null;
  });
  protected readonly time = computed(() => {
    const parts = this.parts();
    return parts ? `${parts.hours}:${parts.minutes}` : null;
  });
}
