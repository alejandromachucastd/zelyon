import { Component, Input } from '@angular/core';
import { FaqItem } from '../../shared/models';
import { IconComponent } from '../../shared/icon/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-faq-accordion',
  standalone: true,
  imports: [IconComponent, RevealDirective],
  templateUrl: './faq-accordion.component.html',
  styleUrl: './faq-accordion.component.scss'
})
export class FaqAccordionComponent {
  @Input() items: FaqItem[] = [];
  openIndex = 0;

  toggle(i: number): void {
    this.openIndex = this.openIndex === i ? -1 : i;
  }
}
