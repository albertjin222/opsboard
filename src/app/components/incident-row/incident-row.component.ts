import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Engineer, Incident } from '../../models/incident.model';
import { IncidentService } from '../../services/incident.service';

@Component({
  selector: 'app-incident-row',
  templateUrl: './incident-row.component.html',
  styleUrl: './incident-row.component.scss',
})
export class IncidentRowComponent {
  @Input({ required: true }) incident!: Incident;
  @Input({ required: true }) engineers!: Engineer[];
  @Output() assigned = new EventEmitter<void>();

  constructor(private readonly incidentService: IncidentService) {}

  get slaState() {
    return this.incidentService.getSlaState(this.incident);
  }

  onAssign(engineerName: string): void {
    this.incidentService.assignIncident(this.incident.id, engineerName);
    this.assigned.emit();
  }

  onStatusChange(status: Incident['status']): void {
    this.incidentService.updateStatus(this.incident.id, status);
  }
}
