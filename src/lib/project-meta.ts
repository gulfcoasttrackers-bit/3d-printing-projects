import { ProjectPriority, ProjectStatus } from "@prisma/client";

export const statusLabels: Record<ProjectStatus, string> = {
  INTAKE: "Intake",
  SCOPING: "Scoping",
  IN_PROGRESS: "In Progress",
  REVIEW_DOCS: "Review/Docs",
  PRODUCTION: "Production",
  COMPLETE: "Complete",
};

export const priorityLabels: Record<ProjectPriority, string> = {
  LOW: "Low",
  MEDIUM: "Medium",
  HIGH: "High",
};

export function statusClass(status: ProjectStatus): string {
  switch (status) {
    case "INTAKE":
      return "bg-[#fef7e8] text-[#8a5118]";
    case "SCOPING":
      return "bg-[#fff3e3] text-[#7d3515]";
    case "IN_PROGRESS":
      return "bg-[#ffe8d4] text-[#6f2f15]";
    case "REVIEW_DOCS":
      return "bg-[#ffe7f0] text-[#82234b]";
    case "PRODUCTION":
      return "bg-[#e8f2ff] text-[#1d4e81]";
    case "COMPLETE":
      return "bg-[#e5f7ea] text-[#1f6a31]";
    default:
      return "bg-[#f4ecdf] text-[#4d463c]";
  }
}