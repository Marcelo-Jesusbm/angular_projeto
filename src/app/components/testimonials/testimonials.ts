import { Component, ElementRef, AfterViewInit, Renderer2, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-testimonials',
  imports: [],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Testimonials implements AfterViewInit{
  constructor(private host: ElementRef, private renderer: Renderer2){}

  ngAfterViewInit(){
    try{
      const el = this.host.nativeElement.querySelector('.testimonials');
      if(!el) return;
      const obs = new IntersectionObserver((entries, observer) =>{
        entries.forEach(e =>{
          if(e.isIntersecting){
            this.renderer.addClass(el, 'in-view');
            observer.disconnect();
          }
        });
      }, { threshold: 0.12 });
      obs.observe(el);
    }catch(err){ }
  }
}
