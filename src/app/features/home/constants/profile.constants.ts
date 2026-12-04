import { TagItem } from '@features/home/models/content.model';

export const PROFILE = {
  name: 'Mykhailo Kopylets',
  initials: 'MK',
  handle: '@marvvty',
  timeZone: 'Europe/Kyiv',
  experience: '2.5 years',
} as const;

export const PROFILE_TAGS: TagItem[] = [
  { label: 'Angular 22', tone: 'red' },
  { label: 'React', tone: 'blue' },
  { label: PROFILE.experience, tone: 'violet' },
  { label: 'Real-time', tone: 'neutral' },
];
