import { Component } from '@angular/core';
import { HeroSectionComponent } from '../../components/hero-section/hero-section.component';
import { Sphere3dComponent } from '../../components/sphere-3d/sphere-3d.component';
import { ContactFormComponent } from '../../components/contact-form/contact-form.component';
import { FaqAccordionComponent } from '../../components/faq-accordion/faq-accordion.component';
import { MarqueeComponent } from '../../components/marquee/marquee.component';
import { SectionHeaderComponent } from '../../components/section-header/section-header.component';
import { IconComponent } from '../../shared/icon/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { PAGE_MARQUEE_ITEMS, SITE } from '../../shared/site';
import { FaqItem } from '../../shared/models';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [
    HeroSectionComponent,
    Sphere3dComponent,
    ContactFormComponent,
    FaqAccordionComponent,
    MarqueeComponent,
    SectionHeaderComponent,
    IconComponent,
    RevealDirective
  ],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  pageMarquee = PAGE_MARQUEE_ITEMS;
  site = SITE;
  telLink = `tel:+${SITE.whatsappNumber}`;
  callLink = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
    'Hola ZELYON, me gustaria agendar una llamada.'
  )}`;

  contactInfo = [
    {
      icon: 'whatsapp',
      label: 'WhatsApp',
      value: SITE.phoneDisplay,
      detail: 'Escribenos directo',
      href: SITE.whatsappLink,
      external: true
    },
    {
      icon: 'mail',
      label: 'Correo',
      value: SITE.email,
      detail: 'Te respondemos a la brevedad',
      href: SITE.mailto,
      external: false
    },
    {
      icon: 'clock',
      label: 'Horario de atención',
      value: 'Lunes a sábado',
      detail: '9:00 a 19:00',
      href: '',
      external: false
    },
    {
      icon: 'headset',
      label: 'Tiempo de respuesta',
      value: 'Menos de 24 horas habiles',
      detail: 'Atención local y remota',
      href: '',
      external: false
    }
  ];

  faqs: FaqItem[] = [
    {
      q: '¿Cuánto tardan en responder?',
      a: 'Normalmente respondemos el mismo día hábil. Por WhatsApp la respuesta suele ser aún más rápida.'
    },
    {
      q: '¿Puedo pedir una cotización sin compromiso?',
      a: 'Sí.Cotizar con nosotros no tiene ningún costo ni compromiso; te orientamos con gusto.'
    },
    {
      q: '¿Atienden por WhatsApp?',
      a: 'Sí.WhatsApp es uno de nuestros canales principales para atenderte de forma rápida y cercana.'
    },
    {
      q: '¿Pueden agendar una llamada?',
      a: 'Claro. Si lo prefieres, agendamos una llamada para conversar con calma sobre lo que necesitas.'
    },
    {
      q: '¿Qué información debo enviar para cotizar?',
      a: 'Cuéntanos qué necesitas, el tipo de servicio y, si puedes, algún detalle o ejemplo. Con eso podemos orientarte y preparar una propuesta.'
    }
  ];
}
