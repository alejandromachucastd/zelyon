import { Component, Input } from '@angular/core';
import { IconComponent } from '../../shared/icon/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-promo-section',
  standalone: true,
  imports: [IconComponent, RevealDirective],
  templateUrl: './promo-section.component.html',
  styleUrl: './promo-section.component.scss'
})
export class PromoSectionComponent {
  @Input() eyebrow = '';
  @Input() title = '';
  @Input() paragraphs: string[] = [];
  @Input() points: string[] = [];
  @Input() icon = 'sparkles';
  @Input() badge = '';
  @Input() reversed = false;
  @Input() variant: 'cyan' | 'purple' = 'cyan';
}
