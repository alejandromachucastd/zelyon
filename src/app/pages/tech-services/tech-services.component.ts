import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroSectionComponent } from '../../components/hero-section/hero-section.component';
import { Sphere3dComponent } from '../../components/sphere-3d/sphere-3d.component';
import { PromoSectionComponent } from '../../components/promo-section/promo-section.component';
import { ProcessStepsComponent } from '../../components/process-steps/process-steps.component';
import { CtaSectionComponent } from '../../components/cta-section/cta-section.component';
import { FaqAccordionComponent } from '../../components/faq-accordion/faq-accordion.component';
import { SectionHeaderComponent } from '../../components/section-header/section-header.component';
import { IconComponent } from '../../shared/icon/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { FaqItem, PackageItem, ProcessStep, ServiceGalleryItem, ServiceItem } from '../../shared/models';
import { MarqueeComponent } from '../../components/marquee/marquee.component';
import { PAGE_MARQUEE_ITEMS } from '../../shared/site';
import { ServiceGalleryComponent } from '../../components/service-gallery/service-gallery.component';
import { ServiceRailComponent } from '../../components/service-rail/service-rail.component';

@Component({
  selector: 'app-tech-services',
  standalone: true,
  imports: [
    RouterLink,
    HeroSectionComponent,
    Sphere3dComponent,
    PromoSectionComponent,
    ProcessStepsComponent,
    CtaSectionComponent,
    FaqAccordionComponent,
    SectionHeaderComponent,
    IconComponent,
    RevealDirective,
    MarqueeComponent,
    ServiceGalleryComponent,
    ServiceRailComponent
  ],
  templateUrl: './tech-services.component.html',
  styleUrl: './tech-services.component.scss'
})
export class TechServicesComponent {
  pageMarquee = PAGE_MARQUEE_ITEMS;

  portfolioItems: ServiceGalleryItem[] = [
    {
      slug: 'mesa-ayuda-corporativa',
      icon: 'monitor',
      title: 'Mesa de ayuda para oficina administrativa',
      description: 'Soporte y estabilización de 22 equipos con incidencias recurrentes.',
      detail: 'Centralizamos incidencias, eliminamos cuellos de botella de red y estandarizamos mantenimiento para que la oficina dejara de perder horas cada semana.',
      category: 'Soporte',
      image: 'images/portfolio-tech-1.svg',
      client: 'Despacho local',
      year: '2025',
      result: 'Reducción clara de interrupciones operativas.',
      audience: 'Equipos administrativos con fallas frecuentes, lentitud y soporte reactivo.',
      tags: ['Mesa de ayuda', 'Equipos', 'Red interna'],
      highlights: ['Inventario técnico inicial', 'Prioridad por area crítica', 'Mantenimiento calendarizado'],
      deliverables: ['Bitácora de incidencias', 'Equipos estabilizados', 'Plan base de soporte']
    },
    {
      slug: 'red-punto-de-venta',
      icon: 'network',
      title: 'Renovación de red para punto de venta',
      description: 'Reconfiguración de conectividad para mejorar estabilidad de caja e impresión.',
      detail: 'Reordenamos la topología, aislamos problemas de cobertura y dejamos un esquema más confiable para caja, impresoras y administración.',
      category: 'Infraestructura',
      image: 'images/portfolio-tech-2.svg',
      client: 'Comercio retail',
      year: '2024',
      result: 'Operación más estable en ventas e impresión.',
      audience: 'Negocios con cajas, impresoras y equipos compitiendo por una red mal resuelta.',
      tags: ['WiFi', 'Punto de venta', 'Impresoras'],
      highlights: ['Levantamiento de nodos', 'Separación de tráfico crítico', 'Pruebas de cobertura'],
      deliverables: ['Red optimizada', 'Parametros documentados', 'Checklist de continuidad']
    },
    {
      slug: 'backups-operacion-local',
      icon: 'save',
      title: 'Esquema de respaldo para archivos de operación',
      description: 'Protección básica de documentos y reportes críticos del negocio.',
      detail: 'Diseñamos una rutina de respaldo sencilla, entendible y sostenible para proteger información clave sin volver el proceso pesado.',
      category: 'Protección',
      image: 'images/portfolio-tech-3.svg',
      client: 'Negocio local',
      year: '2025',
      result: 'Menor riesgo de pérdida y mejor control documental.',
      audience: 'Equipos sin rutina clara de respaldos ni estructura de carpetas críticas.',
      tags: ['Backups', 'Documentos', 'Continuidad'],
      highlights: ['Identificación de archivos clave', 'Ruta de copias', 'Frecuencia sugerida'],
      deliverables: ['Esquema de respaldo', 'Organización documental', 'Protocolo de uso']
    }
  ];

  services: ServiceItem[] = [
    { icon: 'monitor', title: 'Reparación de computadoras', description: 'Diagnóstico y corrección de fallas en equipos de trabajo.' },
    { icon: 'gear', title: 'Mantenimiento preventivo', description: 'Rutinas para evitar caídas, lentitud y desgaste prematuro.' },
    { icon: 'package', title: 'Instalación de software', description: 'Programas y herramientas listos para operar sin fricciones.' },
    { icon: 'network', title: 'Instalación de redes', description: 'Conectividad más estable para oficinas, cajas y administración.' },
    { icon: 'printer', title: 'Configuración de impresoras', description: 'Conexión local o en red para equipos compartidos.' },
    { icon: 'headset', title: 'Soporte remoto', description: 'Atención ágil a distancia para incidencias operativas.' }
  ];

  packages: PackageItem[] = [
    {
      name: 'Básico',
      tagline: 'Diagnóstico y mantenimiento',
      features: [
        'Diagnóstico técnico completo',
        'Mantenimiento preventivo',
        'Optimización del equipo',
        'Recomendaciones personalizadas'
      ]
    },
    {
      name: 'Negocio',
      tagline: 'Soporte para varios equipos',
      featured: true,
      features: [
        'Todo lo del plan Básico',
        'Soporte para varios equipos',
        'Configuración de red e impresoras',
        'Soporte remoto incluido',
        'Atención prioritaria'
      ]
    },
    {
      name: 'Empresarial',
      tagline: 'Soporte recurrente y asesoría',
      features: [
        'Todo lo del plan Negocio',
        'Soporte recurrente programado',
        'Asesoría tecnologica continua',
        'Respaldo de información',
        'Plan a la medida de tu empresa'
      ]
    }
  ];

  process: ProcessStep[] = [
    { title: 'Revisión', description: 'Recibimos tu equipo o solicitud y revisamos el estado general.' },
    { title: 'Diagnóstico', description: 'Identificamos la causa real de la falla o necesidad.' },
    { title: 'Cotización', description: 'Te presentamos costos y tiempos claros antes de actuar.' },
    { title: 'Reparación o configuración', description: 'Ejecutamos el servicio con calidad y cuidado.' },
    { title: 'Entrega y recomendaciones', description: 'Te entregamos todo funcionando, con consejos para evitar futuras fallas.' }
  ];

  faqs: FaqItem[] = [
    { q: '¿Atienden computadoras personales y de negocio?', a: 'Sí.Damos servicio tanto a equipos personales como a los de negocios y empresas, de escritorio o laptops.' },
    { q: '¿Dan soporte remoto?', a: 'Sí.Muchos problemas se resuelven de forma remota y segura, sin que tengas que trasladar tus equipos.' },
    { q: '¿Pueden instalar programas?', a: 'Claro. Instalamos y configuramos software, licencias y herramientas que tu negocio necesite.' },
    { q: '¿Hacen mantenimiento preventivo?', a: 'Sí.El mantenimiento preventivo ayuda a evitar fallas y a alargar la vida útil de tus equipos.' },
    { q: '¿Pueden configurar redes e impresoras?', a: 'Por supuesto. Instalamos y configuramos redes, impresoras locales y en red para que todo quede listo para trabajar.' }
  ];
}
