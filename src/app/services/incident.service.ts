import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Engineer, Incident, SlaState } from '../models/incident.model';

@Injectable({ providedIn: 'root' })
export class IncidentService {
  private readonly engineers: Engineer[] = [
    { id: 'eng-1', name: 'Morgan Lee', onCall: true },
    { id: 'eng-2', name: 'Alex Rivera', onCall: false },
    { id: 'eng-3', name: 'Sam Okonkwo', onCall: true },
    { id: 'eng-4', name: 'Jordan Kim', onCall: false },
  ];

  private readonly incidentsSubject = new BehaviorSubject<Incident[]>([
    {
      id: 'INC-1042',
      title: 'Payment gateway latency spike',
      service: 'billing-api',
      severity: 'P1',
      status: 'investigating',
      assignee: 'Morgan Lee',
      openedAt: new Date(Date.now() - 42 * 60 * 1000),
      slaMinutes: 60,
      elapsedMinutes: 42,
    },
    {
      id: 'INC-1041',
      title: 'Elevated 5xx on auth service',
      service: 'auth-service',
      severity: 'P2',
      status: 'open',
      assignee: null,
      openedAt: new Date(Date.now() - 18 * 60 * 1000),
      slaMinutes: 120,
      elapsedMinutes: 18,
    },
    {
      id: 'INC-1040',
      title: 'Stale cache on product catalog',
      service: 'catalog-cdn',
      severity: 'P3',
      status: 'mitigated',
      assignee: 'Sam Okonkwo',
      openedAt: new Date(Date.now() - 95 * 60 * 1000),
      slaMinutes: 240,
      elapsedMinutes: 95,
    },
    {
      id: 'INC-1039',
      title: 'Webhook delivery backlog',
      service: 'events-worker',
      severity: 'P2',
      status: 'resolved',
      assignee: 'Alex Rivera',
      openedAt: new Date(Date.now() - 310 * 60 * 1000),
      slaMinutes: 120,
      elapsedMinutes: 118,
    },
  ]);

  readonly incidents$ = this.incidentsSubject.asObservable();

  getEngineers(): Engineer[] {
    return this.engineers;
  }

  assignIncident(incidentId: string, assignee: string): void {
    this.incidentsSubject.next(
      this.incidentsSubject.value.map((inc) =>
        inc.id === incidentId
          ? { ...inc, assignee, status: inc.status === 'open' ? 'investigating' : inc.status }
          : inc
      )
    );
  }

  updateStatus(incidentId: string, status: Incident['status']): void {
    this.incidentsSubject.next(
      this.incidentsSubject.value.map((inc) =>
        inc.id === incidentId ? { ...inc, status } : inc
      )
    );
  }

  getSlaState(incident: Incident): SlaState {
    const ratio = incident.elapsedMinutes / incident.slaMinutes;
    if (ratio >= 1) return 'breached';
    if (ratio >= 0.75) return 'warning';
    return 'ok';
  }
}
