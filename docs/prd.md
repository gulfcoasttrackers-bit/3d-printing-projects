# Product Requirements Document

## Project

`P-004` 3-D Printing Projects

## Objective

Create a web application that manages custom 3D printing work from intake through production completion. The system must capture project requirements, store them in a backend database, display current status on the main page at page load, and provide a sub-page for each project with assets, notes, documentation, and final outputs.

## Users

- Project Manager / Intake Coordinator
- CAD Designer / Documentation Specialist
- Production Technician
- Internal stakeholders reviewing scope, progress, and part previews

## Core User Stories

1. As a PM, I want to submit a new request through a form so every project starts with complete baseline requirements.
2. As a PM, I want to see all active projects and statuses on the dashboard so I can triage work quickly.
3. As a designer, I want a project page with geometry, material, and application details so I can model accurately.
4. As a designer, I want to log design decisions and file references so documentation stays current.
5. As a production technician, I want to record STL validation and print-readiness checks so delivery quality is controlled.
6. As a stakeholder, I want a visual preview section on the project page so I can rotate and zoom the part before production completes.

## Functional Requirements

### Intake

- Provide a single-page intake form for new projects.
- Capture required fields: title, requester, application, shape type, length, width, depth or thickness, material, color, density if applicable, and notes.
- Support conditional sub-fields based on geometry type and material selection.
- Validate required measurements before record creation.

### Project Tracking

- Store project records in a backend database.
- Load project status on the main page at page load.
- Support per-project pages with requirements, status, notes, revisions, and file references.
- Track assigned role ownership and due dates.
- Allow an optional target date on intake; keep PM, designer, and technician assignments at their existing defaults.

### Workflow

- Support the canonical statuses: `Intake`, `Scoping`, `In Progress`, `Review/Docs`, `Production`, `Complete`.
- Preserve status history for auditability.
- Allow documentation and production notes to accumulate over time.

### Deliverables

- Track native CAD source references.
- Track STL file outputs.
- Track preview assets for browser-based inspection.
- Track final documentation package status.

### Visual Review

- Reserve a section of the project page for a rotatable and zoomable part preview.
- Allow preview progress to improve as the project advances from concept to finished geometry.

## Non-Functional Requirements

- Architecture should support both frontend UI and backend persistence from one codebase.
- Status and asset information should be clear at page load without manual refresh choreography.
- The data model should be ready for versioned assets and revision history.
- UI should be readable on desktop and mobile.

## Acceptance Criteria For MVP

1. A user can create a project from the intake form and persist it to the database.
2. The dashboard lists all projects with visible current status on page load.
3. Each project has a dedicated detail page.
4. The detail page shows required dimensions, material/application details, notes, and tracked assets.
5. The system can record CAD source references, STL output references, and production validation notes.
6. The project page includes a placeholder or initial implementation path for interactive 3D preview.

## Risks

- CAD and STL files require disciplined file naming and storage conventions.
- Preview support depends on selecting a stable browser-viewable asset format.
- Production signoff remains a human responsibility even if workflow tracking is automated.

## Initial Milestones

- `2026-07-20`: PRD, field schema, and architecture baseline approved.
- `2026-07-27`: app shell and persistence layer complete.
- `2026-08-03`: intake and dashboard complete.
- `2026-08-10`: project detail and asset tracking complete.
- `2026-08-17`: preview and review/docs support complete.
- `2026-08-24`: pilot release ready.