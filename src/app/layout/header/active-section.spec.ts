import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActiveSection } from './active-section';

const IDS = ['spec-top', 'spec-experience', 'spec-highlights', 'spec-contact'];
const PAGE_TOPS = [0, 800, 1800, 2800];
const PAGE_HEIGHT = 3000;
const VIEWPORT = 900;

function setup() {
  vi.useFakeTimers();
  TestBed.configureTestingModule({ providers: [ActiveSection] });
  const service = TestBed.inject(ActiveSection);
  const document = TestBed.inject(DOCUMENT);
  const cleanups: (() => void)[] = [];
  let scrollY = 0;

  const define = (target: object, name: string, get: () => number) => {
    const original = Object.getOwnPropertyDescriptor(target, name);
    Object.defineProperty(target, name, { configurable: true, get });
    cleanups.push(() => {
      if (original) Object.defineProperty(target, name, original);
      else delete (target as Record<string, unknown>)[name];
    });
  };
  define(window, 'innerHeight', () => VIEWPORT);
  define(window, 'scrollY', () => scrollY);
  define(document.documentElement, 'scrollHeight', () => PAGE_HEIGHT);

  IDS.forEach((id, index) => {
    const element = document.createElement('div');
    element.id = id;
    element.getBoundingClientRect = () =>
      ({ top: PAGE_TOPS[index] - scrollY }) as DOMRect;
    document.body.appendChild(element);
    cleanups.push(() => element.remove());
  });

  service.observe(IDS);

  return {
    active: () => service.id(),
    scrollTo: (y: number) => {
      scrollY = y;
      window.dispatchEvent(new Event('scroll'));
      vi.advanceTimersByTime(50);
    },
    click: (id: string) => service.pin(id),
    dispatch: (event: Event) => window.dispatchEvent(event),
    cleanup: () => {
      cleanups.reverse().forEach((restore) => restore());
      vi.useRealTimers();
    },
  };
}

describe('ActiveSection', () => {
  let page: ReturnType<typeof setup>;

  beforeEach(() => (page = setup()));
  afterEach(() => page.cleanup());

  it('starts on the top of the page', () => {
    expect(page.active()).toBe('spec-top');
  });

  it('follows the section under the reading line while scrolling', () => {
    page.scrollTo(700);
    expect(page.active()).toBe('spec-experience');

    page.scrollTo(1600);
    expect(page.active()).toBe('spec-highlights');
  });

  it('reaches the last section at the bottom although it never gets near the line', () => {
    page.scrollTo(2100);
    expect(page.active()).toBe('spec-contact');
  });

  it('returns to the top after an instant jump', () => {
    page.scrollTo(2100);
    page.scrollTo(0);
    expect(page.active()).toBe('spec-top');
  });

  it('keeps a clicked link active while the page scrolls to it', () => {
    page.click('spec-highlights');
    page.scrollTo(2100);

    expect(page.active()).toBe('spec-highlights');
  });

  it.each([
    ['wheel', new Event('wheel')],
    ['touch', new Event('touchmove')],
    ['pointer press', new Event('pointerdown')],
    ['page key', new KeyboardEvent('keydown', { key: 'PageDown' })],
  ])('follows the page again after a %s', (_name, event) => {
    page.click('spec-highlights');
    page.scrollTo(2100);

    page.dispatch(event);
    page.scrollTo(2101);

    expect(page.active()).toBe('spec-contact');
  });

  it('releases the clicked link when the scroll ends without changing it', () => {
    page.click('spec-highlights');
    page.scrollTo(2100);

    page.dispatch(new Event('scrollend'));
    expect(page.active()).toBe('spec-highlights');

    page.scrollTo(2101);
    expect(page.active()).toBe('spec-contact');
  });

  it('ignores keys that do not scroll', () => {
    page.click('spec-highlights');
    page.dispatch(new KeyboardEvent('keydown', { key: 'a' }));
    page.scrollTo(2100);

    expect(page.active()).toBe('spec-highlights');
  });
});
