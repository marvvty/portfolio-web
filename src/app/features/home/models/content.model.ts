import { Tone } from '@shared/ui/tone';

export interface TagItem {
  label: string;
  tone: Tone;
}

export interface Job {
  id: string;
  initials: string;
  role: string;
  company: string;
  start: string;
  end: string | null;
  location: string;
  summary: string;
  points: string[];
  tech: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export interface Highlight {
  id: string;
  title: string;
  description: string;
  preview: string;
  tech: string;
}

export interface ValueCard {
  id: string;
  title: string;
  tone: Tone;
  points: string[];
}
