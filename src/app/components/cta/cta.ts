import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-cta',
  imports: [],
  templateUrl: './cta.html',
  styleUrl: './cta.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Cta {
  onPrimary(){
    // placeholder for navigation or open modal
    console.log('primary clicked');
  }
}
