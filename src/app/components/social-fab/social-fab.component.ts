import { Component, ElementRef, HostListener } from '@angular/core';
import { IconComponent } from '../../shared/icon/icon.component';
import { SITE } from '../../shared/site';

/** Floating action button that fans out the social networks on click. */
@Component({
  selector: 'app-social-fab',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './social-fab.component.html',
  styleUrl: './social-fab.component.scss'
})
export class SocialFabComponent {
  open = false;
  socials = SITE.socials;

  constructor(private host: ElementRef<HTMLElement>) {}

  toggle(): void {
    this.open = !this.open;
  }

  close(): void {
    this.open = false;
  }

  socialUrl(url: string): string {
    return url === 'wa' ? SITE.whatsappLink : url;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open) this.close();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (this.open && !this.host.nativeElement.contains(event.target as Node)) {
      this.close();
    }
  }
}
