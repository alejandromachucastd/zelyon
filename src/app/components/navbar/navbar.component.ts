import { AfterViewInit, Component, ElementRef, HostListener, QueryList, ViewChildren } from '@angular/core';
import { RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { IconComponent } from '../../shared/icon/icon.component';
import { SITE } from '../../shared/site';

interface NavLink {
  label: string;
  path: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, IconComponent],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements AfterViewInit {
  scrolled = false;
  open = false;
  indicatorLeft = 0;
  indicatorWidth = 0;
  indicatorVisible = false;
  @ViewChildren('navLink') navLinks?: QueryList<ElementRef<HTMLElement>>;

  leftLinks: NavLink[] = [
    { label: 'Inicio', path: '/' },
    { label: 'Nosotros', path: '/nosotros' },
    { label: 'Servicios', path: '/servicios-tecnicos' },
  ];

  rightLinks: NavLink[] = [
    { label: 'Desarrollo', path: '/desarrollo' },
    { label: 'Contabilidad', path: '/contabilidad' },
    { label: 'Contacto', path: '/contacto' }
  ];

  whatsappLink = SITE.whatsappLink;
  socials = SITE.socials;

  /** Flat list used to render the mobile overlay. */
  get menuLinks(): NavLink[] {
    return [...this.leftLinks, ...this.rightLinks];
  }

  socialUrl(url: string): string {
    return url === 'wa' ? SITE.whatsappLink : url;
  }

  constructor(private router: Router) {
    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe(() => {
        this.open = false;
        requestAnimationFrame(() => this.syncIndicatorToActive());
      });
  }

  ngAfterViewInit(): void {
    this.navLinks?.changes.subscribe(() => this.syncIndicatorToActive());
    requestAnimationFrame(() => this.syncIndicatorToActive());
  }

  @HostListener('window:scroll')
  onScroll(): void {
    const nextScrolled = window.scrollY > 24;

    if (this.scrolled === nextScrolled) return;

    this.scrolled = nextScrolled;
    requestAnimationFrame(() => this.syncIndicatorToActive());
  }

  @HostListener('window:resize')
  onResize(): void {
    this.scrolled = window.scrollY > 24;
    this.syncIndicatorToActive();
  }

  toggle(): void {
    this.open = !this.open;
    document.body.style.overflow = this.open ? 'hidden' : '';
    requestAnimationFrame(() => this.syncIndicatorToActive());
  }

  close(): void {
    this.open = false;
    document.body.style.overflow = '';
    requestAnimationFrame(() => this.syncIndicatorToActive());
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open) this.close();
  }

  setIndicator(element: HTMLElement | null): void {
    if (!element || window.innerWidth <= 920) return;

    this.indicatorLeft = element.offsetLeft;
    this.indicatorWidth = element.offsetWidth;
    this.indicatorVisible = true;
  }

  clearIndicator(): void {
    this.syncIndicatorToActive();
  }

  private syncIndicatorToActive(): void {
    if (window.innerWidth <= 920) {
      this.indicatorVisible = false;
      return;
    }

    const active = this.navLinks
      ?.map(ref => ref.nativeElement)
      .find(element => element.classList.contains('active'));

    if (!active) {
      this.indicatorVisible = false;
      return;
    }

    this.setIndicator(active);
  }
}
