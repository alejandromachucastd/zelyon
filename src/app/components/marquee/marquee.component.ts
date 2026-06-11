import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-marquee',
  standalone: true,
  template: `
    <div class="marquee" aria-hidden="true">
      <div class="marquee__track">
        @for (group of [0, 1]; track group) {
          <ul class="marquee__group">
            @for (item of items; track $index) {
              <li>{{ item }}</li>
            }
          </ul>
        }
      </div>
    </div>
  `,
  styleUrl: './marquee.component.scss'
})
export class MarqueeComponent {
  @Input() items: string[] = [];
}
