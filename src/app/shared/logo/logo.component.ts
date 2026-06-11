import { Component, Input } from '@angular/core';

let uid = 0;

@Component({
  selector: 'app-logo',
  standalone: true,
  template: `
    <span class="logo" [class.logo--lg]="size === 'lg'">
      @if (showMark) {
      <svg class="mark" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <linearGradient [attr.id]="mId" x1="0.15" y1="0" x2="0.85" y2="1">
            <stop offset="0" stop-color="#3b4350" />
            <stop offset="0.5" stop-color="#1b212c" />
            <stop offset="1" stop-color="#0a0d14" />
          </linearGradient>
          <linearGradient [attr.id]="cId" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="#22d3ee" />
            <stop offset="1" stop-color="#5eecff" />
          </linearGradient>
          <clipPath [attr.id]="clipId">
            <polygon points="20,20 80,20 80,34 45,66 80,66 80,80 20,80 20,66 55,34 20,34" />
          </clipPath>
        </defs>
        <g [attr.clip-path]="'url(#' + clipId + ')'">
          <polygon points="20,20 80,20 80,34 45,66 80,66 80,80 20,80 20,66 55,34 20,34"
            [attr.fill]="'url(#' + mId + ')'" />
          <rect x="0" y="46.5" width="100" height="6.4" [attr.fill]="'url(#' + cId + ')'" />
          <rect x="0" y="46.5" width="100" height="2" fill="#bff4ff" opacity="0.7" />
        </g>
        <polygon points="20,20 80,20 80,34 45,66 80,66 80,80 20,80 20,66 55,34 20,34"
          fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1.1"
          stroke-linejoin="round" />
      </svg>
      }
      @if (showWord) {
        <span class="word" [class.word--solo]="!showMark">ZELYON</span>
      }
    </span>
  `,
  styles: [`
    .logo { display: inline-flex; align-items: center; gap: 12px; }
    .mark {
      width: 36px; height: 36px; flex: none;
      filter: drop-shadow(0 0 9px rgba(34, 211, 238, 0.45));
    }
    .word {
      font-family: 'Space Grotesk', sans-serif;
      font-weight: 700; font-size: 1.28rem; letter-spacing: 0.2em;
      color: #fff; line-height: 1;
    }
    .word--solo { letter-spacing: 0.26em; }
    .logo--lg .mark { width: 46px; height: 46px; }
    .logo--lg .word { font-size: 1.6rem; }
  `]
})
export class LogoComponent {
  @Input() showWord = true;
  @Input() showMark = true;
  @Input() size: 'md' | 'lg' = 'md';
  private _id = uid++;
  mId = `zm-${this._id}`;
  cId = `zc-${this._id}`;
  clipId = `zcl-${this._id}`;
}
