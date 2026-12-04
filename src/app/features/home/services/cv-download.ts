import { HttpClient } from '@angular/common/http';
import { DOCUMENT, Injectable, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  EMPTY,
  Observable,
  Subject,
  catchError,
  concat,
  defer,
  exhaustMap,
  finalize,
  ignoreElements,
  tap,
  timeout,
  timer,
} from 'rxjs';
import { environment } from '@env/environment';
import {
  CV_COOLDOWN_MS,
  CV_FILE_NAME,
  CV_MIME_TYPE,
  CV_TIMEOUT_MS,
  CV_URL_REVOKE_MS,
} from '@features/home/constants/cv.constants';

type Phase = 'idle' | 'loading' | 'cooldown';

@Injectable({ providedIn: 'root' })
export class CvDownload {
  private readonly http = inject(HttpClient);
  private readonly document = inject(DOCUMENT);

  private readonly clicks = new Subject<void>();
  private readonly phase = signal<Phase>('idle');
  private readonly error = signal(false);

  readonly loading = computed(() => this.phase() === 'loading');
  readonly failed = this.error.asReadonly();
  readonly busy = computed(() => this.phase() !== 'idle');

  constructor() {
    this.clicks
      .pipe(
        exhaustMap(() => {
          this.error.set(false);
          this.phase.set('loading');
          return concat(this.request(), this.cooldown()).pipe(
            finalize(() => this.phase.set('idle')),
          );
        }),
        takeUntilDestroyed(),
      )
      .subscribe();
  }

  download(): void {
    this.clicks.next();
  }

  private request(): Observable<never> {
    return this.http
      .get(`${environment.apiUrl}/cv`, {
        responseType: 'blob',
        headers: { Accept: CV_MIME_TYPE },
      })
      .pipe(
        timeout(CV_TIMEOUT_MS),
        tap((blob) => {
          if (!blob.type.startsWith(CV_MIME_TYPE)) throw new Error('Not a PDF');
          this.triggerDownload(blob);
        }),
        ignoreElements(),
        catchError(() => {
          this.error.set(true);
          return EMPTY;
        }),
      );
  }

  private cooldown(): Observable<never> {
    return defer(() => {
      this.phase.set('cooldown');
      return timer(CV_COOLDOWN_MS).pipe(ignoreElements());
    });
  }

  private triggerDownload(blob: Blob): void {
    const url = URL.createObjectURL(blob);
    const link = this.document.createElement('a');

    link.href = url;
    link.download = CV_FILE_NAME;
    link.hidden = true;
    this.document.body.appendChild(link);
    setTimeout(() => URL.revokeObjectURL(url), CV_URL_REVOKE_MS);
    try {
      link.click();
    } finally {
      link.remove();
    }
  }
}
