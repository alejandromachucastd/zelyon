import { Component } from '@angular/core';
import { HeroSectionComponent } from '../../components/hero-section/hero-section.component';
import { Sphere3dComponent } from '../../components/sphere-3d/sphere-3d.component';
import { PromoSectionComponent } from '../../components/promo-section/promo-section.component';
import { CtaSectionComponent } from '../../components/cta-section/cta-section.component';
import { ServiceCardComponent } from '../../components/service-card/service-card.component';
import { FaqAccordionComponent } from '../../components/faq-accordion/faq-accordion.component';
import { MarqueeComponent } from '../../components/marquee/marquee.component';
import { SectionHeaderComponent } from '../../components/section-header/section-header.component';
import { IconComponent } from '../../shared/icon/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { FaqItem, ServiceItem } from '../../shared/models';
import { PAGE_MARQUEE_ITEMS } from '../../shared/site';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [
    HeroSectionComponent,
    Sphere3dComponent,
    PromoSectionComponent,
    CtaSectionComponent,
    ServiceCardComponent,
    FaqAccordionComponent,
    MarqueeComponent,
    SectionHeaderComponent,
    IconComponent,
    RevealDirective
  ],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  pageMarquee = PAGE_MARQUEE_ITEMS;

  values: ServiceItem[] = [
    {
      icon: 'bulb',
      title: 'Innovación',
      description: 'Buscamos siempre mejores formas de resolver con tecnología actual.'
    },
    {
      icon: 'shieldCheck',
      title: 'Confianza',
      description: 'Relaciones transparentes y resultados que puedes verificar.'
    },
    {
      icon: 'medal',
      title: 'Compromiso',
      description: 'Nos involucramos con tus objetivos como si fueran propios.'
    },
    {
      icon: 'briefcase',
      title: 'Profesionalismo',
      description: 'Trabajo serio, ordenado y orientado a resultados reales.'
    },
    {
      icon: 'lock',
      title: 'Seguridad',
      description: 'Cuidamos tu información y la continuidad de tu operación.'
    },
    {
      icon: 'trending',
      title: 'Crecimiento',
      description: 'Cada solución está pensada para que tu negocio avance.'
    }
  ];

  faqs: FaqItem[] = [
    {
      q: '¿Qué es ZELYON?',
      a: 'ZELYON es una empresa de soluciones tecnológicas integrales: unimos soporte técnico, desarrollo de software y servicios contables para acompañar a los negocios en su operación, su presencia digital y su organización fiscal.'
    },
    {
      q: '¿A qué tipo de clientes atienden?',
      a: 'Trabajamos con personas físicas, emprendedores, profesionistas, negocios locales y pequeñas y medianas empresas que quieren modernizar y ordenar su operación.'
    },
    {
      q: '¿Trabajan con negocios pequeños?',
      a: 'Sí. Adaptamos el alcance y la inversión al tamaño de cada negocio; no necesitas ser una gran empresa para trabajar con nosotros.'
    },
    {
      q: '¿También dan soporte después de entregar un proyecto?',
      a: 'Claro. El acompañamiento posterior es parte de nuestra forma de trabajar: ofrecemos soporte, mantenimiento y mejoras continuas tras cada entrega.'
    },
    {
      q: '¿Pueden ayudarme aunque no sepa exactamente qué necesito?',
      a: 'Por supuesto. Hacemos un diagnóstico inicial para entender tu situación y te orientamos hacia la mejor solución, sin tecnicismos innecesarios.'
    }
  ];

  historia = [
    'ZELYON nace para unir tecnología, estrategia y soluciones reales. Muchos negocios coordinaban a un proveedor para sus equipos, otro para su web y otro para su contabilidad, perdiendo tiempo y claridad.',
    'Por eso creamos un equipo que acompaña al negocio de forma integral: desde que enciende sus computadoras hasta que lanza su presencia digital y mantiene su parte fiscal al día.'
  ];

  /** Brand visual for the marca card; falls back to the logo SVG if missing. */
  logoSrc = 'images/img1.png';

  onLogoError(): void {
    if (!this.logoSrc.endsWith('.svg')) {
      this.logoSrc = 'images/zelyon-logo.svg';
    }
  }
}
