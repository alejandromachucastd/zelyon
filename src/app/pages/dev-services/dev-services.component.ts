import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroSectionComponent } from '../../components/hero-section/hero-section.component';
import { PromoSectionComponent } from '../../components/promo-section/promo-section.component';
import { ProcessStepsComponent } from '../../components/process-steps/process-steps.component';
import { CtaSectionComponent } from '../../components/cta-section/cta-section.component';
import { ValueCardComponent } from '../../components/value-card/value-card.component';
import { FaqAccordionComponent } from '../../components/faq-accordion/faq-accordion.component';
import { SectionHeaderComponent } from '../../components/section-header/section-header.component';
import { IconComponent } from '../../shared/icon/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { FaqItem, ProcessStep, ServiceGalleryItem, ServiceItem, ValueItem } from '../../shared/models';
import { MarqueeComponent } from '../../components/marquee/marquee.component';
import { PAGE_MARQUEE_ITEMS } from '../../shared/site';
import { ServiceGalleryComponent } from '../../components/service-gallery/service-gallery.component';
import { ServiceRailComponent } from '../../components/service-rail/service-rail.component';
import { Sphere3dComponent } from '../../components/sphere-3d/sphere-3d.component';

@Component({
  selector: 'app-dev-services',
  standalone: true,
  imports: [
    RouterLink,
    HeroSectionComponent,
    PromoSectionComponent,
    ProcessStepsComponent,
    CtaSectionComponent,
    ValueCardComponent,
    FaqAccordionComponent,
    SectionHeaderComponent,
    IconComponent,
    RevealDirective,
    MarqueeComponent,
    ServiceGalleryComponent,
    ServiceRailComponent,
    Sphere3dComponent
  ],
  templateUrl: './dev-services.component.html',
  styleUrl: './dev-services.component.scss'
})
export class DevServicesComponent {
  pageMarquee = PAGE_MARQUEE_ITEMS;

  portfolioItems: ServiceGalleryItem[] = [
    {
      slug: 'sitio-firma-profesional',
      icon: 'window',
      title: 'Sitio institucional para firma profesional',
      description: 'Rediseño enfocado en presencia, jerarquía y captación.',
      detail: 'Reestructuramos mensajes, secciones y flujo de contacto para darle a la marca una presencia más seria y una entrada comercial más clara.',
      category: 'Web',
      image: 'images/portfolio-dev-1.svg',
      client: 'Firma profesional',
      year: '2025',
      result: 'Presentación más clara y mejor ruta de contacto.',
      audience: 'Negocios que necesitan presencia digital seria, clara y actualizada.',
      tags: ['Presencia digital', 'Marca', 'Información'],
      highlights: ['Estructura estratégica', 'Diseño responsive', 'Contenido orientado a confianza'],
      deliverables: ['Sitio publicado', 'Secciones clave', 'Base para crecimiento digital']
    },
    {
      slug: 'landing-campana-servicios',
      icon: 'globe',
      title: 'Landing para campaña de servicios',
      description: 'Página orientada a conversión con CTA y captura de leads.',
      detail: 'Diseñamos una landing de campaña con estructura corta, propuesta directa y llamadas a la acción visibles para mejorar conversión.',
      category: 'Comercial',
      image: 'images/portfolio-dev-2.svg',
      client: 'Negocio de servicios',
      year: '2024',
      result: 'Flujo comercial más directo desde pauta y redes.',
      audience: 'Campañas de anuncios, promociones, captación de leads o lanzamientos de servicios.',
      tags: ['Conversión', 'Campañas', 'Leads'],
      highlights: ['Mensaje directo', 'Llamados a la acción', 'Formulario o canal de contacto'],
      deliverables: ['Landing publicada', 'Estructura de conversión', 'Medición inicial']
    },
    {
      slug: 'sistema-administrativo-interno',
      icon: 'settings',
      title: 'Sistema administrativo interno',
      description: 'Panel para seguimiento de clientes, tareas y operaciones.',
      detail: 'Convertimos hojas dispersas y seguimiento manual en un sistema único con vistas operativas y mejor trazabilidad de información.',
      category: 'Sistemas',
      image: 'images/portfolio-dev-3.svg',
      client: 'PyME operativa',
      year: '2025',
      result: 'Menos retrabajo y mejor control interno.',
      audience: 'Negocios con operaciones repetitivas que necesitan orden y control.',
      tags: ['Operación', 'Control', 'Negocio'],
      highlights: ['Análisis de proceso', 'Flujo adaptado a tu empresa', 'Acceso web centralizado'],
      deliverables: ['Sistema funcional', 'Roles base', 'Capacitación inicial']
    },
    {
      slug: 'asistente-ia-operacion',
      icon: 'ai',
      title: 'Asistente interno con IA para operación',
      description: 'Implementación orientada a consultas, apoyo y tareas repetitivas.',
      detail: 'Definimos un caso de uso de IA con valor práctico, lo aterrizamos a un flujo controlado y lo integramos a la operación diaria.',
      category: 'IA',
      image: 'images/portfolio-dev-2.svg',
      client: 'Operación comercial',
      year: '2026',
      result: 'Menor tiempo en tareas repetitivas y asistencia más rápida.',
      audience: 'Empresas que quieren experimentar con IA en procesos concretos y medibles.',
      tags: ['IA', 'Asistencia', 'Automatización inteligente'],
      highlights: ['Detección de caso de uso', 'Implementación enfocada', 'Uso práctico y medible'],
      deliverables: ['Prueba funcional', 'Flujo asistido por IA', 'Recomendaciones de escalado']
    }
  ];

  services: ServiceItem[] = [
    { icon: 'window', title: 'Páginas web institucionales', description: 'Sitios corporativos enfocados en presencia y confianza.' },
    { icon: 'globe', title: 'Landing pages', description: 'Páginas orientadas a captación y conversión.' },
    { icon: 'settings', title: 'Sistemas administrativos', description: 'Herramientas internas para ordenar la operación.' },
    { icon: 'workflow', title: 'Automatización de procesos', description: 'Flujos que reducen tareas manuales y retrabajo.' },
    { icon: 'api', title: 'Integración de APIs', description: 'Conexión entre plataformas, formularios y sistemas.' },
    { icon: 'ai', title: 'IA aplicada', description: 'Implementaciones prácticas para asistencia y productividad.' }
  ];

  projectTypes: ValueItem[] = [
    { icon: 'globe', title: 'Presencia digital', description: 'Sitios y landing pages que proyectan tu marca con profesionalismo.' },
    { icon: 'workflow', title: 'Automatización interna', description: 'Procesos que antes eran manuales, ahora automáticos y sin errores.' },
    { icon: 'database', title: 'Sistemas empresariales', description: 'Software a la medida para administrar, controlar y crecer.' },
    { icon: 'api', title: 'Integraciones', description: 'Conectamos tus plataformas y herramientas para que trabajen juntas.' },
    { icon: 'ai', title: 'IA para negocios', description: 'Inteligencia artificial aplicada a tareas reales de tu operación.' }
  ];

  technologies = [
    { icon: 'code', label: 'Angular' },
    { icon: 'api', label: 'APIs' },
    { icon: 'database', label: 'Bases de datos' },
    { icon: 'cloud', label: 'Cloud' },
    { icon: 'ai', label: 'IA' },
    { icon: 'workflow', label: 'Automatización' }
  ];

  process: ProcessStep[] = [
    { title: 'Análisis', description: 'Entendemos tu necesidad, tus procesos y tus objetivos.' },
    { title: 'Diseño', description: 'Definimos la estructura, la interfaz y la experiencia.' },
    { title: 'Desarrollo', description: 'Construimos la solución con buenas prácticas y calidad.' },
    { title: 'Pruebas', description: 'Validamos que todo funcione correctamente y sin errores.' },
    { title: 'Entrega', description: 'Ponemos en marcha tu proyecto y te capacitamos para usarlo.' },
    { title: 'Soporte', description: 'Te acompañamos con mantenimiento y mejoras continuas.' }
  ];

  faqs: FaqItem[] = [
    { q: '¿Hacen páginas web desde cero?', a: 'Sí. Diseñamos y desarrollamos sitios web desde cero, pensados para tu marca, tus objetivos y tu tipo de cliente.' },
    { q: '¿Pueden hacer un sistema personalizado?', a: 'Claro. Creamos sistemas a la medida según los procesos específicos de tu negocio, no plantillas genéricas.' },
    { q: '¿Puedo pedir cambios durante el desarrollo?', a: 'Sí. Trabajamos por etapas y con comunicación constante, así que puedes dar retroalimentación y ajustar a lo largo del proyecto.' },
    { q: '¿Entregan soporte después del proyecto?', a: 'Por supuesto. Ofrecemos soporte, mantenimiento y mejoras una vez que el proyecto está en marcha.' },
    { q: '¿Pueden conectar mi sistema con otras plataformas?', a: 'Sí. Integramos APIs y conectamos tu sistema con otras herramientas y servicios que ya utilizas.' },
    { q: '¿También diseñan la interfaz?', a: 'Sí. Cuidamos el diseño y la experiencia de usuario para que tus herramientas sean claras, modernas y fáciles de usar.' }
  ];
}
