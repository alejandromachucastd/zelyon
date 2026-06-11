import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, ViewChild } from '@angular/core';

interface P { x: number; y: number; vx: number; vy: number; r: number; c: string; }

/**
 * Subtle tech particle field rendered on a fixed full-screen canvas.
 * Disabled on small screens, coarse pointers and reduced-motion for performance.
 */
@Component({
  selector: 'app-particles',
  standalone: true,
  template: `<canvas #cv class="particles" aria-hidden="true"></canvas>`,
  styles: [`
    .particles {
      position: fixed;
      inset: 0;
      z-index: -1;
      width: 100%;
      height: 100%;
      pointer-events: none;
      opacity: 0.3;
    }
  `]
})
export class ParticlesComponent implements AfterViewInit, OnDestroy {
  @ViewChild('cv') canvasRef!: ElementRef<HTMLCanvasElement>;

  private ctx!: CanvasRenderingContext2D;
  private particles: P[] = [];
  private raf = 0;
  private w = 0;
  private h = 0;
  private dpr = 1;
  private active = false;
  private onResize = () => this.resize();
  private onVisibility = () => this.handleVisibility();

  constructor(private zone: NgZone) {}

  ngAfterViewInit(): void {
    if (typeof window === 'undefined') return;
    const ok =
      window.innerWidth >= 768 &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!ok) return;

    const ctx = this.canvasRef.nativeElement.getContext('2d');
    if (!ctx) return;
    this.ctx = ctx;
    this.active = true;

    this.resize();
    window.addEventListener('resize', this.onResize, { passive: true });
    document.addEventListener('visibilitychange', this.onVisibility);

    this.zone.runOutsideAngular(() => this.start());
  }

  private seed(): void {
    const count = Math.min(42, Math.floor((this.w * this.h) / 40000));
    const colors = ['rgba(120,140,170,', 'rgba(34,211,238,'];
    this.particles = Array.from({ length: count }, () => ({
      x: Math.random() * this.w,
      y: Math.random() * this.h,
      vx: (Math.random() - 0.5) * 0.16,
      vy: (Math.random() - 0.5) * 0.16,
      r: Math.random() * 1.3 + 0.5,
      c: colors[Math.random() > 0.78 ? 1 : 0]
    }));
  }

  private resize(): void {
    const cv = this.canvasRef.nativeElement;
    this.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    cv.width = this.w * this.dpr;
    cv.height = this.h * this.dpr;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.seed();
  }

  private start(): void {
    cancelAnimationFrame(this.raf);
    const loop = () => {
      this.draw();
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  private draw(): void {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);
    const ps = this.particles;

    // Connections
    for (let i = 0; i < ps.length; i++) {
      const a = ps[i];
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > this.w) a.vx *= -1;
      if (a.y < 0 || a.y > this.h) a.vy *= -1;

      for (let j = i + 1; j < ps.length; j++) {
        const b = ps[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = dx * dx + dy * dy;
        if (dist < 12000) {
          const alpha = (1 - dist / 12000) * 0.06;
          ctx.strokeStyle = `rgba(120,150,180,${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    // Dots
    for (const p of ps) {
      ctx.fillStyle = `${p.c}0.45)`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  private handleVisibility(): void {
    if (document.hidden) {
      cancelAnimationFrame(this.raf);
    } else if (this.active) {
      this.start();
    }
  }

  ngOnDestroy(): void {
    if (!this.active) return;
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.onResize);
    document.removeEventListener('visibilitychange', this.onVisibility);
  }
}
