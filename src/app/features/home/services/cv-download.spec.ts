import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import {
  CV_COOLDOWN_MS,
  CV_FILE_NAME,
  CV_TIMEOUT_MS,
  CV_URL_REVOKE_MS,
} from '@features/home/constants/cv.constants';
import { CvDownload } from './cv-download';

function setup() {
  vi.useFakeTimers();
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()],
  });

  URL.createObjectURL ??= () => '';
  URL.revokeObjectURL ??= () => undefined;
  vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:cv');
  const revoke = vi.spyOn(URL, 'revokeObjectURL').mockReturnValue(undefined);

  const downloads: { href: string; name: string; attached: boolean }[] = [];
  let clickFails = false;
  vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (
    this: HTMLAnchorElement,
  ) {
    if (clickFails) throw new Error('blocked');
    downloads.push({
      href: this.href,
      name: this.download,
      attached: this.isConnected,
    });
  });

  const cv = TestBed.inject(CvDownload);
  const http = TestBed.inject(HttpTestingController);
  const pdf = () => new Blob(['%PDF'], { type: 'application/pdf' });

  return {
    cv,
    downloads,
    revoke,
    pdf,
    failSaving: () => (clickFails = true),
    request: () => http.expectOne('/api/cv'),
    noRequest: () => http.expectNone('/api/cv'),
    leftoverLinks: () => document.querySelectorAll('a[download]').length,
    wait: (ms: number) => vi.advanceTimersByTime(ms),
  };
}

describe('CvDownload', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('asks the api for the CV as a PDF', () => {
    const s = setup();

    s.cv.download();
    const request = s.request();

    expect(request.request.method).toBe('GET');
    expect(request.request.responseType).toBe('blob');
    expect(request.request.headers.get('Accept')).toBe('application/pdf');
    expect(s.cv.loading()).toBe(true);
    expect(s.cv.busy()).toBe(true);
  });

  it('drops repeat clicks while the request is in flight', () => {
    const s = setup();

    s.cv.download();
    s.cv.download();
    s.cv.download();

    expect(s.request()).toBeTruthy();
  });

  it('saves the PDF under the CV file name and revokes the url later', () => {
    const s = setup();

    s.cv.download();
    s.request().flush(s.pdf());

    expect(s.downloads).toEqual([
      { href: 'blob:cv', name: CV_FILE_NAME, attached: true },
    ]);
    expect(s.leftoverLinks()).toBe(0);
    expect(s.cv.failed()).toBe(false);
    expect(s.cv.loading()).toBe(false);

    s.wait(CV_URL_REVOKE_MS - 1);
    expect(s.revoke).not.toHaveBeenCalled();
    s.wait(1);
    expect(s.revoke).toHaveBeenCalledWith('blob:cv');
  });

  it('drops clicks during the cooldown and accepts them afterwards', () => {
    const s = setup();

    s.cv.download();
    s.request().flush(s.pdf());
    s.cv.download();
    s.noRequest();
    expect(s.cv.busy()).toBe(true);

    s.wait(CV_COOLDOWN_MS);
    expect(s.cv.busy()).toBe(false);

    s.cv.download();
    expect(s.request()).toBeTruthy();
  });

  it('fails on a response that is not a PDF', () => {
    const s = setup();

    s.cv.download();
    s.request().flush(new Blob(['<html>'], { type: 'text/html' }));

    expect(s.cv.failed()).toBe(true);
    expect(s.downloads).toEqual([]);
  });

  it('fails on a server error and still waits out the cooldown', () => {
    const s = setup();

    s.cv.download();
    s.request().flush(new Blob(['boom']), {
      status: 500,
      statusText: 'Server Error',
    });

    expect(s.cv.failed()).toBe(true);
    expect(s.cv.loading()).toBe(false);
    s.cv.download();
    s.noRequest();

    s.wait(CV_COOLDOWN_MS);
    expect(s.cv.busy()).toBe(false);
    expect(s.cv.failed()).toBe(true);
  });

  it('fails when the request times out', () => {
    const s = setup();

    s.cv.download();
    s.wait(CV_TIMEOUT_MS);

    expect(s.cv.failed()).toBe(true);
    expect(s.cv.loading()).toBe(false);

    s.wait(CV_COOLDOWN_MS);
    expect(s.cv.busy()).toBe(false);
  });

  it('never stays loading when the browser blocks the download', () => {
    const s = setup();
    s.failSaving();

    s.cv.download();
    s.request().flush(s.pdf());

    expect(s.cv.failed()).toBe(true);
    expect(s.cv.loading()).toBe(false);
    expect(s.leftoverLinks()).toBe(0);
    s.wait(CV_COOLDOWN_MS);
    expect(s.cv.busy()).toBe(false);
    s.wait(CV_URL_REVOKE_MS);
    expect(s.revoke).toHaveBeenCalledWith('blob:cv');
  });

  it('clears the error when the reader tries again', () => {
    const s = setup();

    s.cv.download();
    s.request().flush(new Blob(['boom']), {
      status: 500,
      statusText: 'Server Error',
    });
    s.wait(CV_COOLDOWN_MS);
    s.cv.download();

    expect(s.cv.failed()).toBe(false);
    expect(s.cv.loading()).toBe(true);
  });
});
