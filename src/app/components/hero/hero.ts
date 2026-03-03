import { Component, ElementRef, AfterViewInit, ChangeDetectionStrategy, Renderer2 } from '@angular/core';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Hero implements AfterViewInit{
  constructor(private host: ElementRef, private renderer: Renderer2){}

  ngAfterViewInit(){
    try{
      const el = this.host.nativeElement.querySelector('.hero');
      if(!el) return;
      const obs = new IntersectionObserver((entries, observer) =>{
        entries.forEach(e => {
          if(e.isIntersecting){
            this.renderer.addClass(el, 'in-view');
            observer.disconnect();
          }
        });
      }, { threshold: 0.15 });
      obs.observe(el);
    }catch(err){ /* graceful fallback */ }
  }
}
