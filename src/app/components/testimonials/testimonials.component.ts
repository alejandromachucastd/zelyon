import { Component } from '@angular/core';
import { IconComponent } from '../../shared/icon/icon.component';
import { SectionHeaderComponent } from '../section-header/section-header.component';
import { RevealDirective } from '../../shared/reveal.directive';

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  initials: string;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [IconComponent, SectionHeaderComponent, RevealDirective],
  templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.scss'
})
export class TestimonialsComponent {
  stars = [1, 2, 3, 4, 5];

  // NOTE: sample content — replace with real client testimonials.
  testimonials: Testimonial[] = [
    {
      quote: 'Pasamos de tener equipos lentos y fallas constantes a una operación estable. Ahora el soporte es rápido y dejamos de perder horas cada semana.',
      name: 'Laura Méndez',
      role: 'Despacho administrativo',
      initials: 'LM'
    },
    {
      quote: 'ZELYON nos construyó un sistema a la medida que ordenó toda nuestra operación. La comunicación durante el proyecto fue clara y cercana.',
      name: 'Carlos Treviño',
      role: 'PyME de servicios',
      initials: 'CT'
    },
    {
      quote: 'Por fin tengo mis impuestos y mi facturación al día sin estrés. El respaldo contable me dio tranquilidad para enfocarme en crecer.',
      name: 'Daniela Ríos',
      role: 'Profesionista independiente',
      initials: 'DR'
    }
  ];
}
