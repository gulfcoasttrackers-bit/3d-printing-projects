# 3-D Printing Projects

3-D Printing Projects is the new sub-portfolio workspace for intake, planning, tracking, documentation, STL delivery, and visual review of custom printed parts.

## Current Baseline

- Next.js App Router workspace scaffolded for frontend plus backend route expansion.
- Program landing page in place with roadmap, workflow, and work breakdown structure.
- Shared project register updated with `P-004` kickoff and propagation requirement.
- MVP scope defined for intake form, project dashboard, per-project page, asset tracking, and preview surface.
- Prisma + SQLite persistence is live with seeded sample projects.
- Intake form now writes to the backend DB and redirects to per-project detail pages.
- Dashboard status counts and project rows load from DB records at page load.
- Refresh completed on `2026-08-24` to restore current project freshness and keep the active roadmap lane out of stale/watch escalation drift.
- Governance status on `2026-09-10`: README and roadmap freshness checkpoint completed; the stale P-004 signal and escalation are cleared.
- `2026-10-01` pilot runtime: available on the LAN at `http://192.168.86.86:3001`; production build and lint pass, and the dashboard returns HTTP 200. This is an unauthenticated development server for internal pilot validation, not a production release.
- Pilot acceptance: accepted on `2026-10-19` after Quinn witnessed all 8 checks, including the LAN-origin form submission after the relative-redirect fix. The temporary record was removed and the original database contents were verified unchanged; see [the pilot acceptance record](docs/pilot-acceptance-record.md). Production release readiness remains a separate open decision.
- Work resumed on `2026-11-01` after the usage-budget pause. The owner confirmed this AppDev workspace as canonical; the freshness scanner monitors it with workspace-relative paths. The separate AppDevLocal copy remains untouched (3 project rows versus 4 here); no database merge or deletion was performed.
- Optional target-date intake was added and verified on `2026-11-01`: valid dates persist and display consistently on the dashboard and detail page, invalid calendar dates receive a field-specific 400 response, and PM/designer/technician defaults are unchanged.
- Intake draft persistence and LAN-origin support are present in the current change set; lint and production build pass on `2026-11-11`. Draft restoration has not yet been browser-verified.
- Remaining scope: workflow transition/audit rules, detail and asset metadata, viewer/review boundaries, and a separate production release-readiness go/no-go. Field-specific API errors for other required fields remain a follow-up.

## Product Goal

Build a web app that accepts new 3D print requests through a structured form, stores each project in a backend database, shows current project status on the main dashboard at page load, and provides a dedicated sub-page for each project with files, notes, and preview assets.

## Planned Deliverables

- Structured intake form with conditional fields for shape, dimensions, material, color, density, and application.
- Main dashboard showing all projects, owners, priorities, and current workflow state.
- Per-project detail page with requirements, notes, revisions, CAD assets, STL output, and QC log.
- Browser-based preview area for rotate and zoom review of the finished part.
- Final output package containing native source references, STL assets, and delivery documentation.

## Workflow

`Intake -> Scoping -> In Progress -> Review/Docs -> Production -> Complete`

## Team Structure

- Project Manager / Intake Coordinator: request intake, triage, prioritization, and status control.
- CAD Designer / Documentation Specialist: CAD modeling, design rationale, and technical documentation.
- Production Technician: STL generation, validation, slicing readiness, and production signoff.

## Roadmap

- `2026-07-13` to `2026-07-20`: PRD, field model, workflow, schema draft, storage decisions.
- `2026-07-21` to `2026-07-27`: app foundation, database layer, seeded data, route plan.
- `2026-07-28` to `2026-08-03`: intake flow and dashboard delivery.
- `2026-08-04` to `2026-08-10`: asset tracking and production workflow support.
- `2026-08-11` to `2026-08-17`: viewer, revision history, and review/docs workflow.
- `2026-08-18` to `2026-08-24`: pilot validation and release readiness.

## Documentation

- `docs/prd.md`: product requirements and acceptance framing.
- `docs/architecture.md`: technical approach, schema baseline, and implementation slices.

## Scripts

- `npm run dev` starts local development.
- `npm run lint` runs ESLint.
- `npm run build` runs the production build.
- `npm run db:seed` loads sample projects into the local database.

## Database Setup

1. `npx prisma migrate dev --name init` to apply schema changes.
2. `npm run db:seed` to load baseline sample data.
3. `npx prisma studio` to inspect or edit records interactively.
