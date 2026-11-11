# P-004 Roadmap

Last updated: 2026-11-11

## Current Position

- Portfolio item: `P-004` 3-D Printing Projects
- Status: `in progress` (resumed 2026-11-01)
- Current phase: post-acceptance release-readiness
- Next checkpoint: complete workflow/audit and detail/asset MVP decisions, then record a separate production release-readiness go/no-go.
- Baseline decision: pilot acceptance for the intake-to-dashboard-to-detail slice was accepted on `2026-10-19` after Quinn witnessed all 8 checks, including a successful LAN-origin submission after the relative-redirect fix. See `docs/pilot-acceptance-record.md`.
- Pilot URL: `http://192.168.86.86:3001` (unauthenticated trusted-LAN development pilot; not a production release).
- Target release-readiness date: set only after remaining scope decisions and release checks are recorded.
- Source reconciliation (2026-11-01): owner confirmed this AppDev workspace as canonical. The freshness scanner now reads workspace-relative P-004 signals here; its generated scan reports P-004 healthy. Both Git copies are at `ec15c99` with independent uncommitted changes. The canonical Prisma DB has 4 projects; the separate, untouched AppDevLocal copy has 3. Project-root `dev.db` files are byte-identical and contain no projects. No DB was merged, migrated, or deleted.
- Scope decision (2026-11-01): add an optional target date to intake; keep PM, designer, and technician assignments at their existing defaults. Implemented and verified end to end; see `docs/pilot-acceptance-record.md`.
- Current local changes (2026-11-11): intake draft persistence and LAN-origin support are implemented; lint and production build pass, but draft restoration has not been browser-verified. Pilot acceptance remains limited to the recorded checks; production go/no-go is still open.

## Pilot Bring-Up (2026-10-01)

- LAN pilot URL: `http://192.168.86.86:3001` (Next.js development server with local SQLite).
- Production build and lint pass; dashboard responds with HTTP 200.
- Pilot acceptance for the intake-to-dashboard-to-detail slice passed on `2026-10-19`. This server has no authentication and is for trusted-LAN testing only; it is not a production publish.

## Governance Refresh (2026-08-24)

- Published a same-day roadmap freshness update to clear aging watch-state risk on the monitored P-004 signal path.
- Confirmed no scope expansion in this pass; this update is a governance freshness and sequencing checkpoint.
- Preserved the MVP lane ordering (intake -> dashboard -> project-detail -> viewer/review -> pilot readiness).

## Completed Through 2026-07-27

- Next.js App Router workspace scaffold is in place.
- Prisma + SQLite persistence is configured and seeded.
- Main dashboard reads project rows and status counts from the database.
- Intake flow writes requests into the backend database.
- Per-project routing baseline is in place for detail-page expansion.
- Product requirement and architecture documents are published in `docs/prd.md` and `docs/architecture.md`.

## Current Delivery Sequence

| Window | Focus | Exit signal |
|---|---|---|
| 2026-07-28 to 2026-08-03 | Intake flow and dashboard delivery | Intake UX and dashboard workflow are stable enough for internal walkthroughs. |
| 2026-08-04 to 2026-08-10 | Asset tracking and production workflow support | Project detail pages can track files, notes, and production handoff state. |
| 2026-08-11 to 2026-08-17 | Viewer, revision history, and review/docs workflow | Review surface supports revision visibility and preview-ready assets. |
| 2026-08-18 to 2026-08-24 | Pilot validation and release readiness | MVP workflow passes pilot review and release-readiness check. |

## Immediate Actions

1. Completed `2026-10-19`: Quinn witnessed all 8 intake-to-dashboard-to-detail acceptance checks, including invalid-input handling and guarded cleanup. The LAN redirect was fixed and verified; see the acceptance record. The `2026-10-06` check remains unaccepted.
2. Completed `2026-11-01`: added optional target-date intake, strict calendar-date validation, and timezone-stable display while preserving PM/designer/technician defaults. Integration evidence is recorded in the acceptance record.
3. Ratify canonical workflow transitions, role ownership, and status-history/audit requirements across the dashboard and detail page.
4. Lock the minimum project-detail and asset metadata, validation rules, viewer/review boundaries, supported preview format, signoff, and explicit deferrals.
5. After scope decisions, review evidence and risks and record the separate production release-readiness go/no-go. Set a target release date only when that gate is evidenced.

## P-004 Roadmap Decision Record - 2026-10-08

- Accepted the six canonical workflow labels already in the product requirements: `Intake`, `Scoping`, `In Progress`, `Review/Docs`, `Production`, and `Complete`; transition rules and audit evidence remain to be ratified in the October 13 session.
- No pilot acceptance baseline is accepted yet. The October 6 validation is not a substitute for the squad-witnessed run.
- Roadmap work is split into separate evidence-producing sessions: pilot acceptance, workflow/audit model, detail metadata/assets, viewer/review scope, and release readiness.

## P-004 Pilot Acceptance Decision - 2026-10-19

- Accepted the intake-to-dashboard-to-detail pilot baseline after Quinn witnessed all 8 checks and verified that temporary-record cleanup left the four pre-existing projects unchanged.
- Fixed the LAN submission redirect to use a same-origin relative path; the browser followed the `303` to the correct detail route without CORS or false failure.
- This acceptance is limited to the pilot workflow and does not approve production release. Optional target-date intake was added on 2026-11-01; field-specific API validation messages for other required fields remain a follow-up.

## Continuation Pin - 2026-10-19

- Pause project work until the usage budget resets on `2026-11-01`.
- The pilot acceptance baseline is accepted. Resume with source-path alignment, the open owner/due-date scope decision, field-specific API validation follow-up, and separate production release-readiness review.
- The pilot development server on port 3001 was stopped for the pause; restart it from `3d-printing-projects` when testing resumes.

## Resumption - 2026-11-01

- Work resumed after the usage-budget pause. The AppDev workspace is canonical and the freshness scanner path is aligned; its only scanner source and generated artifact are now explicitly included by the root `.gitignore` exceptions. Independent AppDevLocal work and its database remain untouched.
- Added optional target-date intake with strict calendar-date validation and UTC-stable display; verified persistence, dashboard/detail display, validation, defaults, and cleanup.
- Continue with workflow/audit and detail/asset MVP scope, remaining API validation follow-up, and separate production release-readiness review.

## Risks To Watch

- Preview-surface scope can expand quickly if STL rendering expectations are not constrained.
- Asset tracking can sprawl unless the minimum metadata set is fixed before detail-page expansion.
- Pilot readiness depends on keeping intake, dashboard, and project-detail workflow aligned to the same status model.