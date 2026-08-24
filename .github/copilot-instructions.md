# Project Guidelines

## Product Goal

Build a web application that manages custom 3D printing projects from intake through delivery, including structured requirements capture, workflow status tracking, CAD/STL asset references, and browser-based preview support.

## Architecture

- Prefer a single Next.js codebase with App Router for both UI and MVP backend behavior.
- Use a relational data model for projects, requirements, assets, status history, and production checks.
- Treat uploaded file references, preview assets, and exported documentation as product surfaces that require predictable structure.
- Keep early changes narrow and aligned with `src/app` patterns.

## Workflow

- Primary statuses: `Intake`, `Scoping`, `In Progress`, `Review/Docs`, `Production`, `Complete`.
- Project status must be visible on the main dashboard at page load.
- Each project should have a dedicated detail page with notes, assets, revisions, and production checks.

## Quality Workflow

- Run `npm run lint` and `npm run build` after substantive code changes.
- Prefer focused edits over broad refactors unless the task explicitly calls for restructuring.
- Preserve the documented roadmap, WBS, and role boundaries unless a requirement change justifies updates.

## Conventions

- Use package-safe names for folders and npm metadata while keeping the product display name as `3-D Printing Projects`.
- Design for desktop and mobile, with clean status visibility and legible dimensional data entry.
- Keep human signoff explicit for CAD accuracy, STL validity, and production readiness.