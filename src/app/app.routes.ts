import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent),
    title: 'ZELYON · Tecnología que trasciende',
    data: {
      animation: 'home',
      description: 'Soluciones tecnológicas, desarrollo de software, soporte técnico y servicios contables para hacer crecer tu negocio. ZELYON reúne todo en un solo lugar.'
    }
  },
  {
    path: 'nosotros',
    loadComponent: () => import('./pages/about/about.component').then(m => m.AboutComponent),
    title: 'Acerca de nosotros · ZELYON',
    data: {
      animation: 'nosotros',
      description: 'Conoce a ZELYON: un aliado tecnológico que une soporte, desarrollo y respaldo contable para acompañar a tu negocio de principio a fin.'
    }
  },
  {
    path: 'servicios-tecnicos',
    loadComponent: () =>
      import('./pages/tech-services/tech-services.component').then(m => m.TechServicesComponent),
    title: 'Servicios técnicos · ZELYON',
    data: {
      animation: 'tecnicos',
      description: 'Soporte técnico profesional: mantenimiento, redes, equipos e impresoras para que tu negocio no se detenga.'
    }
  },
  {
    path: 'desarrollo',
    loadComponent: () =>
      import('./pages/dev-services/dev-services.component').then(m => m.DevServicesComponent),
    title: 'Desarrollo de software · ZELYON',
    data: {
      animation: 'desarrollo',
      description: 'Desarrollo de software a la medida: páginas web, sistemas, automatización e IA pensados para los procesos reales de tu negocio.'
    }
  },
  {
    path: 'contabilidad',
    loadComponent: () =>
      import('./pages/accounting/accounting.component').then(m => m.AccountingComponent),
    title: 'Servicios contables · ZELYON',
    data: {
      animation: 'contabilidad',
      description: 'Servicios contables y fiscales con respaldo profesional: facturación, declaraciones y trámites ante el SAT.'
    }
  },
  {
    path: 'contacto',
    loadComponent: () =>
      import('./pages/contact/contact.component').then(m => m.ContactComponent),
    title: 'Contacto · ZELYON',
    data: {
      animation: 'contacto',
      description: 'Contacta a ZELYON. Cuéntanos qué necesitas y te orientamos con la mejor solución, sin compromiso.'
    }
  },
  { path: '**', redirectTo: '' }
];
