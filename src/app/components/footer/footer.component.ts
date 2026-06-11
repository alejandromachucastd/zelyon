import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LogoComponent } from '../../shared/logo/logo.component';
import { IconComponent } from '../../shared/icon/icon.component';
import { SITE } from '../../shared/site';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, LogoComponent, IconComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  site = SITE;
  year = new Date().getFullYear();

  menu = [
    { label: 'Inicio', path: '/' },
    { label: 'Acerca de nosotros', path: '/nosotros' },
    { label: 'Servicios técnicos', path: '/servicios-tecnicos' },
    { label: 'Desarrollo', path: '/desarrollo' },
    { label: 'Contabilidad', path: '/contabilidad' },
    { label: 'Contacto', path: '/contacto' }
  ];

  socialUrl(url: string): string {
    return url === 'wa' ? this.site.whatsappLink : url;
  }
}
