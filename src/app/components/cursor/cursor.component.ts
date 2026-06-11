import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, ViewChild } from '@angular/core';

/**
 * Premium follower cursor: a precise dot + a soft lagging glow ring.
 * Only activates on devices with a fine pointer and hover capability.
 */
@Component({
  selector: 'app-cursor',
  standalone: true,
  template: `
    <div #ring class="cursor-ring" aria-hidden="true"></div>
    <div #dot class="cursor-dot" aria-hidden="true"></div>
  `,
  styleUrl: './cursor.component.scss'
})
export class CursorComponent implements AfterViewInit, OnDestroy {
  @ViewChild('ring') ring!: ElementRef<HTMLElement>;
  @ViewChild('dot') dot!: ElementRef<HTMLElement>;

  private mx = -100;
  private my = -100;
  private rx = -100;
  private ry = -100;
  private raf = 0;
  private enabled = false;
  private cleanup: Array<() => void> = [];

  private readonly interactiveSel =
    'a, button, input, textarea, select, label, .card, .pillar, .package, ' +
    '.client-card, .chip, .badge, .faq__q, .hero-stack__row, [data-cursor]';

  constructor(private zone: NgZone) {}

  ngAfterViewInit(): void {
    if (typeof window === 'undefined') return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine) return;

    this.enabled = true;
    document.body.classList.add('has-cursor');

    this.zone.runOutsideAngular(() => {
      const move = (e: MouseEvent) => {
        this.mx = e.clientX;
        this.my = e.clientY;
        this.dot.nativeElement.style.transform = `translate(${this.mx}px, ${this.my}px)`;
        this.show();
      };
      const over = (e: MouseEvent) => {
        const t = e.target as HTMLElement;
        if (t.closest?.(this.interactiveSel)) this.setActive(true);
      };
      const out = (e: MouseEvent) => {
        const t = e.target as HTMLElement;
        if (t.closest?.(this.interactiveSel)) this.setActive(false);
      };
      const down = () => this.host().classList.add('is-down');
      const up = () => this.host().classList.remove('is-down');
      const leave = () => this.hide();

      document.addEventListener('mousemove', move, { passive: true });
      document.addEventListener('mouseover', over, { passive: true });
      document.addEventListener('mouseout', out, { passive: true });
      document.addEventListener('mousedown', down, { passive: true });
      document.addEventListener('mouseup', up, { passive: true });
      document.addEventListener('mouseleave', leave, { passive: true });

      this.cleanup.push(
        () => document.removeEventListener('mousemove', move),
        () => document.removeEventListener('mouseover', over),
        () => document.removeEventListener('mouseout', out),
        () => document.removeEventListener('mousedown', down),
        () => document.removeEventListener('mouseup', up),
        () => document.removeEventListener('mouseleave', leave)
      );

      const loop = () => {
        this.rx += (this.mx - this.rx) * 0.16;
        this.ry += (this.my - this.ry) * 0.16;
        this.ring.nativeElement.style.transform = `translate(${this.rx}px, ${this.ry}px)`;
        this.raf = requestAnimationFrame(loop);
      };
      this.raf = requestAnimationFrame(loop);
    });
  }

  private host(): HTMLElement {
    return this.ring.nativeElement.parentElement as HTMLElement;
  }
  private setActive(on: boolean): void {
    this.host().classList.toggle('is-active', on);
  }
  private show(): void {
    if (!this.host().classList.contains('is-on')) this.host().classList.add('is-on');
  }
  private hide(): void {
    this.host().classList.remove('is-on');
  }

  ngOnDestroy(): void {
    if (!this.enabled) return;
    cancelAnimationFrame(this.raf);
    this.cleanup.forEach(fn => fn());
    document.body.classList.remove('has-cursor');
  }
}
