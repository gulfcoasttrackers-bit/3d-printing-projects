# P-004 Roadmap

Last updated: 2026-08-24

## Current Position

- Portfolio item: `P-004` 3-D Printing Projects
- Status: `in-progress`
- Current phase: pilot-validation closeout and release-readiness evidence refresh
- Next checkpoint: publish updated release-readiness evidence and rebaseline the next execution lane
- Target release-readiness window: `2026-08-18` to `2026-08-24`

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

1. Publish a concise release-readiness checkpoint note tied to the pilot validation lane.
2. Confirm the next execution slice for project-detail metadata hardening.
3. Reconfirm dashboard status vocabulary so all workflow states stay aligned across views.

## Risks To Watch

- Preview-surface scope can expand quickly if STL rendering expectations are not constrained.
- Asset tracking can sprawl unless the minimum metadata set is fixed before detail-page expansion.
- Pilot readiness depends on keeping intake, dashboard, and project-detail workflow aligned to the same status model.