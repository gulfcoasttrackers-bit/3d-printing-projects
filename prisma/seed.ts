import {
  AssetType,
  PrismaClient,
  ProjectPriority,
  ProjectStatus,
  ShapeType,
} from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.productionCheck.deleteMany();
  await prisma.statusHistory.deleteMany();
  await prisma.projectAsset.deleteMany();
  await prisma.projectRequirement.deleteMany();
  await prisma.project.deleteMany();

  await prisma.project.create({
    data: {
      slug: "pump-basket-adapter",
      title: "Pump Basket Adapter",
      requesterName: "Pool Operations",
      applicationName: "Skimmer basket retrofit",
      summary:
        "Adapter ring to fit a newer replacement basket into the existing pump housing.",
      status: ProjectStatus.IN_PROGRESS,
      priority: ProjectPriority.HIGH,
      assignedPm: "PM (@piper)",
      assignedDesigner: "CAD Designer",
      assignedTechnician: "Production Technician",
      targetDate: new Date("2026-07-24T00:00:00.000Z"),
      revisionCount: 2,
      requirements: {
        create: {
          shapeType: ShapeType.ADAPTER,
          lengthMm: 184,
          widthMm: 184,
          depthMm: 26,
          thicknessMm: 4,
          materialType: "PETG",
          materialDensity: "High-impact utility grade",
          color: "Black",
          toleranceNotes: "Maintain snug lip fit within ±0.4 mm.",
          functionalNotes:
            "Outdoor chlorinated environment; prioritize UV and chemical resistance.",
          supportNotes: "Minimize support scarring on inner lip.",
        },
      },
      assets: {
        create: [
          {
            assetType: AssetType.CAD_SOURCE,
            label: "Fusion master",
            filePath: "cad/pump-basket-adapter/v2/master.f3d",
            fileFormat: "F3D",
            revisionLabel: "v2",
          },
          {
            assetType: AssetType.PREVIEW,
            label: "Review render",
            filePath: "preview/pump-basket-adapter/v2/iso.png",
            fileFormat: "PNG",
            revisionLabel: "v2",
          },
        ],
      },
      statusHistory: {
        create: [
          {
            toStatus: ProjectStatus.INTAKE,
            changedBy: "PM (@piper)",
            note: "Request captured from maintenance team.",
          },
          {
            fromStatus: ProjectStatus.INTAKE,
            toStatus: ProjectStatus.SCOPING,
            changedBy: "PM (@piper)",
            note: "Critical fit dimensions confirmed.",
          },
          {
            fromStatus: ProjectStatus.SCOPING,
            toStatus: ProjectStatus.IN_PROGRESS,
            changedBy: "CAD Designer",
            note: "Second geometry iteration underway.",
          },
        ],
      },
      productionChecks: {
        create: {
          meshValidated: false,
          dimensionsVerified: false,
          slicerProfile: "Bambu P1P PETG Utility",
          qcNotes: "Awaiting final STL export from v2 geometry.",
        },
      },
    },
  });

  await prisma.project.create({
    data: {
      slug: "wall-cable-clip",
      title: "Wall Cable Clip",
      requesterName: "Home Automation",
      applicationName: "Sensor cable routing",
      summary:
        "Low-profile clip for routing paired low-voltage sensor leads along painted walls.",
      status: ProjectStatus.REVIEW_DOCS,
      priority: ProjectPriority.MEDIUM,
      assignedPm: "PM (@piper)",
      assignedDesigner: "CAD Designer",
      assignedTechnician: "Production Technician",
      targetDate: new Date("2026-07-19T00:00:00.000Z"),
      revisionCount: 1,
      requirements: {
        create: {
          shapeType: ShapeType.BRACKET,
          lengthMm: 32,
          widthMm: 18,
          depthMm: 12,
          thicknessMm: 2.4,
          materialType: "PLA+",
          materialDensity: "Standard indoor",
          color: "Warm white",
          toleranceNotes: "Cable retention without crushing insulation.",
          functionalNotes: "Blend into trim line and mount with adhesive pad.",
          supportNotes: "No supports expected.",
        },
      },
      assets: {
        create: [
          {
            assetType: AssetType.CAD_SOURCE,
            label: "FreeCAD model",
            filePath: "cad/wall-cable-clip/v1/model.fcstd",
            fileFormat: "FCStd",
            revisionLabel: "v1",
          },
          {
            assetType: AssetType.STL,
            label: "Prototype STL",
            filePath: "stl/wall-cable-clip/v1/clip.stl",
            fileFormat: "STL",
            revisionLabel: "v1",
          },
        ],
      },
      statusHistory: {
        create: [
          {
            toStatus: ProjectStatus.INTAKE,
            changedBy: "PM (@piper)",
            note: "Cable organization request recorded.",
          },
          {
            fromStatus: ProjectStatus.INTAKE,
            toStatus: ProjectStatus.SCOPING,
            changedBy: "PM (@piper)",
            note: "Adhesive mounting constraints added.",
          },
          {
            fromStatus: ProjectStatus.SCOPING,
            toStatus: ProjectStatus.IN_PROGRESS,
            changedBy: "CAD Designer",
            note: "Initial clip geometry completed.",
          },
          {
            fromStatus: ProjectStatus.IN_PROGRESS,
            toStatus: ProjectStatus.REVIEW_DOCS,
            changedBy: "CAD Designer",
            note: "Prototype ready for dimensional review.",
          },
        ],
      },
      productionChecks: {
        create: {
          meshValidated: true,
          dimensionsVerified: false,
          slicerProfile: "Prusa Mini PLA Quick Draft",
          qcNotes: "Need adhesive clearance confirmation before release.",
        },
      },
    },
  });

  await prisma.project.create({
    data: {
      slug: "pump-handle-spacer",
      title: "Pump Handle Spacer",
      requesterName: "Maintenance",
      applicationName: "Equipment lid handle clearance",
      summary:
        "Spacer block to improve finger clearance beneath a replacement pump lid handle.",
      status: ProjectStatus.PRODUCTION,
      priority: ProjectPriority.HIGH,
      assignedPm: "PM (@piper)",
      assignedDesigner: "CAD Designer",
      assignedTechnician: "Production Technician",
      targetDate: new Date("2026-07-16T00:00:00.000Z"),
      revisionCount: 3,
      requirements: {
        create: {
          shapeType: ShapeType.SPACER,
          lengthMm: 68,
          widthMm: 24,
          depthMm: 14,
          thicknessMm: 8,
          materialType: "ASA",
          materialDensity: "Exterior durable",
          color: "Graphite",
          toleranceNotes: "Preserve bolt alignment and sealing pressure.",
          functionalNotes: "Outdoor heat exposure and frequent handling.",
          supportNotes: "Chamfer lower edges for easy cleanup.",
        },
      },
      assets: {
        create: [
          {
            assetType: AssetType.CAD_SOURCE,
            label: "Blender blockout",
            filePath: "cad/pump-handle-spacer/v3/blockout.blend",
            fileFormat: "BLEND",
            revisionLabel: "v3",
          },
          {
            assetType: AssetType.STL,
            label: "Production STL",
            filePath: "stl/pump-handle-spacer/v3/spacer.stl",
            fileFormat: "STL",
            revisionLabel: "v3",
          },
          {
            assetType: AssetType.DOCUMENTATION,
            label: "Spec sheet",
            filePath: "docs/pump-handle-spacer/v3/spec-sheet.pdf",
            fileFormat: "PDF",
            revisionLabel: "v3",
          },
        ],
      },
      statusHistory: {
        create: [
          {
            toStatus: ProjectStatus.INTAKE,
            changedBy: "PM (@piper)",
            note: "Clearance issue documented.",
          },
          {
            fromStatus: ProjectStatus.INTAKE,
            toStatus: ProjectStatus.SCOPING,
            changedBy: "PM (@piper)",
            note: "Measurements captured on site.",
          },
          {
            fromStatus: ProjectStatus.SCOPING,
            toStatus: ProjectStatus.IN_PROGRESS,
            changedBy: "CAD Designer",
            note: "Third revision resolves bolt offset.",
          },
          {
            fromStatus: ProjectStatus.IN_PROGRESS,
            toStatus: ProjectStatus.REVIEW_DOCS,
            changedBy: "CAD Designer",
            note: "Documentation updated with fastening notes.",
          },
          {
            fromStatus: ProjectStatus.REVIEW_DOCS,
            toStatus: ProjectStatus.PRODUCTION,
            changedBy: "Production Technician",
            note: "Queued for print validation.",
          },
        ],
      },
      productionChecks: {
        create: {
          meshValidated: true,
          dimensionsVerified: true,
          slicerProfile: "Bambu X1C ASA Outdoor Durable",
          qcNotes: "Ready for first production run.",
          completedAt: new Date("2026-07-13T14:15:00.000Z"),
        },
      },
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });