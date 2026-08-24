# Technical Architecture Baseline

## Recommended Stack

- Frontend: Next.js App Router with TypeScript
- Backend: Next.js route handlers and server actions for MVP
- Database: relational database via Prisma in the next implementation slice
- Asset storage: file references tracked in DB; physical storage target to be finalized during implementation

## Why This Shape

- One codebase supports intake UI, dashboard views, project detail pages, and backend persistence.
- App Router gives clean room for server-rendered dashboard status on page load.
- A relational schema fits projects, assets, status history, and revision tracking.

## Route Plan

- `/` main dashboard and program overview
- `/projects/new` intake form
- `/projects/[projectId]` project detail page
- `/api/projects` create/list projects
- `/api/projects/[projectId]` fetch/update one project

## Initial Domain Model

### Project

- id
- title
- requesterName
- applicationName
- status
- priority
- assignedPm
- assignedDesigner
- assignedTechnician
- targetDate
- createdAt
- updatedAt

### ProjectRequirements

- projectId
- shapeType
- lengthMm
- widthMm
- depthMm
- thicknessMm
- materialType
- materialDensity
- color
- toleranceNotes
- functionalNotes

### ProjectAsset

- id
- projectId
- assetType
- label
- filePath
- fileFormat
- revisionLabel
- uploadedAt

### StatusHistory

- id
- projectId
- fromStatus
- toStatus
- changedBy
- changedAt
- note

### ProductionCheck

- id
- projectId
- meshValidated
- dimensionsVerified
- slicerProfile
- qcNotes
- completedAt

## MVP Implementation Slices

1. Establish Prisma, database config, and seed data.
2. Implement project list and project detail types.
3. Build `/projects/new` intake form with conditional fields.
4. Build dashboard list with page-load status rendering.
5. Build `/projects/[projectId]` detail page.
6. Add asset and QC tracking.
7. Add preview surface integration.

## Dashboard Propagation Requirement

The new sub-portfolio must be added to existing portfolio dashboards and project apps after those workspaces are opened in a future session. This repository records that requirement but cannot edit external repos that are not currently loaded.