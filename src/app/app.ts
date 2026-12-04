import { Component } from '@angular/core';
import { FOOTER_LINKS } from '@features/home/constants/links.constants';
import { NAV_LINKS } from '@features/home/constants/nav.constants';
import { PROFILE } from '@features/home/constants/profile.constants';
import { Home } from '@features/home/pages/home/home';
import { Ambient } from '@layout/ambient/ambient';
import { Footer } from '@layout/footer/footer';
import { Header } from '@layout/header/header';

@Component({
  selector: 'pw-root',
  imports: [Ambient, Footer, Header, Home],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly profile = PROFILE;
  protected readonly navLinks = NAV_LINKS;
  protected readonly footerLinks = FOOTER_LINKS;
}
