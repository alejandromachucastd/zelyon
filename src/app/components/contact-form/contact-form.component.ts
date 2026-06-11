import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { IconComponent } from '../../shared/icon/icon.component';
import { SITE } from '../../shared/site';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [ReactiveFormsModule, IconComponent],
  templateUrl: './contact-form.component.html',
  styleUrl: './contact-form.component.scss'
})
export class ContactFormComponent {
  private fb = inject(FormBuilder);
  site = SITE;
  submitted = false;
  submitAttempted = false;
  whatsappLink = '';
  readonly maxMessageLength = 1000;

  services = [
    'Servicios técnicos',
    'Desarrollo de software',
    'Servicios contables',
    'Otro'
  ];

  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    company: [''],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.minLength(7)]],
    service: ['', Validators.required],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(this.maxMessageLength)]]
  });

  field(name: string) {
    return this.form.get(name)!;
  }

  invalid(name: string): boolean {
    const c = this.field(name);
    return this.submitAttempted && c.invalid;
  }

  get messageLength(): number {
    return this.field('message').value?.length ?? 0;
  }

  submit(): void {
    this.submitAttempted = true;

    if (this.form.invalid) {
      return;
    }

    const v = this.form.getRawValue();
    const companyLine = v.company ? `Empresa: ${v.company}.%0A` : '';
    const text =
      `Hola ZELYON, soy ${v.name}.%0A` +
      companyLine +
      `Servicio de interes: ${v.service}.%0A` +
      `Teléfono: ${v.phone}%0ACorreo: ${v.email}%0A%0A${v.message}`;

    this.whatsappLink = `https://wa.me/${this.site.whatsappNumber}?text=${text}`;
    this.submitted = true;
  }

  reset(): void {
    this.submitted = false;
    this.submitAttempted = false;
    this.form.reset({ company: '', service: '' });
  }
}
