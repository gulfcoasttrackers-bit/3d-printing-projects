import Link from "next/link";
import { AssetType } from "@prisma/client";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatDateOnly } from "@/lib/date-format";
import { priorityLabels, statusClass, statusLabels } from "@/lib/project-meta";

type Params = {
  params: Promise<{ slug: string }>;
};

function assetTypeLabel(type: AssetType): string {
  switch (type) {
    case "CAD_SOURCE":
      return "CAD Source";
    case "STL":
      return "STL";
    case "PREVIEW":
      return "Preview";
    case "DOCUMENTATION":
      return "Documentation";
    default:
      return type;
  }
}

export default async function ProjectDetailPage({ params }: Params) {
  const { slug } = await params;

  const project = await prisma.project.findUnique({
    where: { slug },
    include: {
      requirements: true,
      assets: {
        orderBy: { uploadedAt: "desc" },
      },
      statusHistory: {
        orderBy: { changedAt: "desc" },
      },
      productionChecks: {
        orderBy: { createdAt: "desc" },
        take: 1,
      },
    },
  });

  if (!project) {
    notFound();
  }

  const latestQc = project.productionChecks[0];

  return (
    <main className="mesh-grid flex-1">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 py-8 sm:px-8 lg:px-10">
        <div className="section-card rounded-[2rem] p-6 lg:p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-xs font-semibold text-[var(--accent-deep)]">
                Project Detail
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                {project.title}
              </h1>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-[var(--ink-muted)]">
                {project.summary}
              </p>
            </div>
            <Link
              href="/"
              className="text-sm font-medium text-[var(--accent-deep)] underline-offset-2 hover:underline"
            >
              Back to dashboard
            </Link>
          </div>

          <div className="mt-5 flex flex-wrap gap-3 text-sm">
            <span
              className={`inline-flex rounded-full px-3 py-1 font-semibold ${statusClass(project.status)}`}
            >
              {statusLabels[project.status]}
            </span>
            <span className="status-pill rounded-full px-3 py-1">
              Priority: {priorityLabels[project.priority]}
            </span>
            <span className="status-pill rounded-full px-3 py-1">
              Requester: {project.requesterName}
            </span>
            <span className="status-pill rounded-full px-3 py-1">
              Application: {project.applicationName}
            </span>
            <span className="status-pill rounded-full px-3 py-1">
              Target date: {project.targetDate ? formatDateOnly(project.targetDate) : "Not set"}
            </span>
          </div>
        </div>

        <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <article className="section-card rounded-[2rem] p-6">
            <h2 className="text-xl font-semibold">Requirements</h2>
            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
              <dt className="text-[var(--ink-muted)]">Shape</dt>
              <dd>{project.requirements?.shapeType ?? "-"}</dd>
              <dt className="text-[var(--ink-muted)]">Length</dt>
              <dd>{project.requirements?.lengthMm ?? "-"} mm</dd>
              <dt className="text-[var(--ink-muted)]">Width</dt>
              <dd>{project.requirements?.widthMm ?? "-"} mm</dd>
              <dt className="text-[var(--ink-muted)]">Depth</dt>
              <dd>{project.requirements?.depthMm ?? "-"} mm</dd>
              <dt className="text-[var(--ink-muted)]">Thickness</dt>
              <dd>{project.requirements?.thicknessMm ?? "-"} mm</dd>
              <dt className="text-[var(--ink-muted)]">Material</dt>
              <dd>{project.requirements?.materialType ?? "-"}</dd>
              <dt className="text-[var(--ink-muted)]">Density/grade</dt>
              <dd>{project.requirements?.materialDensity ?? "-"}</dd>
              <dt className="text-[var(--ink-muted)]">Color</dt>
              <dd>{project.requirements?.color ?? "-"}</dd>
              <dt className="text-[var(--ink-muted)]">Functional notes</dt>
              <dd>{project.requirements?.functionalNotes ?? "-"}</dd>
            </dl>
          </article>

          <article className="section-card rounded-[2rem] p-6">
            <h2 className="text-xl font-semibold">Production Check</h2>
            <div className="mt-4 grid gap-3 text-sm">
              <p>
                Mesh validated: <strong>{latestQc?.meshValidated ? "Yes" : "No"}</strong>
              </p>
              <p>
                Dimensions verified: <strong>{latestQc?.dimensionsVerified ? "Yes" : "No"}</strong>
              </p>
              <p>
                Slicer profile: <strong>{latestQc?.slicerProfile ?? "-"}</strong>
              </p>
              <p>
                QC notes: <strong>{latestQc?.qcNotes ?? "-"}</strong>
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-dashed border-[var(--line)] bg-[var(--surface-strong)] px-4 py-4 text-sm leading-6 text-[var(--ink-muted)]">
              Preview panel milestone: this project page is prepared to host a
              rotatable and zoomable part view as soon as preview assets are
              integrated in the next slice.
            </div>
          </article>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <article className="section-card rounded-[2rem] p-6">
            <h2 className="text-xl font-semibold">Tracked Assets</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full border-separate border-spacing-y-2 text-left text-sm">
                <thead>
                  <tr className="text-xs uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                    <th className="px-3 py-2">Type</th>
                    <th className="px-3 py-2">Label</th>
                    <th className="px-3 py-2">Path</th>
                    <th className="px-3 py-2">Rev</th>
                  </tr>
                </thead>
                <tbody>
                  {project.assets.map((asset) => (
                    <tr key={asset.id} className="bg-white/70">
                      <td className="rounded-l-2xl px-3 py-3">
                        {assetTypeLabel(asset.assetType)}
                      </td>
                      <td className="px-3 py-3">{asset.label}</td>
                      <td className="px-3 py-3 text-[var(--ink-muted)]">{asset.filePath}</td>
                      <td className="rounded-r-2xl px-3 py-3 text-[var(--ink-muted)]">
                        {asset.revisionLabel ?? "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          <article className="section-card rounded-[2rem] p-6">
            <h2 className="text-xl font-semibold">Status Timeline</h2>
            <ol className="mt-4 space-y-3">
              {project.statusHistory.map((entry) => (
                <li
                  key={entry.id}
                  className="rounded-2xl border border-[var(--line)] bg-[var(--surface-strong)] px-4 py-3"
                >
                  <p className="text-xs font-medium uppercase tracking-[0.1em] text-[var(--accent-deep)]">
                    {new Date(entry.changedAt).toLocaleString()}
                  </p>
                  <p className="mt-1 text-sm font-semibold">
                    {entry.fromStatus ? statusLabels[entry.fromStatus] : "Start"} to{" "}
                    {statusLabels[entry.toStatus]}
                  </p>
                  <p className="mt-1 text-sm text-[var(--ink-muted)]">
                    {entry.changedBy}
                    {entry.note ? `: ${entry.note}` : ""}
                  </p>
                </li>
              ))}
            </ol>
          </article>
        </section>
      </section>
    </main>
  );
}
