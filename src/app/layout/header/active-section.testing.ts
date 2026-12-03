import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActiveSection } from './active-section';

const IDS = ['spec-top', 'spec-experience', 'spec-highlights', 'spec-contact'];
const PAGE_TOPS = [0, 800, 1800, 2800];
const PAGE_HEIGHT = 3000;
const VIEWPORT = 900;

type Restore = () => void;

class ActiveSectionView {
  private readonly service = TestBed.inject(ActiveSection);
  private readonly document = TestBed.inject(DOCUMENT);
  private readonly cleanups: Restore[] = [];
  private scrollY = 0;

  constructor() {
    vi.useFakeTimers();
    this.define(window, 'innerHeight', () => VIEWPORT);
    this.define(window, 'scrollY', () => this.scrollY);
    this.define(
      this.document.documentElement,
      'scrollHeight',
      () => PAGE_HEIGHT,
    );

    IDS.forEach((id, index) => {
      const element = this.document.createElement('div');
      element.id = id;
      element.getBoundingClientRect = () =>
        ({ top: PAGE_TOPS[index] - this.scrollY }) as DOMRect;
      this.document.body.appendChild(element);
      this.cleanups.push(() => element.remove());
    });
  }

  get active(): string {
    return this.service.id();
  }

  start(): void {
    this.service.observe(IDS);
  }

  scrollTo(y: number): void {
    this.scrollY = y;
    window.dispatchEvent(new Event('scroll'));
    vi.advanceTimersByTime(50);
  }

  click(id: string): void {
    this.service.pin(id);
  }

  wheel(): void {
    window.dispatchEvent(new Event('wheel'));
  }

  press(key: string): void {
    window.dispatchEvent(new KeyboardEvent('keydown', { key }));
  }

  destroy(): void {
    this.cleanups.reverse().forEach((restore) => restore());
    vi.useRealTimers();
  }

  private define(target: object, name: string, get: () => number): void {
    const original = Object.getOwnPropertyDescriptor(target, name);
    Object.defineProperty(target, name, { configurable: true, get });
    this.cleanups.push(() => {
      if (original) Object.defineProperty(target, name, original);
      else delete (target as Record<string, unknown>)[name];
    });
  }
}

export function createActiveSection(): ActiveSectionView {
  TestBed.configureTestingModule({ providers: [ActiveSection] });
  return new ActiveSectionView();
}
