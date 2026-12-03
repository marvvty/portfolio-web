import { TagItem } from '@features/home/models/content.model';

export const PROFILE = {
  name: 'Mykhailo Kopylets',
  initials: 'MK',
  handle: '@marvvty',
  role: 'Frontend Developer (Angular / React)',
  location: 'Cherkasy, Ukraine',
  timeZone: 'Europe/Kyiv',
  summary:
    'Frontend developer with 2.5 years of commercial experience in Angular and React. I build real-time interfaces over WebSockets and MQTT and work beyond the frontend: I built a NestJS notification microservice with Kafka and currently develop a Java Spring Boot service.',
  experienceDuration: '2.5 years',
} as const;

export const PROFILE_TAGS: TagItem[] = [
  { label: 'Angular 22', tone: 'red' },
  { label: 'React', tone: 'blue' },
  { label: '2.5 years', tone: 'violet' },
  { label: 'Real-time', tone: 'neutral' },
];

export const CURRENT_PROJECT = {
  company: 'Homeeho Studio',
  title: 'Session replay for AI-based UX analysis',
} as const;
