/** Central place for ZELYON brand & contact details. */
export const SITE = {
  name: 'ZELYON',
  slogan: 'Tecnología que trasciende',
  email: 'contacto@zelyon.com',
  phoneDisplay: '+52 449 000 0000',
  whatsappNumber: '524490000000',
  whatsappText: 'Hola ZELYON, me gustaria recibir más información.',
  hours: 'Lunes a sábado - 9:00 a 19:00',
  zone: 'Atención local y remota en todo México',
  get whatsappLink(): string {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(this.whatsappText)}`;
  },
  get mailto(): string {
    return `mailto:${this.email}`;
  },
  socials: [
    { label: 'Facebook', url: '#', icon: 'facebook' },
    { label: 'Instagram', url: '#', icon: 'instagram' },
    { label: 'TikTok', url: '#', icon: 'tiktok' },
    { label: 'WhatsApp', url: 'wa', icon: 'whatsapp' }
  ]
};

export const PAGE_MARQUEE_ITEMS = [
  'Sistemas a medida',
  'IA para negocios',
  'Desarrollo web',
  'Soporte técnico',
  'Automatización',
  'Contabilidad',
  'SAT'
];
