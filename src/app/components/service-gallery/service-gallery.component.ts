import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../../shared/icon/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { ServiceGalleryItem } from '../../shared/models';

@Component({
  selector: 'app-service-gallery',
  standalone: true,
  imports: [RouterLink, IconComponent, RevealDirective],
  templateUrl: './service-gallery.component.html',
  styleUrl: './service-gallery.component.scss'
})
export class ServiceGalleryComponent implements OnChanges {
  @Input({ required: true }) items: ServiceGalleryItem[] = [];
  @Input() pageSize = 6;
  @Input() ctaLabel = 'Solicitar algo similar';
  @Input() contactLink = '/contacto';
  @Input() itemLabelPlural = 'proyectos';
  @Input() allLabel = 'Todos';

  selectedCategory = 'Todos';
  currentPage = 1;
  selectedItem: ServiceGalleryItem | null = null;

  get categories(): string[] {
    return [this.allLabel, ...new Set(this.items.map(item => item.category))];
  }

  get filteredItems(): ServiceGalleryItem[] {
    if (this.selectedCategory === this.allLabel) return this.items;
    return this.items.filter(item => item.category === this.selectedCategory);
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filteredItems.length / this.pageSize));
  }

  get paginatedItems(): ServiceGalleryItem[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredItems.slice(start, start + this.pageSize);
  }

  get pageNumbers(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['allLabel'] && (!this.selectedCategory || this.selectedCategory === changes['allLabel'].previousValue)) {
      this.selectedCategory = this.allLabel;
    }

    if (!this.categories.includes(this.selectedCategory)) {
      this.selectedCategory = this.allLabel;
      this.currentPage = 1;
    }

    if (this.currentPage > this.totalPages) {
      this.currentPage = this.totalPages;
    }
  }

  setCategory(category: string): void {
    this.selectedCategory = category;
    this.currentPage = 1;
  }

  goToPage(page: number): void {
    this.currentPage = Math.min(this.totalPages, Math.max(1, page));
  }

  openDetail(item: ServiceGalleryItem): void {
    this.selectedItem = item;
  }

  closeDetail(): void {
    this.selectedItem = null;
  }
}
