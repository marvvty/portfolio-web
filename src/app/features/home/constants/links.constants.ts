import { FooterLink } from '@layout/models/link.model';

export const LINKS = {
  email: 'kopylets.mm@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mykhailo-kopylets',
  github: 'https://github.com/marvvty',
} as const;

export const FOOTER_LINKS: readonly FooterLink[] = [
  { label: 'github', href: LINKS.github, external: true },
  { label: 'linkedin', href: LINKS.linkedin, external: true },
  { label: 'email', href: `mailto:${LINKS.email}`, external: false },
];
