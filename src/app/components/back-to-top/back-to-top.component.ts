import { Component, HostListener } from '@angular/core';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-back-to-top',
  standalone: true,
  imports: [IconComponent],
  template: `
    <button
      class="to-top"
      type="button"
      [class.is-visible]="visible"
      (click)="scrollTop()"
      aria-label="Volver arriba"
    >
      <span class="to-top__ring"></span>
      <app-icon name="arrowUp"></app-icon>
    </button>
  `,
  styleUrl: './back-to-top.component.scss'
})
export class BackToTopComponent {
  visible = false;

  @HostListener('window:scroll')
  onScroll(): void {
    this.visible = window.scrollY > 480;
  }

  scrollTop(): void {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  }
}
