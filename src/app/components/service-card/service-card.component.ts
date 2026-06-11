import { Component, Input } from '@angular/core';
import { IconComponent } from '../../shared/icon/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-service-card',
  standalone: true,
  imports: [IconComponent, RevealDirective],
  template: `
    <article class="card service" appReveal [revealDelay]="delay">
      <span class="icon-chip" [class.icon-chip--purple]="variant === 'purple'">
        <app-icon [name]="icon"></app-icon>
      </span>
      <h3>{{ title }}</h3>
      @if (description) {
        <p>{{ description }}</p>
      }
    </article>
  `,
  styles: [`
    :host { display: block; height: 100%; }
    .service { height: 100%; }
    .service h3 { font-size: 1.18rem; margin-bottom: 8px; }
    .service p { color: var(--muted); font-size: 0.95rem; }
  `]
})
export class ServiceCardComponent {
  @Input() icon = 'sparkles';
  @Input() title = '';
  @Input() description?: string;
  @Input() variant: 'cyan' | 'purple' = 'cyan';
  @Input() delay = 0;
}
