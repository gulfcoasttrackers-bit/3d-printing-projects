# P-004 Squad-Witnessed Pilot Acceptance Record

**Status:** Pilot acceptance accepted
**Baseline policy:** The 2026-10-06 validation is not accepted as the pilot baseline.
**Workspace:** AppDev / `3d-printing-projects`
**Pilot URL:** `http://192.168.86.86:3001`
**Scheduled session:** 2026-10-19, 10:30 AM-12:00 PM ET
**Actual run:** 2026-10-19, afternoon ET, after applying the relative-redirect fix
**Execution surface:** AppDev workspace; browser interactions executed in headless Chromium with Quinn providing the independent QA witness.

## Participants and Setup

- Facilitator: Piper (AI project coordinator)
- Squad observer: Quinn (QA Engineer)
- AppDev branch/commit: `main` / `ec15c99` plus the uncommitted relative-redirect fix in `src/app/api/projects/route.ts`
- App URL and process verified: `http://192.168.86.86:3001`, Next.js development server PID 9403 listening on `0.0.0.0:3001`; intake, dashboard, and API returned HTTP 200.
- Database path/environment confirmed: SQLite at `prisma/dev.db` via Prisma. The project-root `dev.db` is not the database used by the app.
- Browser and viewport: Headless Chromium; viewport not recorded.
- Test request label/ID: `P004 FORMAL QA WITNESS RETEST 2026-10-19`, slug `p004-formal-qa-witness-retest-2026-10-19`, ID `cmvfn40cs0008ka97mxyk6wt7`.
- Test record cleanup or retention decision: Deleted the temporary project and its requirement, status-history, and production-check rows after evidence capture. No assets were created. All four pre-existing project IDs and per-table content hashes remained unchanged.

## Acceptance Run

Record the actual result, evidence path, and any defect for each check. A check passes only when observed in this run; prior notes or an HTTP 200 alone are not acceptance evidence.

| # | Check | Result (Pass/Fail/Blocked) | Evidence path / observation | Defect or follow-up |
|---|---|---|---|---|
| 1 | Submit a clearly labeled temporary request with representative required fields. | Pass | From the LAN origin, `POST /api/projects` returned `303` with relative `Location: /projects/p004-formal-qa-witness-retest-2026-10-19`; Chromium followed it to the matching detail page without CORS or false-failure UI. | Redirect defect fixed by returning a same-origin relative path. |
| 2 | Verify the request is persisted in the database and can be retrieved after reload. | Pass | Prisma read confirmed the request and submitted values in `prisma/dev.db`; the detail route still showed the title, material, dimensions, and notes after reload. | None. |
| 3 | Verify the new request appears in the dashboard list after page load/reload. | Pass | Dashboard listed the test title and retained it after reload; five total records during the test. | None. |
| 4 | Verify the dashboard shows the correct current status and counts. | Pass | During the test: Intake 2, Scoping 0, In Progress 1, Review/Docs 1, Production 1, Complete 0; total 5. The request showed Intake. | None. |
| 5 | Open the request's project-detail route and verify the correct record is shown. | Pass | `/projects/p004-formal-qa-witness-retest-2026-10-19` rendered the matching record before and after reload. | One transient development-server 500 occurred while compiling the detail route; retry returned 200 and the page rendered. After cleanup the same route returned 404. |
| 6 | Verify submitted dimensions, material/application, notes, owner, and due-date values display correctly where applicable. | Pass (applicable fields) | Detail displayed 31.5 × 22 × 7.5 mm, 3 mm thickness, PETG, QA grade, Gray, functional notes, requester, and application. `assignedPm` defaulted to `PM (@piper)` in the database. At the October acceptance run, there was no target-date input and `targetDate` was null. | Owner assignment editing remains outside the intake; optional target-date entry was added in the 2026-11-01 post-acceptance change below. |
| 7 | Verify a failed/invalid submission preserves useful input and presents actionable validation. | Pass | Blank Material triggered native field validation (“Please fill out this field.”) without a POST. Whitespace-only Material returned HTTP 400 with “Missing required fields.”; values remained in the form, including after reload. Database hashes remained unchanged. | The server-side validation response is generic; consider field-specific messages. |
| 8 | Record test-record cleanup or retention and confirm no unrelated records were changed. | Pass | A guarded transaction deleted the exact test project and its related rows. Counts and per-table content hashes returned to baseline (4 projects / 4 requirements / 7 assets / 13 status-history rows / 4 production checks); API IDs matched the original four; test slug returned 404. | None. |

## Baseline Decision

- Overall outcome: Pass
- Acceptance criteria passed: 8 / 8
- Blocking defects: None. The LAN redirect issue from the first witnessed run was fixed and passed the focused retest.
- Non-blocking follow-ups at acceptance: Target-date scope was decided and implemented on 2026-11-01; field-specific server-side validation messages for other required fields remain open. Investigate the transient development-server detail-route compile error if it recurs.
- Squad observations: Quinn witnessed the retest. The request completed the LAN-origin submit-to-detail flow, persisted across reload, appeared with correct dashboard counts, and was removed without changing pre-existing database records.
- Decision: Pilot acceptance accepted for the intake-to-dashboard-to-detail slice. This decision does not constitute production release readiness.
- Decision owner and timestamp: Piper, acting on the user's request to complete formal acceptance, 2026-10-19.
- Next checkpoint, owner, and target date: Continue separate MVP scope and release-readiness review; dates remain as recorded in the roadmap.

## Post-Acceptance Scope Change - 2026-11-01

- Owner decision: add an optional target date to intake; keep PM, designer, and technician assignments at their existing defaults.
- Implemented target-date persistence through Prisma, strict `YYYY-MM-DD` calendar-date validation, and UTC-stable display on dashboard and detail pages.
- Integration check against the canonical AppDev pilot: valid date `2026-11-15` returned 303, persisted as `2026-11-15T00:00:00.000Z`, and displayed as `Nov 15, 2026` on both pages. Invalid date `2026-02-30` returned HTTP 400 with a target-date-specific message and did not change database rows.
- Verified role defaults remained `PM (@piper)`, `CAD Designer`, and `Production Technician`. Removed the labeled temporary integration record; project IDs and row counts returned exactly to baseline (4 projects / 4 requirements / 7 assets / 13 status-history rows / 4 production checks).
- This follow-up does not amend the witnessed October 19 acceptance run or constitute production release approval.

**Rule:** Do not accept the pilot baseline until all required checks pass with evidence recorded here. If any check fails or is blocked, preserve the result, log a defect/follow-up, and schedule a focused retest.
