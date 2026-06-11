import { Component, Input } from '@angular/core';
import { IconComponent } from '../../shared/icon/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-value-card',
  standalone: true,
  imports: [IconComponent, RevealDirective],
  template: `
    <article class="value" appReveal [revealDelay]="delay">
      <span class="value__icon">
        <app-icon [name]="icon"></app-icon>
      </span>
      <div>
        <h3>{{ title }}</h3>
        @if (description) {
          <p>{{ description }}</p>
        }
      </div>
    </article>
  `,
  styles: [`
    :host { display: block; height: 100%; }
    .value {
      display: flex;
      gap: 16px;
      height: 100%;
      padding: 24px;
      border: 1px solid var(--line);
      border-radius: 16px;
      background: linear-gradient(180deg, rgba(255,255,255,.03), rgba(255,255,255,.005));
      transition: border-color .35s var(--ease), transform .35s var(--ease);
    }
    .value:hover { border-color: rgba(139,92,246,.3); transform: translateY(-4px); }
    .value__icon {
      flex: none;
      display: grid; place-items: center;
      width: 46px; height: 46px; border-radius: 12px;
      background: var(--grad-soft);
      border: 1px solid rgba(139,92,246,.25);
      color: var(--purple-bright);
    }
    .value__icon app-icon { width: 23px; height: 23px; }
    .value h3 { font-size: 1.08rem; margin-bottom: 5px; }
    .value p { color: var(--muted); font-size: .92rem; }
  `]
})
export class ValueCardComponent {
  @Input() icon = 'sparkles';
  @Input() title = '';
  @Input() description = '';
  @Input() delay = 0;
}
