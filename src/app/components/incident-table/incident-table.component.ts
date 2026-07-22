import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { Engineer, Incident } from '../../models/incident.model';
import { IncidentService } from '../../services/incident.service';

@Component({
  selector: 'app-incident-table',
  templateUrl: './incident-table.component.html',
  styleUrl: './incident-table.component.scss',
})
export class IncidentTableComponent {
  incidents$: Observable<Incident[]> = this.incidentService.incidents$;
  engineers: Engineer[] = this.incidentService.getEngineers();

  constructor(private readonly incidentService: IncidentService) {}
}
