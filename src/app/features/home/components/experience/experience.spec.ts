import { TestBed } from '@angular/core/testing';
import { Experience } from './experience';

function setup() {
  const fixture = TestBed.createComponent(Experience);
  const root: HTMLElement = fixture.nativeElement;
  fixture.detectChanges();

  const buttons = () =>
    Array.from(root.querySelectorAll<HTMLButtonElement>('.experience__toggle'));

  return {
    roles: () => buttons().map((button) => button.textContent),
    expanded: () => buttons().map((b) => b.getAttribute('aria-expanded')),
    panels: () => root.querySelectorAll('.experience__panel').length,
    openPanelText: () =>
      root.querySelector('.experience__panel')?.textContent ?? '',
    controls: (index: number) => buttons()[index].getAttribute('aria-controls'),
    exists: (id: string | null) =>
      id !== null && !!root.querySelector(`#${id}`),
    click: (index: number) => {
      buttons()[index].click();
      fixture.detectChanges();
    },
  };
}

describe('Experience', () => {
  it('lists both jobs with the first one open', () => {
    const experience = setup();

    expect(experience.roles()).toHaveLength(2);
    expect(experience.expanded()).toEqual(['true', 'false']);
    expect(experience.panels()).toBe(1);
    expect(experience.openPanelText()).toContain('real-time chat');
  });

  it('points the open button at an existing panel', () => {
    const experience = setup();

    expect(experience.exists(experience.controls(0))).toBe(true);
  });

  it('does not point a closed button at a missing panel', () => {
    expect(setup().controls(1)).toBeNull();
  });

  it('opens another job and closes the previous one', () => {
    const experience = setup();

    experience.click(1);

    expect(experience.expanded()).toEqual(['false', 'true']);
    expect(experience.panels()).toBe(1);
    expect(experience.openPanelText()).toContain('product catalog');
  });

  it('collapses the open job when its button is pressed again', () => {
    const experience = setup();

    experience.click(0);

    expect(experience.expanded()).toEqual(['false', 'false']);
    expect(experience.panels()).toBe(0);
  });
});
