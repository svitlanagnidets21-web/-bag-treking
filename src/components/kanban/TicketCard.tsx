"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, User } from "lucide-react";
import type { Priority } from "@prisma/client";
import type { Ticket } from "@/lib/types";
import { PRIORITY_LABELS } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const priorityVariant: Record<
  Priority,
  "low" | "medium" | "high" | "critical"
> = {
  LOW: "low",
  MEDIUM: "medium",
  HIGH: "high",
  CRITICAL: "critical",
};

interface TicketCardProps {
  ticket: Ticket;
  onClick: (ticket: Ticket) => void;
}

export function TicketCard({ ticket, onClick }: TicketCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: ticket.id, data: { ticket } });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "group rounded-md border border-[var(--color-border)] bg-white p-3 shadow-sm transition-shadow hover:shadow-md",
        isDragging && "opacity-50 shadow-lg ring-2 ring-[var(--color-primary)]"
      )}
    >
      <div className="flex items-start gap-2">
        <button
          type="button"
          className="mt-0.5 cursor-grab text-[var(--color-muted-foreground)] opacity-0 transition-opacity group-hover:opacity-100 active:cursor-grabbing"
          {...attributes}
          {...listeners}
        >
          <GripVertical className="h-4 w-4" />
        </button>

        <button
          type="button"
          className="flex-1 text-left"
          onClick={() => onClick(ticket)}
        >
          <p className="mb-2 text-sm font-medium leading-snug text-[var(--color-foreground)]">
            {ticket.title}
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={priorityVariant[ticket.priority]}>
              {PRIORITY_LABELS[ticket.priority]}
            </Badge>

            {ticket.assignee && (
              <span className="flex items-center gap-1 text-xs text-[var(--color-muted-foreground)]">
                <User className="h-3 w-3" />
                {ticket.assignee}
              </span>
            )}
          </div>
        </button>
      </div>
    </div>
  );
}
