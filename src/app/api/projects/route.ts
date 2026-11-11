import {
  ProjectPriority,
  ProjectStatus,
  ShapeType,
  type Prisma,
} from "@prisma/client";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function toFloat(value: FormDataEntryValue | null): number | undefined {
  if (typeof value !== "string" || value.trim() === "") {
    return undefined;
  }
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) {
    return undefined;
  }
  return parsed;
}

function toStringValue(value: FormDataEntryValue | null): string | undefined {
  if (typeof value !== "string") {
    return undefined;
  }
  const trimmed = value.trim();
  return trimmed === "" ? undefined : trimmed;
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

export async function GET() {
  const projects = await prisma.project.findMany({
    include: { requirements: true, assets: true },
    orderBy: { updatedAt: "desc" },
  });

  return NextResponse.json(projects);
}

export async function POST(request: Request) {
  const formData = await request.formData();

  const title = toStringValue(formData.get("title"));
  const requesterName = toStringValue(formData.get("requesterName"));
  const applicationName = toStringValue(formData.get("applicationName"));
  const summary = toStringValue(formData.get("summary"));
  const materialType = toStringValue(formData.get("materialType"));
  const targetDateInput = formData.get("targetDate");
  const targetDateValue = toStringValue(targetDateInput);

  if (!title || !requesterName || !applicationName || !summary || !materialType) {
    return NextResponse.json(
      { error: "Missing required fields." },
      { status: 400 },
    );
  }

  let targetDate: Date | undefined;
  if (targetDateValue) {
    const parsedDate = new Date(`${targetDateValue}T00:00:00.000Z`);
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(targetDateValue) ||
      Number.isNaN(parsedDate.getTime()) ||
      parsedDate.toISOString().slice(0, 10) !== targetDateValue
    ) {
      return NextResponse.json(
        { error: "Target date must be a valid date in YYYY-MM-DD format." },
        { status: 400 },
      );
    }
    targetDate = parsedDate;
  } else if (targetDateInput !== null && typeof targetDateInput !== "string") {
    return NextResponse.json(
      { error: "Target date must be a valid date in YYYY-MM-DD format." },
      { status: 400 },
    );
  }

  const priorityInput = toStringValue(formData.get("priority"));
  const shapeInput = toStringValue(formData.get("shapeType"));

  const priority: ProjectPriority =
    priorityInput && priorityInput in ProjectPriority
      ? (priorityInput as ProjectPriority)
      : ProjectPriority.MEDIUM;

  const shapeType: ShapeType =
    shapeInput && shapeInput in ShapeType
      ? (shapeInput as ShapeType)
      : ShapeType.CUSTOM;

  const baseSlug = slugify(title) || "project";
  const existingCount = await prisma.project.count({
    where: { slug: { startsWith: baseSlug } },
  });
  const slug = existingCount === 0 ? baseSlug : `${baseSlug}-${existingCount + 1}`;

  const data: Prisma.ProjectCreateInput = {
    slug,
    title,
    requesterName,
    applicationName,
    summary,
    status: ProjectStatus.INTAKE,
    priority,
    assignedPm: "PM (@piper)",
    assignedDesigner: "CAD Designer",
    assignedTechnician: "Production Technician",
    targetDate,
    requirements: {
      create: {
        shapeType,
        lengthMm: toFloat(formData.get("lengthMm")),
        widthMm: toFloat(formData.get("widthMm")),
        depthMm: toFloat(formData.get("depthMm")),
        thicknessMm: toFloat(formData.get("thicknessMm")),
        materialType,
        materialDensity: toStringValue(formData.get("materialDensity")),
        color: toStringValue(formData.get("color")),
        functionalNotes: toStringValue(formData.get("functionalNotes")),
      },
    },
    statusHistory: {
      create: {
        toStatus: ProjectStatus.INTAKE,
        changedBy: "PM (@piper)",
        note: "Request submitted via intake form.",
      },
    },
    productionChecks: {
      create: {
        meshValidated: false,
        dimensionsVerified: false,
      },
    },
  };

  const project = await prisma.project.create({ data });

  revalidatePath("/");
  revalidatePath(`/projects/${project.slug}`);

  return new NextResponse(null, {
    status: 303,
    headers: { Location: `/projects/${project.slug}` },
  });
}
