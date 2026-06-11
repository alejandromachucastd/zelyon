import { Component, Input } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-section-header',
  standalone: true,
  imports: [RevealDirective],
  template: `
    <div class="section-head" [class.section-head--center]="align === 'center'" appReveal>
      @if (eyebrow) {
        <span class="eyebrow">{{ eyebrow }}</span>
      }
      <h2 [innerHTML]="heading"></h2>
      @if (sub) {
        <p>{{ sub }}</p>
      }
    </div>
  `
})
export class SectionHeaderComponent {
  @Input() eyebrow = '';
  @Input() heading = '';
  @Input() sub = '';
  @Input() align: 'left' | 'center' = 'center';
}
