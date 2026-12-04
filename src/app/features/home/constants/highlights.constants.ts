import { Highlight } from '@features/home/models/content.model';

export const HIGHLIGHTS: Highlight[] = [
  {
    id: 'chat',
    title: 'Real-time chat',
    description:
      'Chat between clients and designers, built into the client app and the designer portal.',
    tech: ['MQTT', 'WebSockets'],
  },
  {
    id: 'notifications',
    title: 'Notification service',
    description:
      'A NestJS notification microservice with Kafka that delivers product events to users in real time.',
    tech: ['NestJS', 'Kafka'],
  },
  {
    id: 'replay',
    title: 'Session replay',
    description:
      'Session capture in the client app with storage in a Java service, for AI-based UX and bug analysis.',
    tech: ['Angular', 'Java'],
  },
];
