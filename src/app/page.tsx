import Link from "next/link";
import { ProjectStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { formatDateOnly } from "@/lib/date-format";
import { priorityLabels, statusClass, statusLabels } from "@/lib/project-meta";

const statusOrder: ProjectStatus[] = [
  "INTAKE",
  "SCOPING",
  "IN_PROGRESS",
  "REVIEW_DOCS",
  "PRODUCTION",
  "COMPLETE",
];

const milestones = [
  {
    window: "Jul 13 - Jul 20",
    title: "Baseline definition",
    detail: "PRD, intake schema, workflow, and storage baseline approved.",
  },
  {
    window: "Jul 21 - Jul 27",
    title: "Platform foundation",
    detail: "Database model, seed data, and project routing in place.",
  },
  {
    window: "Jul 28 - Aug 03",
    title: "Intake and dashboard",
    detail: "Shipping request intake and live status dashboard updates.",
  },
  {
    window: "Aug 04 - Aug 10",
    title: "Production tracking",
    detail: "CAD/STL asset controls and QC state history.",
  },
  {
    window: "Aug 11 - Aug 17",
    title: "Viewer and review",
    detail: "Rotatable preview section and review/docs refinements.",
  },
  {
    window: "Aug 18 - Aug 24",
    title: "Pilot release",
    detail: "End-to-end validation and operator handoff package.",
  },
];

export default async function Home() {
  const projects = await prisma.project.findMany({
    include: {
      requirements: true,
      assets: true,
      productionChecks: {
        orderBy: { createdAt: "desc" },
        take: 1,
      },
    },
    orderBy: [{ priority: "desc" }, { updatedAt: "desc" }],
  });

  const statusCounts = statusOrder.map((status) => ({
    status,
    count: projects.filter((project) => project.status === status).length,
  }));

  return (
    <main className="mesh-grid flex-1">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 py-8 sm:px-8 lg:px-10">
        <div className="section-card rounded-[2rem] px-6 py-7 lg:px-10 lg:py-9">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow text-xs font-semibold text-[var(--accent-deep)]">
                P-004 • 3-D Printing Projects
              </p>
              <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
                Request-to-production dashboard
              </h1>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-[var(--ink-muted)] sm:text-base">
                Status is loaded from the backend database each time this page
                opens. Use New Request to intake additional work with geometry,
                material, and delivery constraints.
              </p>
            </div>
            <Link
              href="/projects/new"
              className="inline-flex h-11 items-center justify-center rounded-full bg-[var(--accent)] px-6 text-sm font-semibold text-white transition hover:bg-[var(--accent-deep)]"
            >
              New Request
            </Link>
          </div>
        </div>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {statusCounts.map(({ status, count }) => (
            <article
              key={status}
              className="section-card rounded-3xl border border-[var(--line)] bg-[var(--surface-strong)] p-4"
            >
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                {statusLabels[status]}
              </p>
              <p className="mt-2 text-3xl font-semibold">{count}</p>
            </article>
          ))}
        </section>

        <section className="section-card rounded-[2rem] p-6 lg:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-2xl font-semibold">Active Projects</h2>
            <p className="text-sm text-[var(--ink-muted)]">
              {projects.length} total records
            </p>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-y-2 text-left text-sm">
              <thead>
                <tr className="text-xs uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  <th className="px-3 py-2">Project</th>
                  <th className="px-3 py-2">Status</th>
                  <th className="px-3 py-2">Priority</th>
                  <th className="px-3 py-2">Material</th>
                  <th className="px-3 py-2">Target</th>
                  <th className="px-3 py-2">Details</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <tr key={project.id} className="bg-white/70">
                    <td className="rounded-l-2xl px-3 py-3 align-top">
                      <p className="font-semibold text-[var(--foreground)]">
                        {project.title}
                      </p>
                      <p className="mt-1 text-xs text-[var(--ink-muted)]">
                        {project.applicationName}
                      </p>
                    </td>
                    <td className="px-3 py-3 align-top">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusClass(project.status)}`}
                      >
                        {statusLabels[project.status]}
                      </span>
                    </td>
                    <td className="px-3 py-3 align-top text-[var(--ink-muted)]">
                      {priorityLabels[project.priority]}
                    </td>
                    <td className="px-3 py-3 align-top text-[var(--ink-muted)]">
                      {project.requirements?.materialType ?? "-"}
                    </td>
                    <td className="px-3 py-3 align-top text-[var(--ink-muted)]">
                      {project.targetDate
                        ? formatDateOnly(project.targetDate)
                        : "-"}
                    </td>
                    <td className="rounded-r-2xl px-3 py-3 align-top">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="font-medium text-[var(--accent-deep)] underline-offset-2 hover:underline"
                      >
                        Open
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="section-card rounded-[2rem] p-6 lg:p-8">
            <p className="eyebrow text-xs font-semibold text-[var(--accent-deep)]">
              Roadmap
            </p>
            <div className="mt-5 grid gap-3">
              {milestones.map((milestone) => (
                <article
                  key={milestone.window}
                  className="rounded-2xl border border-[var(--line)] bg-[var(--surface-strong)] p-4"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--accent-deep)]">
                    {milestone.window}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold">{milestone.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-[var(--ink-muted)]">
                    {milestone.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="section-card rounded-[2rem] p-6 lg:p-8">
            <p className="eyebrow text-xs font-semibold text-[var(--accent-deep)]">
              WBS Snapshot
            </p>
            <ol className="mt-5 space-y-2 text-sm leading-6 text-[var(--ink-muted)]">
              <li className="rounded-2xl bg-[var(--surface-strong)] px-4 py-3">
                1. Data model, migrations, and seed pipeline
              </li>
              <li className="rounded-2xl bg-[var(--surface-strong)] px-4 py-3">
                2. Intake workflow and validation rules
              </li>
              <li className="rounded-2xl bg-[var(--surface-strong)] px-4 py-3">
                3. Dashboard status rendering at page load
              </li>
              <li className="rounded-2xl bg-[var(--surface-strong)] px-4 py-3">
                4. Project detail and asset timeline
              </li>
              <li className="rounded-2xl bg-[var(--surface-strong)] px-4 py-3">
                5. Viewer integration and production-ready checks
              </li>
            </ol>
          </div>
        </section>
      </section>
    </main>
  );
}
