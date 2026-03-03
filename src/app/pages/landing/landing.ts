import { Component, ChangeDetectionStrategy } from '@angular/core';
import {Cta} from '../../components/cta/cta';
import {Testimonials} from '../../components/testimonials/testimonials';
import {Benefits} from '../../components/benefits/benefits';
import {Hero} from '../../components/hero/hero';

@Component({
  selector: 'app-landing',
  imports: [
    Cta,
    Testimonials,
    Benefits,
    Hero
  ],
  templateUrl: './landing.html',
  styleUrl: './landing.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Landing {

}
