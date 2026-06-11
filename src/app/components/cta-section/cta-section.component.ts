import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../../shared/icon/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-cta-section',
  standalone: true,
  imports: [RouterLink, IconComponent, RevealDirective],
  template: `
    <section class="section">
      <div class="container">
        <div class="cta" appReveal>
          <div class="cta__glow"></div>
          <div class="cta__content">
            @if (eyebrow) {
              <span class="eyebrow">{{ eyebrow }}</span>
            }
            <h2>{{ title }}</h2>
            @if (text) {
              <p>{{ text }}</p>
            }
            <div class="cta__actions">
              <a [routerLink]="primaryLink" class="btn btn-primary">
                {{ primaryLabel }}
                <app-icon name="arrowRight"></app-icon>
              </a>
              @if (secondaryLabel) {
                <a [routerLink]="secondaryLink" class="btn btn-outline">{{ secondaryLabel }}</a>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrl: './cta-section.component.scss'
})
export class CtaSectionComponent {
  @Input() eyebrow = '';
  @Input() title = '';
  @Input() text = '';
  @Input() primaryLabel = 'Solicitar cotización';
  @Input() primaryLink = '/contacto';
  @Input() secondaryLabel = '';
  @Input() secondaryLink = '/';
}
