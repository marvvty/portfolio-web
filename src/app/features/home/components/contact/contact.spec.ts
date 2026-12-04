import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Contact } from './contact';

function setup() {
  vi.useFakeTimers();
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(Contact);
  const http = TestBed.inject(HttpTestingController);
  const root: HTMLElement = fixture.nativeElement;
  fixture.detectChanges();

  const cvButton = () => root.querySelector('button') as HTMLButtonElement;

  return {
    label: () => cvButton().textContent?.trim(),
    disabled: () => cvButton().getAttribute('aria-disabled') === 'true',
    alert: () => root.querySelector('[role="alert"]')?.textContent?.trim(),
    email: () => root.querySelector('.contact__email')?.textContent?.trim(),
    clickCv: () => {
      cvButton().click();
      fixture.detectChanges();
    },
    requests: () => http.match('/api/cv').length,
    failRequest: () => {
      http
        .expectOne('/api/cv')
        .flush(new Blob(['boom']), { status: 500, statusText: 'Server Error' });
      fixture.detectChanges();
    },
  };
}

describe('Contact', () => {
  afterEach(() => vi.useRealTimers());

  it('shows the email address as text', () => {
    expect(setup().email()).toBe('kopylets.mm@gmail.com');
  });

  it('offers the CV download while idle', () => {
    const contact = setup();

    expect(contact.label()).toBe('Download CV');
    expect(contact.disabled()).toBe(false);
    expect(contact.alert()).toBeUndefined();
  });

  it('shows a loading label and locks the button while requesting', () => {
    const contact = setup();

    contact.clickCv();

    expect(contact.label()).toBe('Preparing CV…');
    expect(contact.disabled()).toBe(true);
  });

  it('sends one request however often the button is clicked', () => {
    const contact = setup();

    contact.clickCv();
    contact.clickCv();

    expect(contact.requests()).toBe(1);
  });

  it('announces a failed request with an alert', () => {
    const contact = setup();

    contact.clickCv();
    contact.failRequest();

    expect(contact.alert()).toContain("Couldn't download the CV");
  });
});
