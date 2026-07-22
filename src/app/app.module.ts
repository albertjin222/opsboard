import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { AppComponent } from './app.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { IncidentTableComponent } from './components/incident-table/incident-table.component';
import { IncidentRowComponent } from './components/incident-row/incident-row.component';
import { SlaBadgeComponent } from './components/sla-badge/sla-badge.component';

const routes: Routes = [{ path: '', component: DashboardComponent }];

@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    IncidentTableComponent,
    IncidentRowComponent,
    SlaBadgeComponent,
  ],
  imports: [BrowserModule, CommonModule, FormsModule, RouterModule.forRoot(routes)],
  bootstrap: [AppComponent],
})
export class AppModule {}
