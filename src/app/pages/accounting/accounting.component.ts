import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroSectionComponent } from '../../components/hero-section/hero-section.component';
import { Sphere3dComponent } from '../../components/sphere-3d/sphere-3d.component';
import { PromoSectionComponent } from '../../components/promo-section/promo-section.component';
import { CtaSectionComponent } from '../../components/cta-section/cta-section.component';
import { FaqAccordionComponent } from '../../components/faq-accordion/faq-accordion.component';
import { SectionHeaderComponent } from '../../components/section-header/section-header.component';
import { IconComponent } from '../../shared/icon/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { FaqItem, ServiceGalleryItem, ServiceItem } from '../../shared/models';
import { MarqueeComponent } from '../../components/marquee/marquee.component';
import { PAGE_MARQUEE_ITEMS } from '../../shared/site';
import { ServiceGalleryComponent } from '../../components/service-gallery/service-gallery.component';
import { ServiceRailComponent } from '../../components/service-rail/service-rail.component';

@Component({
  selector: 'app-accounting',
  standalone: true,
  imports: [
    RouterLink,
    HeroSectionComponent,
    Sphere3dComponent,
    PromoSectionComponent,
    CtaSectionComponent,
    FaqAccordionComponent,
    SectionHeaderComponent,
    IconComponent,
    RevealDirective,
    MarqueeComponent,
    ServiceGalleryComponent,
    ServiceRailComponent
  ],
  templateUrl: './accounting.component.html',
  styleUrl: './accounting.component.scss'
})
export class AccountingComponent {
  pageMarquee = PAGE_MARQUEE_ITEMS;

  portfolioItems: ServiceGalleryItem[] = [
    {
      slug: 'orden-facturacion-negocio',
      icon: 'receipt',
      title: 'Orden de facturación para negocio comercial',
      description: 'Reorganización del flujo de CFDI y control documental.',
      detail: 'Aterrizamos un proceso más ordenado de emisión y seguimiento para reducir errores operativos y dependencia de memoria o improvisación.',
      category: 'Fiscal',
      image: 'images/portfolio-acc-1.svg',
      client: 'Negocio comercial',
      year: '2025',
      result: 'Mejor control de comprobantes y seguimiento.',
      audience: 'Personas físicas, profesionistas y negocios que emiten comprobantes de forma recurrente.',
      tags: ['CFDI', 'Facturas', 'Control'],
      highlights: ['Emisión ordenada', 'Acompañamiento en proceso', 'Revisión básica de flujo'],
      deliverables: ['Facturación operativa', 'Orden documental', 'Recomendaciones de control']
    },
    {
      slug: 'seguimiento-mensual-contribuyente',
      icon: 'calendar',
      title: 'Seguimiento mensual para contribuyente activo',
      description: 'Rutina de cumplimiento y control para periodos mensuales.',
      detail: 'Establecimos una dinámica ordenada de recopilación y presentación para evitar atrasos y dar visibilidad mensual del estado fiscal.',
      category: 'Declaraciones',
      image: 'images/portfolio-acc-2.svg',
      client: 'Profesionista independiente',
      year: '2024',
      result: 'Mayor continuidad y menos riesgo de atrasos.',
      audience: 'Contribuyentes con obligaciones mensuales ante el SAT.',
      tags: ['Mensual', 'Cumplimiento', 'SAT'],
      highlights: ['Revisión de información', 'Presentación oportuna', 'Seguimiento mensual'],
      deliverables: ['Declaración presentada', 'Control de periodos', 'Recordatorio de continuidad']
    },
    {
      slug: 'cierre-anual-pyme',
      icon: 'fileText',
      title: 'Cierre anual con información centralizada',
      description: 'Preparación documental para declaración anual más clara.',
      detail: 'Concentramos información, depuramos pendientes y dimos una ruta de cierre más controlada para la presentación anual.',
      category: 'Declaraciones',
      image: 'images/portfolio-acc-3.svg',
      client: 'PyME local',
      year: '2025',
      result: 'Proceso anual más limpio y con mejor trazabilidad.',
      audience: 'Personas físicas, profesionistas y negocios que requieren cierre anual ordenado.',
      tags: ['Anual', 'Cierre', 'Presentación'],
      highlights: ['Concentrado de información', 'Revisión de datos', 'Presentación final'],
      deliverables: ['Declaración anual', 'Resumen de información', 'Observaciones clave']
    },
    {
      slug: 'regularizacion-opinion-positiva',
      icon: 'shieldCheck',
      title: 'Regularización para opinion positiva',
      description: 'Revisión de pendientes y ruta para obtener mejor estatus fiscal.',
      detail: 'Identificamos fricciones, ordenamos pendientes y trazamos una ruta clara para mejorar condiciones de cumplimiento ante terceros.',
      category: 'Fiscal',
      image: 'images/portfolio-acc-1.svg',
      client: 'Proveedor de servicios',
      year: '2026',
      result: 'Mayor claridad sobre pendientes fiscales.',
      audience: 'Negocios que necesitan validar situación fiscal ante clientes o instituciones.',
      tags: ['Cumplimiento', 'Opinion positiva', 'Validación'],
      highlights: ['Revisión de estatus', 'Gestión del documento', 'Detección de pendientes'],
      deliverables: ['Opinion obtenida', 'Estatus revisado', 'Acciones sugeridas']
    },
    {
      slug: 'asesoria-reorden-operacion',
      icon: 'scale',
      title: 'Asesoría fiscal para reordenar operación',
      description: 'Acompañamiento inicial para tomar decisiones con más criterio.',
      detail: 'Traducimos dudas fiscales a una ruta comprensible, priorizando decisiones concretas antes de que escalen en costo o desorden.',
      category: 'Asesoría',
      image: 'images/portfolio-acc-3.svg',
      client: 'Emprendimiento en crecimiento',
      year: '2025',
      result: 'Mejor visibilidad y decisiones menos reactivas.',
      audience: 'Personas y negocios que necesitan criterio antes de tomar decisiones fiscales.',
      tags: ['Orientación', 'Decisión', 'Planeación'],
      highlights: ['Revisión de contexto', 'Explicación clara', 'Recomendación inicial'],
      deliverables: ['Sesión de orientación', 'Siguientes pasos', 'Enfoque recomendado']
    },
    {
      slug: 'ruta-regularizacion-fiscal',
      icon: 'percent',
      title: 'Ruta de regularización fiscal',
      description: 'Diagnóstico inicial y plan de acción para ponerse al corriente.',
      detail: 'Ordenamos pendientes, separamos urgencias de contexto y planteamos una secuencia de regularización más realista para avanzar sin improvisar.',
      category: 'Fiscal',
      image: 'images/portfolio-acc-2.svg',
      client: 'Negocio con rezagos',
      year: '2026',
      result: 'Ruta clara para volver a cumplimiento.',
      audience: 'Personas o negocios con rezagos, omisiones o necesidad de ponerse en orden.',
      tags: ['Regularización', 'Pendientes', 'Orden'],
      highlights: ['Revisión inicial', 'Ruta de regularización', 'Priorización de acciones'],
      deliverables: ['Diagnóstico de pendientes', 'Plan de acción', 'Seguimiento base']
    }
  ];

  services: ServiceItem[] = [
    { icon: 'receipt', title: 'Facturación electrónica', description: 'Emisión y control ordenado de comprobantes.' },
    { icon: 'calendar', title: 'Declaraciones mensuales', description: 'Seguimiento puntual de obligaciones periódicas.' },
    { icon: 'fileText', title: 'Declaraciones anuales', description: 'Preparación y presentación de cierre fiscal.' },
    { icon: 'fileSearch', title: 'Constancia fiscal', description: 'Obtención o actualización de documentos base.' },
    { icon: 'scale', title: 'Asesoría fiscal', description: 'Orientación para decisiones con más claridad.' },
    { icon: 'building', title: 'Trámites SAT', description: 'Acompañamiento práctico en gestiones fiscales.' }
  ];

  faqs: FaqItem[] = [
    { q: '¿Pueden ayudarme con mi constancia de situación fiscal?', a: 'Sí.Te apoyamos a obtener o actualizar tu constancia de situación fiscal de forma rápida y sin complicaciones.' },
    { q: '¿Hacen declaraciones mensuales?', a: 'Sí.Realizamos tus declaraciones mensuales para mantener tus obligaciones al día y evitar recargos.' },
    { q: '¿Pueden apoyarme con facturación?', a: 'Claro. Te ayudamos con la facturación electrónica y a mantener tus comprobantes en orden.' },
    { q: '¿Dan asesoría sobre mi régimen fiscal?', a: 'Sí.Te orientamos sobre el régimen fiscal más conveniente para tu actividad y, si aplica, gestionamos el cambio.' },
    { q: '¿También hacen trámites ante el SAT?', a: 'Por supuesto. Realizamos diversos trámites ante el SAT, como alta de RFC, opinión de cumplimiento y más.' },
    { q: '¿Atienden personas físicas y negocios?', a: 'Sí.Atendemos a personas físicas, emprendedores, profesionistas y empresas, adaptándonos a cada situación.' }
  ];
}
