import { Component, Input, OnDestroy } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.scss'
})
export class HeroSectionComponent implements OnDestroy {
  @Input() eyebrow = '';
  /** Plain text — first part of the headline. */
  @Input() headline = '';
  /** Optional accented (gradient) tail of the headline. */
  @Input() accent = '';
  @Input() subtitle = '';
  @Input() variant: 'home' | 'page' = 'page';
  @Input() hasAside = false;
  @Input() backgroundImage = '';
  @Input() spotlight = false;

  spotX = 50;
  spotY = 50;
  private targetX = 50;
  private targetY = 50;
  private rafId: number | null = null;

  updateSpotlight(event: MouseEvent): void {
    if (!this.spotlight) return;

    const element = event.currentTarget as HTMLElement | null;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    this.targetX = ((event.clientX - rect.left) / rect.width) * 100;
    this.targetY = ((event.clientY - rect.top) / rect.height) * 100;
    this.ensureAnimation();
  }

  resetSpotlight(): void {
    this.targetX = 50;
    this.targetY = 50;
    this.ensureAnimation();
  }

  ngOnDestroy(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
    }
  }

  private ensureAnimation(): void {
    if (this.rafId !== null) return;

    const tick = () => {
      this.spotX += (this.targetX - this.spotX) * 0.16;
      this.spotY += (this.targetY - this.spotY) * 0.16;

      if (Math.abs(this.targetX - this.spotX) < 0.05 && Math.abs(this.targetY - this.spotY) < 0.05) {
        this.spotX = this.targetX;
        this.spotY = this.targetY;
        this.rafId = null;
        return;
      }

      this.rafId = requestAnimationFrame(tick);
    };

    this.rafId = requestAnimationFrame(tick);
  }
}
