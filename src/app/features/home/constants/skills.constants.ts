import { SkillGroup } from '@features/home/models/content.model';

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    items: [
      'Angular 17-22 (Signals, NgRx, RxJS)',
      'React (TanStack Query, React Hook Form, Zod)',
      'TypeScript',
      'HTML',
      'SCSS',
      'Tailwind',
      'WebSockets',
      'MQTT',
      'SSR',
    ],
  },
  {
    id: 'backend',
    title: 'Backend and tools',
    items: [
      'NestJS',
      'Java Spring Boot (basic)',
      'Kafka',
      'PostgreSQL',
      'Redis',
      'Docker',
      'Git',
      'Vitest',
      'Playwright',
    ],
  },
];

export const LANGUAGES = [
  { name: 'Ukrainian', level: 'Native' },
  { name: 'English', level: 'B1' },
] as const;
