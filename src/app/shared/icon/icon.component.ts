import { Component, Input, OnChanges } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

/**
 * Lightweight inline line-icon set (stroke based).
 * Usage: <app-icon name="code"></app-icon>
 */
const ICONS: Record<string, string> = {
  monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><line x1="8.5" y1="20" x2="15.5" y2="20"/><line x1="12" y1="16" x2="12" y2="20"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v2.6M12 18.9v2.6M4.2 4.2l1.9 1.9M17.9 17.9l1.9 1.9M2.5 12h2.6M18.9 12h2.6M4.2 19.8l1.9-1.9M17.9 6.1l1.9-1.9"/>',
  settings: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v2.6M12 18.9v2.6M4.2 4.2l1.9 1.9M17.9 17.9l1.9 1.9M2.5 12h2.6M18.9 12h2.6M4.2 19.8l1.9-1.9M17.9 6.1l1.9-1.9"/>',
  code: '<polyline points="16 7 21 12 16 17"/><polyline points="8 7 3 12 8 17"/><line x1="13.5" y1="5" x2="10.5" y2="19"/>',
  terminal: '<rect x="2.5" y="4" width="19" height="16" rx="2"/><polyline points="6.5 9 9.5 12 6.5 15"/><line x1="12" y1="15" x2="17" y2="15"/>',
  calculator: '<rect x="5" y="2.5" width="14" height="19" rx="2"/><rect x="8" y="5.5" width="8" height="3" rx="0.6"/><line x1="9" y1="12" x2="9.01" y2="12"/><line x1="12" y1="12" x2="12.01" y2="12"/><line x1="15" y1="12" x2="15.01" y2="12"/><line x1="9" y1="15.5" x2="9.01" y2="15.5"/><line x1="12" y1="15.5" x2="12.01" y2="15.5"/><line x1="15" y1="15.5" x2="15.01" y2="15.5"/><line x1="9" y1="18.5" x2="12" y2="18.5"/>',
  server: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><line x1="7" y1="7.5" x2="7.01" y2="7.5"/><line x1="7" y1="16.5" x2="7.01" y2="16.5"/>',
  shield: '<path d="M12 3l7 3v5c0 4.6-3 8.1-7 9.6C8 19.1 5 15.6 5 11V6l7-3z"/>',
  shieldCheck: '<path d="M12 3l7 3v5c0 4.6-3 8.1-7 9.6C8 19.1 5 15.6 5 11V6l7-3z"/><polyline points="9 11.5 11.2 13.7 15.2 9.5"/>',
  headset: '<path d="M4 13v-1.5a8 8 0 0 1 16 0V13"/><rect x="2.5" y="13" width="4" height="6.5" rx="1.6"/><rect x="17.5" y="13" width="4" height="6.5" rx="1.6"/><path d="M20 19.5a4 4 0 0 1-4 3h-2.2"/>',
  rocket: '<path d="M5.5 15c-1.6 1.6-2 5.5-2 5.5s3.9-.4 5.5-2"/><path d="M9 11.5A13 13 0 0 1 17.5 3c2 0 3.5 1.5 3.5 3.5A13 13 0 0 1 12.5 15l-3.5-3.5z"/><circle cx="15" cy="9" r="1.5"/>',
  trending: '<polyline points="3 17 9 11 13 15 21 7"/><polyline points="15 7 21 7 21 13"/>',
  barChart: '<line x1="6" y1="20" x2="6" y2="12"/><line x1="12" y1="20" x2="12" y2="5"/><line x1="18" y1="20" x2="18" y2="14"/>',
  database: '<ellipse cx="12" cy="5.5" rx="7" ry="2.8"/><path d="M5 5.5v6c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8v-6"/><path d="M5 11.5v6c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8v-6"/>',
  cloud: '<path d="M7 18a4 4 0 0 1-.5-8 5.5 5.5 0 0 1 10.6-1.4A3.8 3.8 0 0 1 17.5 18H7z"/>',
  cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 3v2.5M15 3v2.5M9 18.5V21M15 18.5V21M3 9h2.5M3 15h2.5M18.5 9H21M18.5 15H21"/>',
  network: '<circle cx="12" cy="5" r="2.3"/><circle cx="5" cy="19" r="2.3"/><circle cx="19" cy="19" r="2.3"/><path d="M12 7.3v3.2M11.5 11.2 6.4 16.8M12.5 11.2l5.1 5.6"/>',
  printer: '<path d="M7 8.5V3.5h10v5"/><rect x="4" y="8.5" width="16" height="8" rx="2"/><rect x="7.5" y="13.5" width="9" height="6"/><circle cx="16.5" cy="11.5" r="0.7"/>',
  refresh: '<path d="M20.5 12a8.5 8.5 0 1 1-2.6-6.1"/><polyline points="20.5 4 20.5 9 15.5 9"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><line x1="16" y1="16" x2="21" y2="21"/>',
  fileSearch: '<path d="M14 2.5H7A2 2 0 0 0 5 4.5v15a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7.5z"/><polyline points="14 2.5 14 7.5 19 7.5"/><circle cx="11" cy="13" r="2.3"/><line x1="12.9" y1="14.9" x2="15" y2="17"/>',
  layers: '<polygon points="12 3 21 8 12 13 3 8 12 3"/><polyline points="3 13 12 18 21 13"/>',
  zap: '<polygon points="13 2 4 14 11 14 10 22 20 9 13 9 13 2"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M16 5.5a3 3 0 0 1 0 5.8"/><path d="M16.5 14.6A6 6 0 0 1 21 20"/>',
  user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="3" y1="12.5" x2="21" y2="12.5"/>',
  building: '<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/><path d="M10 21v-3h4v3"/>',
  hardDrive: '<rect x="3" y="13" width="18" height="6" rx="2"/><path d="M5.5 13l2-7.3A2 2 0 0 1 9.4 4h5.2a2 2 0 0 1 1.9 1.7L18.5 13"/><line x1="7" y1="16" x2="7.01" y2="16"/><line x1="10" y1="16" x2="10.01" y2="16"/>',
  save: '<path d="M5 3h11l3 3v15H5z"/><polyline points="8 3 8 8 15 8"/><rect x="8" y="13" width="8" height="6"/>',
  wifi: '<path d="M2 8.5a15 15 0 0 1 20 0"/><path d="M5 12a10 10 0 0 1 14 0"/><path d="M8.5 15.5a5 5 0 0 1 7 0"/><circle cx="12" cy="19" r="0.9"/>',
  api: '<path d="M8 4a3 3 0 0 0-3 3v2a2 2 0 0 1-2 2 2 2 0 0 1 2 2v2a3 3 0 0 0 3 3"/><path d="M16 4a3 3 0 0 1 3 3v2a2 2 0 0 0 2 2 2 2 0 0 0-2 2v2a3 3 0 0 1-3 3"/>',
  package: '<path d="M12 2.5l8 4.2v9.6L12 21l-8-4.7V6.7l8-4.2z"/><polyline points="4 7 12 11.5 20 7"/><line x1="12" y1="11.5" x2="12" y2="21"/>',
  ai: '<path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3z"/><path d="M18 14l.7 2L21 16.7l-2 .7L18.3 20l-.7-2L15.5 17.4l2-.7L18 14z"/>',
  receipt: '<path d="M6 2.5h12v19l-3-1.5-3 1.5-3-1.5-3 1.5z"/><line x1="9" y1="7.5" x2="15" y2="7.5"/><line x1="9" y1="11" x2="15" y2="11"/><line x1="9" y1="14.5" x2="13" y2="14.5"/>',
  fileText: '<path d="M14 2.5H7A2 2 0 0 0 5 4.5v15a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7.5z"/><polyline points="14 2.5 14 7.5 19 7.5"/><line x1="8.5" y1="12.5" x2="15.5" y2="12.5"/><line x1="8.5" y1="16" x2="13" y2="16"/>',
  clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><rect x="9" y="2.5" width="6" height="3" rx="1"/><line x1="8.5" y1="11" x2="15.5" y2="11"/><line x1="8.5" y1="14.5" x2="15.5" y2="14.5"/><line x1="8.5" y1="18" x2="13" y2="18"/>',
  scale: '<path d="M12 3v18"/><path d="M7 21h10"/><path d="M5 7l14-1"/><path d="M5 7 2.7 12a2.8 2.8 0 0 0 5 0L5 7zm14-1-2.3 5a2.8 2.8 0 0 0 5 0L19 6z"/>',
  seal: '<circle cx="12" cy="12" r="7"/><polyline points="9 12 11 14 15 10"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5"/>',
  link: '<path d="M9.5 14.5l5-5"/><path d="M8 11l-2 2a3 3 0 0 0 4.2 4.2l2-2"/><path d="M16 13l2-2a3 3 0 0 0-4.2-4.2l-2 2"/>',
  check: '<polyline points="4 12 9.5 17.5 20 6.5"/>',
  checkCircle: '<circle cx="12" cy="12" r="9"/><polyline points="8 12 11 15 16 9"/>',
  plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  minus: '<line x1="5" y1="12" x2="19" y2="12"/>',
  chevronDown: '<polyline points="6 9 12 15 18 9"/>',
  arrowRight: '<line x1="4" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/>',
  arrowUp: '<line x1="12" y1="20" x2="12" y2="5"/><polyline points="6 11 12 5 18 11"/>',
  phone: '<path d="M5 4h3l1.5 4-2 1.5a11 11 0 0 0 5 5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 3 6.2 2 2 0 0 1 5 4z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="3.5 6.5 12 12.5 20.5 6.5"/>',
  chat: '<path d="M21 11.5a8 8 0 0 1-11.5 7.2L4 20l1.3-4.5A8 8 0 1 1 21 11.5z"/>',
  whatsapp: '<path d="M21 11.5a8 8 0 0 1-11.5 7.2L4 20l1.3-4.5A8 8 0 1 1 21 11.5z"/><path d="M9 9.2c0-.4.3-.7.7-.6.3 0 .5.2.7.6l.5 1.2c.1.3.1.5-.1.7l-.4.5c.5.9 1.2 1.6 2.1 2.1l.5-.4c.2-.2.4-.2.7-.1l1.2.5c.4.2.6.4.6.7 0 .9-.8 1.4-1.6 1.4-2.7 0-5-2.3-5-5 0-.5.2-1.1.7-1.1z"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><polyline points="12 7 12 12 16 14"/>',
  mapPin: '<path d="M12 21s7-5.5 7-11a7 7 0 0 0-14 0c0 5.5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  send: '<path d="M21 3 3 10.5l7 2.5 2.5 7L21 3z"/><line x1="10" y1="13" x2="21" y2="3"/>',
  sparkles: '<path d="M12 3l1.7 4.6L18 9l-4.3 1.4L12 15l-1.7-4.6L6 9l4.3-1.4L12 3z"/><path d="M18.5 15l.6 1.7 1.7.6-1.7.6-.6 1.7-.6-1.7-1.7-.6 1.7-.6.6-1.7z"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  bulb: '<path d="M9.5 18h5M10.5 21h3"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  medal: '<circle cx="12" cy="9" r="5"/><polyline points="8.5 13 7 21 12 18.3 17 21 15.5 13"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.5 2.6 14.5 0 17M12 3.5c-2.6 2.5-2.6 14.5 0 17"/>',
  cart: '<circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/><path d="M3 4h2l2.2 11.2a1.5 1.5 0 0 0 1.5 1.2h7.8a1.5 1.5 0 0 0 1.5-1.2L20 8H6"/>',
  window: '<rect x="3" y="4" width="18" height="16" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><circle cx="6" cy="6.5" r="0.7"/><circle cx="8.5" cy="6.5" r="0.7"/>',
  workflow: '<rect x="3" y="4" width="6" height="6" rx="1.5"/><rect x="15" y="14" width="6" height="6" rx="1.5"/><path d="M9 7h4a3 3 0 0 1 3 3v4"/>',
  book: '<path d="M12 6c-2-1.3-4.5-1.8-7-1.5v13c2.5-.3 5 .2 7 1.5 2-1.3 4.5-1.8 7-1.5v-13c-2.5-.3-5 .2-7 1.5z"/><line x1="12" y1="6" x2="12" y2="19"/>',
  percent: '<line x1="6" y1="18" x2="18" y2="6"/><circle cx="7.5" cy="7.5" r="1.8"/><circle cx="16.5" cy="16.5" r="1.8"/>',
  calendar: '<rect x="4" y="5" width="16" height="16" rx="2"/><line x1="4" y1="9.5" x2="20" y2="9.5"/><line x1="8" y1="3" x2="8" y2="6.5"/><line x1="16" y1="3" x2="16" y2="6.5"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"/>',
  trophy: '<path d="M7 4h10v4a5 5 0 0 1-10 0V4z"/><path d="M7 5.5H4v1.5a3 3 0 0 0 3 3M17 5.5h3v1.5a3 3 0 0 1-3 3"/><line x1="12" y1="13" x2="12" y2="16.5"/><path d="M9 20h6M10 16.5h4V20h-4z"/>',
  star: '<polygon points="12 3 14.6 8.6 21 9.3 16.2 13.6 17.6 20 12 16.7 6.4 20 7.8 13.6 3 9.3 9.4 8.6 12 3"/>',
  message: '<path d="M4 5h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H9l-4 3.5V16H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/>',
  facebook: '<path d="M14.5 8H17V4.5h-2.6C11.8 4.5 10 6.2 10 9v2H7v3.5h3V20h3.6v-5.5H16l.5-3.5h-2.9V9.4c0-.9.3-1.4 1.3-1.4z"/>',
  instagram: '<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="12" cy="12" r="3.5"/><circle cx="16.8" cy="7.2" r="0.8"/>',
  tiktok: '<path d="M14.5 4.5c.9 1.7 2.2 2.8 4 3.2v2.9c-1.5-.1-2.7-.5-4-1.4v5.4c0 3.1-2.2 5.2-5.1 5.2-2.6 0-4.9-1.9-4.9-4.8 0-3.2 2.6-5 5.5-4.7v2.8c-1.3-.2-2.7.4-2.7 1.9 0 1.2 1 1.9 2 1.9 1.2 0 1.8-.8 1.8-1.9V4.5h3.4z"/>'
};

@Component({
  selector: 'app-icon',
  standalone: true,
  template: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" [innerHTML]="svg"></svg>`,
  styles: [
    ':host{display:inline-flex;flex:none;width:1.15em;height:1.15em;line-height:0}',
    'svg{width:100%;height:100%;display:block}'
  ]
})
export class IconComponent implements OnChanges {
  @Input() name = '';
  svg: SafeHtml = '';

  constructor(private sanitizer: DomSanitizer) {}

  ngOnChanges(): void {
    const markup = ICONS[this.name] ?? ICONS['sparkles'];
    this.svg = this.sanitizer.bypassSecurityTrustHtml(markup);
  }
}
