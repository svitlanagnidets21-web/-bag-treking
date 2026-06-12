"use client";

import { useMemo, useState } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import type { Status } from "@prisma/client";
import type { Ticket, TicketFilters } from "@/lib/types";
import { STATUSES } from "@/lib/types";
import { KanbanColumn } from "./KanbanColumn";
import { TicketCard } from "./TicketCard";

interface KanbanBoardProps {
  tickets: Ticket[];
  filters: TicketFilters;
  onStatusChange: (ticketId: string, status: Status) => Promise<void>;
  onTicketClick: (ticket: Ticket) => void;
}

function resolveStatus(
  overId: string | number,
  tickets: Ticket[]
): Status | null {
  if (STATUSES.includes(overId as Status)) {
    return overId as Status;
  }

  const overTicket = tickets.find((t) => t.id === overId);
  return overTicket?.status ?? null;
}

export function KanbanBoard({
  tickets,
  filters,
  onStatusChange,
  onTicketClick,
}: KanbanBoardProps) {
  const [activeTicket, setActiveTicket] = useState<Ticket | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    })
  );

  const columns = useMemo(() => {
    const grouped: Record<Status, Ticket[]> = {
      TODO: [],
      IN_PROGRESS: [],
      DONE: [],
    };

    for (const ticket of tickets) {
      grouped[ticket.status].push(ticket);
    }

    return grouped;
  }, [tickets]);

  const visibleStatuses =
    filters.status?.length && filters.status.length > 0
      ? STATUSES.filter((s) => filters.status!.includes(s))
      : STATUSES;

  const handleDragStart = (event: DragStartEvent) => {
    const ticket = tickets.find((t) => t.id === event.active.id);
    if (ticket) setActiveTicket(ticket);
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    setActiveTicket(null);
    const { active, over } = event;
    if (!over) return;

    const ticketId = active.id as string;
    const ticket = tickets.find((t) => t.id === ticketId);
    if (!ticket) return;

    const newStatus = resolveStatus(over.id, tickets);
    if (!newStatus || newStatus === ticket.status) return;

    await onStatusChange(ticketId, newStatus);
  };

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-4 overflow-x-auto pb-4">
        {visibleStatuses.map((status) => (
          <KanbanColumn
            key={status}
            status={status}
            tickets={columns[status]}
            onTicketClick={onTicketClick}
          />
        ))}
      </div>

      <DragOverlay>
        {activeTicket ? (
          <div className="rotate-2 opacity-90">
            <TicketCard ticket={activeTicket} onClick={() => {}} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
