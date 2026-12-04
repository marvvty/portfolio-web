import { Job } from '@features/home/models/content.model';

export const JOBS: Job[] = [
  {
    id: 'homeeho',
    initials: 'HS',
    role: 'Frontend Developer',
    company: 'Homeeho Studio',
    start: '05/2026',
    end: null,
    location: 'Remote',
    summary:
      'Interior design product with a microservice backend (Java/Kotlin, NestJS, Python, Kafka). Team of 5, 2 on frontend.',
    points: [
      'Built real-time chat between clients and designers in the client app and the designer portal',
      'Developed the design order flow for clients: multi-step form, order lists with search and filtering',
      'Implemented login and session handling: secure sessions, the app waits for the session before rendering',
      'Co-developed internal portals for admins and designers with role-based access (React)',
      'Built a notification service that delivers product events to users in real time',
      'Co-developing session replay for AI-based UX and bug analysis: capturing sessions in the client app and storing them in a Java service',
      'Took part in code review and API contracts with the backend team',
    ],
    tech: [
      'Angular 22',
      'Signals',
      'NgRx',
      'MQTT',
      'React',
      'NestJS',
      'Kafka',
      'Spring Boot',
    ],
  },
  {
    id: 'schwedenelch',
    initials: 'SE',
    role: 'Angular Developer',
    company: 'Schwedenelch',
    start: '03/2024',
    end: '05/2026',
    location: 'Remote',
    summary: 'Certified auto parts platform, Dortmund (DE).',
    points: [
      'Developed the product catalog with search, filtering and pagination',
      'Built the cart and checkout with dynamic form validation',
      'Led the refactoring from a monolith to a component architecture to make new features faster to build',
      'Covered key user flows with unit and e2e tests',
    ],
    tech: ['Angular', 'RxJS', 'NgRx', 'SCSS', 'Playwright'],
  },
];
