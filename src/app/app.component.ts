import { AfterViewInit, Component } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { filter } from 'rxjs/operators';
import { trigger, transition, query, style, animate } from '@angular/animations';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { CursorComponent } from './components/cursor/cursor.component';
import { ParticlesComponent } from './components/particles/particles.component';
import { BackToTopComponent } from './components/back-to-top/back-to-top.component';
import { SocialFabComponent } from './components/social-fab/social-fab.component';

export const routeFade = trigger('routeFade', [
  transition('* => *', [
    query(
      ':enter',
      [style({ opacity: 0, transform: 'translateY(16px)' })],
      { optional: true }
    ),
    query(
      ':enter',
      [animate('0.5s cubic-bezier(0.22, 1, 0.36, 1)', style({ opacity: 1, transform: 'none' }))],
      { optional: true }
    )
  ])
]);

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    NavbarComponent,
    FooterComponent,
    CursorComponent,
    ParticlesComponent,
    BackToTopComponent,
    SocialFabComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  animations: [routeFade]
})
export class AppComponent implements AfterViewInit {
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private meta: Meta,
    private title: Title
  ) {
    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe(() => this.updateMeta());
  }

  prepareRoute(outlet: RouterOutlet): string {
    return outlet?.activatedRouteData?.['animation'] ?? '';
  }

  /** Keep meta description and Open Graph tags in sync with the active route. */
  private updateMeta(): void {
    let active = this.route;
    while (active.firstChild) active = active.firstChild;

    const desc =
      (active.snapshot.data['description'] as string | undefined) ??
      'ZELYON · Soluciones tecnológicas, desarrollo, soporte técnico y servicios contables.';
    const pageTitle = active.snapshot.title ?? this.title.getTitle();

    this.meta.updateTag({ name: 'description', content: desc });
    this.meta.updateTag({ property: 'og:title', content: pageTitle });
    this.meta.updateTag({ property: 'og:description', content: desc });
    if (typeof location !== 'undefined') {
      this.meta.updateTag({ property: 'og:url', content: location.href });
    }
  }

  ngAfterViewInit(): void {
    if (typeof document === 'undefined') return;
    const pre = document.getElementById('zelyon-preloader');
    if (!pre) return;
    window.setTimeout(() => {
      pre.classList.add('is-hidden');
      window.setTimeout(() => pre.remove(), 650);
    }, 1000);
  }
}
