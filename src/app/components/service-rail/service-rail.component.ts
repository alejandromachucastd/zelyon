import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, HostListener, Input, ViewChild } from '@angular/core';
import { IconComponent } from '../../shared/icon/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { ServiceItem } from '../../shared/models';

@Component({
  selector: 'app-service-rail',
  standalone: true,
  imports: [CommonModule, IconComponent, RevealDirective],
  templateUrl: './service-rail.component.html',
  styleUrl: './service-rail.component.scss'
})
export class ServiceRailComponent implements AfterViewInit {
  @Input({ required: true }) items: ServiceItem[] = [];
  @ViewChild('track') trackRef?: ElementRef<HTMLElement>;
  activeIndex = 0;

  ngAfterViewInit(): void {
    this.syncActiveIndex();
  }

  scroll(direction: -1 | 1): void {
    const track = this.trackRef?.nativeElement;
    if (!track) return;
    track.scrollBy({ left: direction * Math.min(track.clientWidth * 0.82, 420), behavior: 'smooth' });
    queueMicrotask(() => this.syncActiveIndex());
  }

  goTo(index: number): void {
    const track = this.trackRef?.nativeElement;
    if (!track) return;
    const card = track.children.item(index) as HTMLElement | null;
    if (!card) return;
    track.scrollTo({ left: card.offsetLeft, behavior: 'smooth' });
    this.activeIndex = index;
  }

  onTrackScroll(): void {
    this.syncActiveIndex();
  }

  @HostListener('window:resize')
  onResize(): void {
    this.syncActiveIndex();
  }

  private syncActiveIndex(): void {
    const track = this.trackRef?.nativeElement;
    if (!track || !track.children.length) return;

    const center = track.scrollLeft + track.clientWidth / 2;
    let bestIndex = 0;
    let bestDistance = Number.POSITIVE_INFINITY;

    Array.from(track.children).forEach((child, index) => {
      const element = child as HTMLElement;
      const childCenter = element.offsetLeft + element.offsetWidth / 2;
      const distance = Math.abs(childCenter - center);

      if (distance < bestDistance) {
        bestDistance = distance;
        bestIndex = index;
      }
    });

    this.activeIndex = bestIndex;
  }
}
