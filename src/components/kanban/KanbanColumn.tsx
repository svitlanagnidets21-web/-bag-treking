"use client";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import type { Status } from "@prisma/client";
import type { Ticket } from "@/lib/types";
import { STATUS_LABELS } from "@/lib/types";
import { TicketCard } from "./TicketCard";
import { cn } from "@/lib/utils";

const columnColors: Record<Status, string> = {
  TODO: "border-t-gray-400",
  IN_PROGRESS: "border-t-blue-500",
  DONE: "border-t-green-500",
};

interface KanbanColumnProps {
  status: Status;
  tickets: Ticket[];
  onTicketClick: (ticket: Ticket) => void;
}

export function KanbanColumn({
  status,
  tickets,
  onTicketClick,
}: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: status,
    data: { status },
  });

  return (
    <div
      className={cn(
        "flex min-w-[280px] flex-1 flex-col rounded-lg border border-[var(--color-border)] border-t-4 bg-[var(--color-muted)]",
        columnColors[status],
        isOver && "ring-2 ring-[var(--color-primary)] ring-offset-2"
      )}
    >
      <div className="flex items-center justify-between px-4 py-3">
        <h2 className="text-sm font-semibold text-[var(--color-foreground)]">
          {STATUS_LABELS[status]}
        </h2>
        <span className="rounded-full bg-[var(--color-secondary)] px-2 py-0.5 text-xs font-medium text-[var(--color-muted-foreground)]">
          {tickets.length}
        </span>
      </div>

      <div
        ref={setNodeRef}
        className="flex flex-1 flex-col gap-2 overflow-y-auto px-3 pb-3"
        style={{ minHeight: "200px" }}
      >
        <SortableContext
          items={tickets.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          {tickets.map((ticket) => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              onClick={onTicketClick}
            />
          ))}
        </SortableContext>

        {tickets.length === 0 && (
          <div className="flex flex-1 items-center justify-center rounded-md border-2 border-dashed border-[var(--color-border)] p-6 text-center text-sm text-[var(--color-muted-foreground)]">
            Перетягніть тікет сюди
          </div>
        )}
      </div>
    </div>
  );
}
