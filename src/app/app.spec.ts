import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { App } from './app';

function setup() {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(App);
  const root: HTMLElement = fixture.nativeElement;
  fixture.detectChanges();

  return {
    text: root.textContent ?? '',
    mainLandmarks: root.querySelectorAll('main').length,
    headings: (level: number) =>
      Array.from(root.querySelectorAll(`h${level}`)).map((h) =>
        h.textContent?.trim(),
      ),
    navTargets: () =>
      Array.from(root.querySelectorAll('nav[aria-label="Primary"] a')).map(
        (link) => link.getAttribute('href'),
      ),
    hasId: (id: string) => root.querySelector(`#${id}`) !== null,
  };
}

describe('App', () => {
  it('renders one main landmark and one h1', () => {
    const app = setup();

    expect(app.mainLandmarks).toBe(1);
    expect(app.headings(1)).toEqual(['Mykhailo Kopylets']);
  });

  it('shows every nav section as an in-page anchor', () => {
    expect(setup().navTargets()).toEqual([
      '#top',
      '#experience',
      '#highlights',
      '#contact',
    ]);
  });

  it('has a target for every nav anchor', () => {
    const app = setup();

    for (const id of ['top', 'experience', 'highlights', 'contact']) {
      expect(app.hasId(id)).toBe(true);
    }
  });

  it('does not show a phone number', () => {
    expect(setup().text).not.toMatch(/\+?\d[\d\s()-]{8,}\d/);
  });
});
