# Opsboard

Incident operations console built with **Angular** and **TypeScript**. Triage production incidents in a sortable table with SLA badges, severity indicators, status updates, and engineer assignment — structured with Angular CLI conventions (`angular.json`, feature modules, services, and components).

![Stack](https://img.shields.io/badge/Angular-17-dd0031?style=flat-square&logo=angular)
![Stack](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)

## Features

- **Incident table** — ID, service, summary, severity, SLA, status, assignee
- **SLA badges** — OK, at-risk, and breached states from elapsed vs. target minutes
- **Assignment workflow** — assign on-call engineers and auto-promote status
- **Reactive data** — `BehaviorSubject` service layer (NgRx-ready architecture)
- **Dashboard stats** — P1 count, SLA risk, on-call summary cards

## Quick start

```bash
cp .env.example .env
npm install
npm start
```

Open [http://localhost:4200](http://localhost:4200).

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | `ng serve` dev server |
| `npm run build` | Production build to `dist/` |
| `npm test` | Unit tests |

## Project structure

```
src/app/
├── components/     # SLA badge, incident row & table
├── models/         # Incident & engineer types
├── pages/          # Dashboard shell
├── services/       # IncidentService (mock API)
├── app.module.ts
└── app.component.ts
```

## Environment

| Variable | Description |
|----------|-------------|
| `API_URL` | Future REST API base |
| `SLA_WARNING_MINUTES` | Warning threshold |

## Author

**Albert Jin** — [@albertjin222](https://github.com/albertjin222)

## License

MIT — see [LICENSE](./LICENSE).
