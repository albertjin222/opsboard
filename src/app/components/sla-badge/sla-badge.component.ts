import { Component, Input } from '@angular/core';
import { SlaState } from '../models/incident.model';

@Component({
  selector: 'app-sla-badge',
  template: `
    <span class="sla-badge" [ngClass]="state">
      {{ label }}
    </span>
  `,
  styles: [
    `
      .sla-badge {
        display: inline-block;
        padding: 0.2rem 0.55rem;
        border-radius: 999px;
        font-size: 0.75rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.03em;
      }
      .ok {
        background: #dcfce7;
        color: #166534;
      }
      .warning {
        background: #fef9c3;
        color: #854d0e;
      }
      .breached {
        background: #fee2e2;
        color: #991b1b;
      }
    `,
  ],
})
export class SlaBadgeComponent {
  @Input({ required: true }) state!: SlaState;

  get label(): string {
    switch (this.state) {
      case 'ok':
        return 'SLA OK';
      case 'warning':
        return 'At risk';
      case 'breached':
        return 'Breached';
    }
  }
}
