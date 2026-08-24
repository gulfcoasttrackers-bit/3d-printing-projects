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
