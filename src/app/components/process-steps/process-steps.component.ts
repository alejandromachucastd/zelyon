import { Component, Input } from '@angular/core';
import { ProcessStep } from '../../shared/models';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-process-steps',
  standalone: true,
  imports: [RevealDirective],
  template: `
    <ol class="steps">
      @for (step of steps; track step.title; let i = $index) {
        <li class="step" appReveal [revealDelay]="i * 90">
          <div class="step__num">{{ i + 1 < 10 ? '0' : '' }}{{ i + 1 }}</div>
          <div class="step__body">
            <h3>{{ step.title }}</h3>
            @if (step.description) {
              <p>{{ step.description }}</p>
            }
          </div>
        </li>
      }
    </ol>
  `,
  styleUrl: './process-steps.component.scss'
})
export class ProcessStepsComponent {
  @Input() steps: ProcessStep[] = [];
}
