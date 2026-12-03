import { ValueCard } from '@features/home/models/content.model';

export const VALUE_CARDS: ValueCard[] = [
  {
    id: 'product',
    title: 'Product teams',
    tone: 'blue',
    points: [
      'Real-time chat between clients and designers',
      'Order flow with multi-step forms, search and filtering',
      'Secure login and session handling',
    ],
  },
  {
    id: 'beyond',
    title: 'Beyond the frontend',
    tone: 'yellow',
    points: [
      'NestJS and Kafka notification service',
      'Java Spring Boot service development',
      'API contracts and code review with the backend team',
    ],
  },
];
