import { Component } from '@angular/core';
import { Contact } from '@features/home/components/contact/contact';
import { CurrentRole } from '@features/home/components/current-role/current-role';
import { Experience } from '@features/home/components/experience/experience';
import { Hero } from '@features/home/components/hero/hero';
import { Highlights } from '@features/home/components/highlights/highlights';
import { LocalTime } from '@features/home/components/local-time/local-time';
import { Skills } from '@features/home/components/skills/skills';
import { Values } from '@features/home/components/values/values';

@Component({
  selector: 'pw-home',
  imports: [
    Contact,
    CurrentRole,
    Experience,
    Hero,
    Highlights,
    LocalTime,
    Skills,
    Values,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}
