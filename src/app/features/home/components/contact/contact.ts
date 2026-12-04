import { Component, inject } from '@angular/core';
import { LINKS } from '@features/home/constants/links.constants';
import { CvDownload } from '@features/home/services/cv-download';
import { Button } from '@shared/ui/button/button';

@Component({
  selector: 'pw-contact',
  imports: [Button],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  host: {
    id: 'contact',
    role: 'region',
    'aria-labelledby': 'contact-title',
  },
})
export class Contact {
  protected readonly links = LINKS;
  protected readonly cv = inject(CvDownload);
}
