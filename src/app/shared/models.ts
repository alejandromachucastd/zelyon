export interface ServiceItem {
  icon: string;
  title: string;
  description?: string;
}

export interface ServiceGalleryItem extends ServiceItem {
  slug: string;
  category: string;
  image: string;
  client?: string;
  year?: string;
  result?: string;
  audience?: string;
  tags: string[];
  highlights: string[];
  deliverables?: string[];
  detail?: string;
  featured?: boolean;
}

export interface ValueItem {
  icon: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  title: string;
  description?: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface PackageItem {
  name: string;
  price?: string;
  tagline: string;
  features: string[];
  featured?: boolean;
}
