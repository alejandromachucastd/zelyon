import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroSectionComponent } from '../../components/hero-section/hero-section.component';
import { PromoSectionComponent } from '../../components/promo-section/promo-section.component';
import { ProcessStepsComponent } from '../../components/process-steps/process-steps.component';
import { CtaSectionComponent } from '../../components/cta-section/cta-section.component';
import { ValueCardComponent } from '../../components/value-card/value-card.component';
import { SectionHeaderComponent } from '../../components/section-header/section-header.component';
import { MarqueeComponent } from '../../components/marquee/marquee.component';
import { CounterComponent } from '../../components/counter/counter.component';
import { Sphere3dComponent } from '../../components/sphere-3d/sphere-3d.component';
import { TestimonialsComponent } from '../../components/testimonials/testimonials.component';
import { IconComponent } from '../../shared/icon/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { ProcessStep, ValueItem } from '../../shared/models';

interface Pillar {
  icon: string;
  title: string;
  description: string;
  link: string;
  tags: string[];
  variant: 'cyan' | 'purple';
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink,
    HeroSectionComponent,
    PromoSectionComponent,
    ProcessStepsComponent,
    CtaSectionComponent,
    ValueCardComponent,
    SectionHeaderComponent,
    MarqueeComponent,
    CounterComponent,
    Sphere3dComponent,
    TestimonialsComponent,
    IconComponent,
    RevealDirective
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  pillars: Pillar[] = [
    {
      icon: 'gear',
      title: 'Servicios técnicos',
      description:
        'Soporte, mantenimiento y reparación para mantener tus equipos y tu operación siempre en marcha.',
      link: '/servicios-tecnicos',
      tags: ['Mantenimiento', 'Redes', 'Soporte remoto'],
      variant: 'cyan'
    },
    {
      icon: 'code',
      title: 'Desarrollo de software',
      description:
        'Páginas web, sistemas a la medida, automatización e inteligencia artificial aplicada a tu negocio.',
      link: '/desarrollo',
      tags: ['Web y sistemas', 'Automatización', 'IA'],
      variant: 'purple'
    },
    {
      icon: 'calculator',
      title: 'Servicios contables',
      description:
        'Contabilidad, trámites fiscales y respaldo profesional en asociación con T de León Despacho.',
      link: '/contabilidad',
      tags: ['Facturación', 'Declaraciones', 'SAT'],
      variant: 'cyan'
    }
  ];

  benefits: ValueItem[] = [
    {
      icon: 'user',
      title: 'Atención personalizada',
      description: 'Te escuchamos y entendemos tu negocio antes de proponer cualquier solución.'
    },
    {
      icon: 'settings',
      title: 'Soluciones a medida',
      description: 'Nada de plantillas genéricas: cada proyecto se adapta a tus objetivos reales.'
    },
    {
      icon: 'headset',
      title: 'Soporte continuo',
      description: 'No desaparecemos al entregar; te acompañamos con soporte y mejoras constantes.'
    },
    {
      icon: 'seal',
      title: 'Alianza contable profesional',
      description: 'Respaldo fiscal y contable a través de T de León Despacho.'
    },
    {
      icon: 'cpu',
      title: 'Tecnología moderna',
      description: 'Trabajamos con herramientas actuales, seguras y escalables para tu negocio.'
    }
  ];

  process: ProcessStep[] = [
    {
      title: 'Diagnóstico',
      description: 'Analizamos tu situación actual y detectamos qué necesita realmente tu negocio.'
    },
    {
      title: 'Propuesta',
      description: 'Diseñamos una solución clara, con alcance, tiempos y costos transparentes.'
    },
    {
      title: 'Implementación',
      description: 'Ejecutamos el proyecto con calidad, comunicación constante y atención al detalle.'
    },
    {
      title: 'Seguimiento',
      description: 'Damos soporte y mejoras para que tu inversión siga generando resultados.'
    }
  ];

  promoPoints = [
    'Soporte técnico y mantenimiento de equipos',
    'Desarrollo web, sistemas y automatización',
    'Contabilidad y trámites fiscales profesionales',
    'Un solo equipo que entiende todo tu negocio'
  ];

  marqueeItems = [
    'Desarrollo Web',
    'Soporte Técnico',
    'Automatización',
    'Contabilidad',
    'SAT',
    'Sistemas a medida',
    'IA para negocios'
  ];

  stats = [
    { icon: 'layers', target: 3, suffix: '', label: 'Áreas de servicio integrales' },
    { icon: 'sparkles', target: 35, suffix: '+', label: 'Servicios disponibles' },
    { icon: 'user', target: 100, suffix: '%', label: 'Atención personalizada' },
    { icon: 'clock', target: 24, suffix: '/7', label: 'Disponibilidad y soporte' }
  ];

}
