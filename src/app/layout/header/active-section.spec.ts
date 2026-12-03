import { createActiveSection } from './active-section.testing';

describe('ActiveSection', () => {
  let section: ReturnType<typeof createActiveSection>;

  beforeEach(() => {
    section = createActiveSection();
    section.start();
  });
  afterEach(() => section.destroy());

  it('starts on the top of the page', () => {
    expect(section.active).toBe('spec-top');
  });

  it('follows the section under the reading line while scrolling', () => {
    section.scrollTo(700);
    expect(section.active).toBe('spec-experience');

    section.scrollTo(1600);
    expect(section.active).toBe('spec-highlights');
  });

  it('reaches the last section at the bottom although it never gets near the line', () => {
    section.scrollTo(2100);
    expect(section.active).toBe('spec-contact');
  });

  it('returns to the top after an instant jump', () => {
    section.scrollTo(2100);
    section.scrollTo(0);
    expect(section.active).toBe('spec-top');
  });

  it('keeps a clicked link active while the page scrolls to it', () => {
    section.click('spec-highlights');
    section.scrollTo(2100);

    expect(section.active).toBe('spec-highlights');
  });

  it.each([['wheel'], ['key']])(
    'follows the page again after the reader scrolls by %s',
    (input) => {
      section.click('spec-highlights');
      section.scrollTo(2100);

      if (input === 'wheel') section.wheel();
      else section.press('PageDown');
      section.scrollTo(2101);

      expect(section.active).toBe('spec-contact');
    },
  );

  it('ignores keys that do not scroll', () => {
    section.click('spec-highlights');
    section.press('a');
    section.scrollTo(2100);

    expect(section.active).toBe('spec-highlights');
  });
});
