import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  NgZone,
  OnDestroy,
  ViewChild
} from '@angular/core';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-counter',
  standalone: true,
  imports: [IconComponent],
  template: `
    <div class="counter">
      @if (icon) {
        <span class="counter__icon"><app-icon [name]="icon"></app-icon></span>
      }
      <div class="counter__value">
        <span class="counter__num">{{ prefix }}<span #num>0</span>{{ suffix }}</span>
        <span class="counter__label">{{ label }}</span>
      </div>
    </div>
  `,
  styleUrl: './counter.component.scss'
})
export class CounterComponent implements AfterViewInit, OnDestroy {
  @Input() target = 0;
  @Input() prefix = '';
  @Input() suffix = '';
  @Input() label = '';
  @Input() icon = '';
  @ViewChild('num') num!: ElementRef<HTMLElement>;

  private observer?: IntersectionObserver;

  constructor(private zone: NgZone) {}

  ngAfterViewInit(): void {
    const el = this.num.nativeElement;
    if (typeof IntersectionObserver === 'undefined') {
      el.textContent = String(this.target);
      return;
    }
    this.observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          this.observer?.disconnect();
          this.zone.runOutsideAngular(() => this.run(el));
        }
      },
      { threshold: 0.4 }
    );
    this.observer.observe(el);
  }

  private run(el: HTMLElement): void {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      el.textContent = String(this.target);
      return;
    }
    const duration = 1600;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(eased * this.target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
