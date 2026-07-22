export type IncidentSeverity = 'P1' | 'P2' | 'P3';
export type IncidentStatus = 'open' | 'investigating' | 'mitigated' | 'resolved';
export type SlaState = 'ok' | 'warning' | 'breached';

export interface Incident {
  id: string;
  title: string;
  service: string;
  severity: IncidentSeverity;
  status: IncidentStatus;
  assignee: string | null;
  openedAt: Date;
  slaMinutes: number;
  elapsedMinutes: number;
}

export interface Engineer {
  id: string;
  name: string;
  onCall: boolean;
}
