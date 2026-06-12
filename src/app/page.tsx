"use client";

import { useCallback, useState } from "react";
import type { Status } from "@prisma/client";
import type { Ticket, TicketFilters } from "@/lib/types";
import { useTickets } from "@/hooks/useTickets";
import { KanbanBoard } from "@/components/kanban/KanbanBoard";
import { FilterBar } from "@/components/filters/FilterBar";
import { CreateTicketModal } from "@/components/tickets/CreateTicketModal";
import { TicketDetailModal } from "@/components/tickets/TicketDetailModal";
import { Loader2 } from "lucide-react";

export default function HomePage() {
  const [filters, setFilters] = useState<TicketFilters>({});
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const {
    tickets,
    loading,
    error,
    createTicket,
    updateTicket,
    deleteTicket,
  } = useTickets(filters);

  const handleStatusChange = useCallback(
    async (ticketId: string, status: Status) => {
      await updateTicket(ticketId, { status });
    },
    [updateTicket]
  );

  const handleTicketClick = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setDetailOpen(true);
  };

  return (
    <div className="min-h-screen">
      <header className="border-b border-[var(--color-border)] bg-white px-6 py-4 shadow-sm">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[var(--color-foreground)]">
              Баг трекінг
            </h1>
            <p className="text-sm text-[var(--color-muted-foreground)]">
              Канбан-дошка для відстеження багів
            </p>
          </div>
          <CreateTicketModal onCreate={createTicket} />
        </div>
      </header>

      <main className="mx-auto max-w-[1400px] space-y-4 p-6">
        <FilterBar filters={filters} onFiltersChange={setFilters} />

        {loading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-[var(--color-primary)]" />
          </div>
        )}

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && (
          <KanbanBoard
            tickets={tickets}
            filters={filters}
            onStatusChange={handleStatusChange}
            onTicketClick={handleTicketClick}
          />
        )}
      </main>

      <TicketDetailModal
        ticket={selectedTicket}
        open={detailOpen}
        onOpenChange={setDetailOpen}
        onUpdate={updateTicket}
        onDelete={deleteTicket}
      />
    </div>
  );
}
