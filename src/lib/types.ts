import type { Priority, Status } from "@prisma/client";

export type { Priority, Status };

export interface Ticket {
  id: string;
  title: string;
  description: string | null;
  status: Status;
  priority: Priority;
  assignee: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface TicketFilters {
  status?: Status[];
  priority?: Priority[];
  assignee?: string;
  search?: string;
}

export const STATUS_LABELS: Record<Status, string> = {
  TODO: "To Do",
  IN_PROGRESS: "In Progress",
  DONE: "Done",
};

export const PRIORITY_LABELS: Record<Priority, string> = {
  LOW: "Низький",
  MEDIUM: "Середній",
  HIGH: "Високий",
  CRITICAL: "Критичний",
};

export const STATUSES: Status[] = ["TODO", "IN_PROGRESS", "DONE"];
export const PRIORITIES: Priority[] = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];
