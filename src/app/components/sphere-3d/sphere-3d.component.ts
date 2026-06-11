import { AfterViewInit, Component, ElementRef, Input, NgZone, OnDestroy, ViewChild } from '@angular/core';

interface Node { x: number; y: number; z: number; accent: boolean; }

/**
 * Interactive 3D wireframe sphere (no dependencies).
 * Auto-rotates, follows the mouse, and can be grabbed and flung with inertia.
 */
@Component({
  selector: 'app-sphere-3d',
  standalone: true,
  template: `
    <div #host data-cursor [class]="'sphere sphere--' + variant">
      <div class="sphere__halo" aria-hidden="true"></div>
      <canvas #cv aria-hidden="true"></canvas>
    </div>
  `,
  styleUrl: './sphere-3d.component.scss'
})
export class Sphere3dComponent implements AfterViewInit, OnDestroy {
  @Input() variant: 'home' | 'about' | 'tech' | 'dev' | 'accounting' | 'contact' = 'dev';
  @ViewChild('cv') cvRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('host') hostRef!: ElementRef<HTMLElement>;

  private ctx!: CanvasRenderingContext2D;
  private nodes: Node[] = [];
  private edges: Array<[number, number]> = [];
  private raf = 0;
  private size = 0;
  private dpr = 1;
  private radius = 0;

  // rotation state
  private rotY = 0.4;
  private rotX = 0.32;
  private velY = 0.003;
  private velX = 0;
  private readonly autoSpin = 0.003;
  private readonly baseTilt = 0.32;

  // interaction
  private fine = false;
  private dragging = false;
  private lastX = 0;
  private lastY = 0;
  private dragDX = 0;
  private dragDY = 0;
  private mouseX = 0;
  private mouseY = 0;
  private mxLocal = -9999;
  private myLocal = -9999;
  private mouseNear = false;
  private hovering = false;
  private reduce = false;
  private sparks: Array<{ idx: number; life: number; len: number }> = [];
  private ro?: ResizeObserver;

  private onMove = (e: MouseEvent) => this.handleMove(e);
  private onDown = (e: PointerEvent) => this.handleDown(e);
  private onDrag = (e: PointerEvent) => this.handleDrag(e);
  private onUp = () => this.handleUp();

  constructor(private zone: NgZone) {}

  ngAfterViewInit(): void {
    if (typeof window === 'undefined') return;
    const ctx = this.cvRef.nativeElement.getContext('2d');
    if (!ctx) return;
    this.ctx = ctx;
    this.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    this.buildGeometry(window.innerWidth >= 768);
    this.resize();

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(this.hostRef.nativeElement);

    if (!this.reduce) {
      const host = this.hostRef.nativeElement;
      host.addEventListener('pointerdown', this.onDown);
      window.addEventListener('pointermove', this.onDrag, { passive: true });
      window.addEventListener('pointerup', this.onUp);
    }

    if (this.fine && !this.reduce) {
      const host = this.hostRef.nativeElement;
      window.addEventListener('mousemove', this.onMove, { passive: true });
      host.addEventListener('pointerenter', () => (this.hovering = true));
      host.addEventListener('pointerleave', () => {
        this.hovering = false;
        this.mouseNear = false;
      });
    }

    this.zone.runOutsideAngular(() => this.start());
  }

  /**
   * Each section gets its own 3D object while sharing the same projection,
   * interaction and ray system. The home hero keeps its dedicated figure.
   */
  private buildGeometry(dense: boolean): void {
    this.nodes = [];
    this.edges = [];
    switch (this.variant) {
      case 'home': this.buildIcosahedron(); break;
      case 'about': this.buildDiamond(dense); break;     // diamante facetado — valor / visión
      case 'tech': this.buildLattice(dense); break;      // cubic grid — infraestructura
      case 'accounting': this.buildTorus(dense); break;  // anillo / ciclos contables
      case 'contact': this.buildHelix(dense); break;     // doble hélice — conexión
      case 'dev':
      default: this.buildFibSphere(dense ? 170 : 122); break; // nube de datos
    }
  }

  /** Fibonacci point-sphere wired by proximity (developer / data cloud). */
  private buildFibSphere(n: number): void {
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = i * golden;
      this.nodes.push({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r, accent: i % 6 === 0 });
    }
    const thr = 0.43 * 0.43;
    for (let i = 0; i < this.nodes.length; i++) {
      for (let j = i + 1; j < this.nodes.length; j++) {
        const a = this.nodes[i], b = this.nodes[j];
        const dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;
        if (dx * dx + dy * dy + dz * dz < thr) this.edges.push([i, j]);
      }
    }
  }

  /** Brilliant-cut diamond — apex, crown, girdle and pavilion (angular gem). */
  private buildDiamond(dense: boolean): void {
    const seg = dense ? 10 : 8;
    const crownY = 0.42, crownR = 0.52, girdleR = 1;
    const top = this.nodes.length;
    this.nodes.push({ x: 0, y: 0.95, z: 0, accent: true });
    const crown: number[] = [];
    for (let i = 0; i < seg; i++) {
      const a = (2 * Math.PI * i) / seg;
      crown.push(this.nodes.length);
      this.nodes.push({ x: Math.cos(a) * crownR, y: crownY, z: Math.sin(a) * crownR, accent: i % 2 === 0 });
    }
    const girdle: number[] = [];
    for (let i = 0; i < seg; i++) {
      const a = (2 * Math.PI * (i + 0.5)) / seg; // half-step offset → triangular facets
      girdle.push(this.nodes.length);
      this.nodes.push({ x: Math.cos(a) * girdleR, y: 0, z: Math.sin(a) * girdleR, accent: false });
    }
    const bottom = this.nodes.length;
    this.nodes.push({ x: 0, y: -1.18, z: 0, accent: true });
    for (let i = 0; i < seg; i++) {
      const next = (i + 1) % seg;
      this.edges.push([top, crown[i]]);            // crown facets to the table apex
      this.edges.push([crown[i], crown[next]]);    // crown ring
      this.edges.push([crown[i], girdle[i]]);      // crown → girdle
      this.edges.push([crown[next], girdle[i]]);   // zig-zag facet
      this.edges.push([girdle[i], girdle[next]]);  // girdle ring
      this.edges.push([bottom, girdle[i]]);        // pavilion facets to the culet
    }
  }

  /** Clean symmetric icosahedron for the mobile home hero. */
  private buildIcosahedron(): void {
    const phi = (1 + Math.sqrt(5)) / 2;
    const norm = 1 / Math.sqrt(1 + phi * phi);
    const a = norm;
    const b = phi * norm;

    const pts: Array<[number, number, number]> = [
      [-a,  b,  0], [ a,  b,  0], [-a, -b,  0], [ a, -b,  0],
      [ 0, -a,  b], [ 0,  a,  b], [ 0, -a, -b], [ 0,  a, -b],
      [ b,  0, -a], [ b,  0,  a], [-b,  0, -a], [-b,  0,  a]
    ];

    for (let i = 0; i < pts.length; i++) {
      const [x, y, z] = pts[i];
      this.nodes.push({ x, y, z, accent: i % 2 === 0 });
    }

    const threshold = 1.25;
    for (let i = 0; i < this.nodes.length; i++) {
      for (let j = i + 1; j < this.nodes.length; j++) {
        const dx = this.nodes[i].x - this.nodes[j].x;
        const dy = this.nodes[i].y - this.nodes[j].y;
        const dz = this.nodes[i].z - this.nodes[j].z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < threshold) this.edges.push([i, j]);
      }
    }
  }

  /** Axis-aligned cubic lattice (technical infrastructure grid). */
  private buildLattice(dense: boolean): void {
    const n = dense ? 4 : 3;
    const inv = 1 / Math.sqrt(3); // corners land on the unit sphere
    const idx = (i: number, j: number, k: number) => (i * n + j) * n + k;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        for (let k = 0; k < n; k++) {
          const corner = (i === 0 || i === n - 1) && (j === 0 || j === n - 1) && (k === 0 || k === n - 1);
          this.nodes.push({
            x: (i / (n - 1) * 2 - 1) * inv,
            y: (j / (n - 1) * 2 - 1) * inv,
            z: (k / (n - 1) * 2 - 1) * inv,
            accent: corner
          });
        }
      }
    }
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        for (let k = 0; k < n; k++) {
          if (i + 1 < n) this.edges.push([idx(i, j, k), idx(i + 1, j, k)]);
          if (j + 1 < n) this.edges.push([idx(i, j, k), idx(i, j + 1, k)]);
          if (k + 1 < n) this.edges.push([idx(i, j, k), idx(i, j, k + 1)]);
        }
      }
    }
  }

  /** Torus / ring grid (recurring accounting cycles). */
  private buildTorus(dense: boolean): void {
    const major = dense ? 24 : 16;
    const minor = dense ? 10 : 8;
    const R = 0.72, r = 0.3;
    for (let i = 0; i < major; i++) {
      const a = (2 * Math.PI * i) / major;
      for (let j = 0; j < minor; j++) {
        const b = (2 * Math.PI * j) / minor;
        this.nodes.push({
          x: (R + r * Math.cos(b)) * Math.cos(a),
          y: r * Math.sin(b),
          z: (R + r * Math.cos(b)) * Math.sin(a),
          accent: j === 0 && i % 3 === 0
        });
      }
    }
    const idx = (i: number, j: number) => (i % major) * minor + (j % minor);
    for (let i = 0; i < major; i++) {
      for (let j = 0; j < minor; j++) {
        this.edges.push([idx(i, j), idx(i + 1, j)]); // around the tube path
        this.edges.push([idx(i, j), idx(i, j + 1)]); // around the tube section
      }
    }
  }

  /** Double helix with rungs (connection / contact). */
  private buildHelix(dense: boolean): void {
    const turns = 3;
    const per = dense ? 16 : 11;
    const count = turns * per;
    const r = 0.42;
    const strandA: number[] = [], strandB: number[] = [];
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1);
      const ang = t * turns * 2 * Math.PI;
      const y = (t * 2 - 1) * 0.92;
      strandA.push(this.nodes.length);
      this.nodes.push({ x: Math.cos(ang) * r, y, z: Math.sin(ang) * r, accent: i % 4 === 0 });
      strandB.push(this.nodes.length);
      this.nodes.push({ x: Math.cos(ang + Math.PI) * r, y, z: Math.sin(ang + Math.PI) * r, accent: i % 4 === 0 });
    }
    for (let i = 0; i < count - 1; i++) {
      this.edges.push([strandA[i], strandA[i + 1]]);
      this.edges.push([strandB[i], strandB[i + 1]]);
    }
    for (let i = 0; i < count; i += 2) this.edges.push([strandA[i], strandB[i]]); // rungs
  }

  private resize(): void {
    const host = this.hostRef.nativeElement;
    const s = Math.min(host.clientWidth, host.clientHeight) || host.clientWidth;
    this.size = s;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cv = this.cvRef.nativeElement;
    cv.width = s * this.dpr;
    cv.height = s * this.dpr;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.radius = s * 0.37;
  }

  private handleMove(e: MouseEvent): void {
    this.mouseX = e.clientX / window.innerWidth - 0.5;
    this.mouseY = e.clientY / window.innerHeight - 0.5;
    const rect = this.hostRef.nativeElement.getBoundingClientRect();
    this.mxLocal = e.clientX - rect.left;
    this.myLocal = e.clientY - rect.top;
    const m = this.size * 0.28;
    this.mouseNear =
      this.mxLocal > -m && this.mxLocal < this.size + m &&
      this.myLocal > -m && this.myLocal < this.size + m;
  }

  private handleDown(e: PointerEvent): void {
    this.dragging = true;
    this.lastX = e.clientX;
    this.lastY = e.clientY;
    this.hostRef.nativeElement.setPointerCapture?.(e.pointerId);
    this.hostRef.nativeElement.classList.add('is-grabbing');
  }

  private handleDrag(e: PointerEvent): void {
    if (!this.dragging) return;
    this.dragDX += e.clientX - this.lastX;
    this.dragDY += e.clientY - this.lastY;
    this.lastX = e.clientX;
    this.lastY = e.clientY;
  }

  private handleUp(): void {
    if (!this.dragging) return;
    this.dragging = false;
    this.hostRef.nativeElement.classList.remove('is-grabbing');
  }

  private start(): void {
    cancelAnimationFrame(this.raf);
    const loop = () => {
      this.update();
      this.draw();
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  private update(): void {
    if (this.dragging) {
      const k = 0.006;
      this.rotY += this.dragDX * k;
      this.rotX += this.dragDY * k;
      this.velY = this.dragDX * k;
      this.velX = this.dragDY * k;
      this.dragDX = 0;
      this.dragDY = 0;
    } else {
      // horizontal: momentum eases back to a mouse-biased auto-spin
      const targetSpin = this.reduce
        ? 0
        : this.autoSpin + (this.hovering ? this.mouseX * 0.012 : 0);
      this.velY += (targetSpin - this.velY) * 0.04;
      this.rotY += this.velY;
      // vertical: fling momentum decays, then eases back to a mouse-biased tilt
      this.rotX += this.velX;
      this.velX *= 0.9;
      const tiltTarget = this.baseTilt + (this.hovering ? this.mouseY * 0.6 : 0);
      this.rotX += (tiltTarget - this.rotX) * 0.04;
    }
    if (this.rotX > 1.3) this.rotX = 1.3;
    if (this.rotX < -1.3) this.rotX = -1.3;
  }

  private draw(): void {
    const ctx = this.ctx;
    const s = this.size;
    ctx.clearRect(0, 0, s, s);
    const cx = s / 2, cy = s / 2;

    const cosY = Math.cos(this.rotY), sinY = Math.sin(this.rotY);
    const cosX = Math.cos(this.rotX), sinX = Math.sin(this.rotX);
    const d = 2.6;

    const px: number[] = [], py: number[] = [], pd: number[] = [];
    for (const node of this.nodes) {
      const x1 = node.x * cosY + node.z * sinY;
      const z1 = -node.x * sinY + node.z * cosY;
      const y2 = node.y * cosX - z1 * sinX;
      const z2 = node.y * sinX + z1 * cosX;
      const factor = d / (d - z2);
      px.push(cx + x1 * this.radius * factor);
      py.push(cy - y2 * this.radius * factor);
      pd.push((z2 + 1) / 2);
    }

    ctx.lineWidth = 0.9;
    for (const [i, j] of this.edges) {
      const depth = Math.min(pd[i], pd[j]);
      ctx.strokeStyle = `rgba(200, 222, 245, ${0.22 + depth * 0.55})`;
      ctx.beginPath();
      ctx.moveTo(px[i], py[i]);
      ctx.lineTo(px[j], py[j]);
      ctx.stroke();
    }

    for (let i = 0; i < this.nodes.length; i++) {
      const depth = pd[i];
      const r = 0.7 + depth * 1.8;
      ctx.fillStyle = this.nodes[i].accent
        ? `rgba(34, 211, 238, ${0.35 + depth * 0.55})`
        : `rgba(190, 205, 225, ${0.18 + depth * 0.52})`;
      ctx.beginPath();
      ctx.arc(px[i], py[i], r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Rays reaching toward the cursor
    if (this.mouseNear && this.fine) {
      const mx = this.mxLocal, my = this.myLocal;
      const rayR = this.size * 0.46;
      ctx.lineCap = 'round';
      for (let i = 0; i < this.nodes.length; i++) {
        if (pd[i] < 0.4) continue; // only the front-facing surface emits
        const dx = px[i] - mx, dy = py[i] - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist >= rayR) continue;
        const t = 1 - dist / rayR;
        const accent = this.nodes[i].accent;
        const alpha = t * t * (accent ? 1.25 : 0.72) * (0.5 + pd[i] * 0.5);
        ctx.strokeStyle = `rgba(${accent ? '60, 224, 250' : '150, 218, 245'}, ${alpha})`;
        ctx.lineWidth = accent ? 2 : 1.3;
        ctx.beginPath();
        ctx.moveTo(px[i], py[i]);
        ctx.lineTo(mx, my);
        ctx.stroke();
      }
      // Glow anchor at the cursor
      const g = ctx.createRadialGradient(mx, my, 0, mx, my, 26);
      g.addColorStop(0, 'rgba(120, 240, 255, 0.78)');
      g.addColorStop(1, 'rgba(120, 240, 255, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(mx, my, 26, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.raf);
    this.ro?.disconnect();
    const host = this.hostRef?.nativeElement;
    host?.removeEventListener('pointerdown', this.onDown);
    window.removeEventListener('pointermove', this.onDrag);
    window.removeEventListener('pointerup', this.onUp);
    window.removeEventListener('mousemove', this.onMove);
  }
}
