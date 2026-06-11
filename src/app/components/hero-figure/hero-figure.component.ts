import { Component, Input, OnInit } from '@angular/core';

/**
 * Hero visual. Shows the branded SVG illustration by default and,
 * if a real photo exists at /public/images/hero-<name>.jpg, upgrades to it
 * automatically once it loads (no broken-image flash, no required config).
 */
@Component({
  selector: 'app-hero-figure',
  standalone: true,
  template: `
    <figure class="hero-figure">
      <img [src]="src" [alt]="alt" loading="lazy" />
    </figure>
  `,
  styles: [':host{display:block}']
})
export class HeroFigureComponent implements OnInit {
  @Input() name = '';
  @Input() alt = '';
  src = '';

  ngOnInit(): void {
    this.src = `images/hero-${this.name}.svg`;
    if (typeof Image === 'undefined') return;
    const photo = `images/hero-${this.name}.jpg`;
    const probe = new Image();
    probe.onload = () => (this.src = photo);
    probe.src = photo;
  }
}
