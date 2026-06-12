"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Priority, Status } from "@prisma/client";
import type { Ticket, TicketFilters } from "@/lib/types";

function buildQuery(filters: TicketFilters): string {
  const params = new URLSearchParams();

  if (filters.status?.length) {
    params.set("status", filters.status.join(","));
  }
  if (filters.priority?.length) {
    params.set("priority", filters.priority.join(","));
  }
  if (filters.assignee) {
    params.set("assignee", filters.assignee);
  }
  if (filters.search) {
    params.set("search", filters.search);
  }

  const query = params.toString();
  return query ? `?${query}` : "";
}

export function useTickets(initialFilters: TicketFilters = {}) {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const filtersRef = useRef(initialFilters);
  filtersRef.current = initialFilters;

  const fetchTickets = useCallback(async (filters?: TicketFilters) => {
    setLoading(true);
    setError(null);
    try {
      const query = buildQuery(filters ?? filtersRef.current);
      const res = await fetch(`/api/tickets${query}`);
      if (!res.ok) throw new Error("Помилка завантаження");
      const data = await res.json();
      setTickets(data);
    } catch {
      setError("Не вдалося завантажити тікети");
    } finally {
      setLoading(false);
    }
  }, []);

  const statusKey = initialFilters.status?.join(",") ?? "";
  const priorityKey = initialFilters.priority?.join(",") ?? "";
  const assigneeKey = initialFilters.assignee ?? "";
  const searchKey = initialFilters.search ?? "";

  useEffect(() => {
    fetchTickets({
      status: statusKey ? (statusKey.split(",") as TicketFilters["status"]) : undefined,
      priority: priorityKey
        ? (priorityKey.split(",") as TicketFilters["priority"])
        : undefined,
      assignee: assigneeKey || undefined,
      search: searchKey || undefined,
    });
  }, [fetchTickets, statusKey, priorityKey, assigneeKey, searchKey]);

  const createTicket = useCallback(
    async (data: {
      title: string;
      description?: string;
      priority?: Priority;
      assignee?: string;
    }) => {
      const res = await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Не вдалося створити тікет");
      const ticket = await res.json();
      await fetchTickets();
      return ticket;
    },
    [fetchTickets]
  );

  const updateTicket = useCallback(
    async (
      id: string,
      data: Partial<{
        title: string;
        description: string | null;
        status: Status;
        priority: Priority;
        assignee: string | null;
      }>
    ) => {
      const previous = tickets;
      setTickets((current) =>
        current.map((t) => (t.id === id ? { ...t, ...data } : t))
      );

      try {
        const res = await fetch(`/api/tickets/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("Не вдалося оновити тікет");
        const updated = await res.json();
        setTickets((current) =>
          current.map((t) => (t.id === id ? updated : t))
        );
        return updated;
      } catch (err) {
        setTickets(previous);
        throw err;
      }
    },
    [tickets]
  );

  const deleteTicket = useCallback(
    async (id: string) => {
      const res = await fetch(`/api/tickets/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Не вдалося видалити тікет");
      setTickets((current) => current.filter((t) => t.id !== id));
    },
    []
  );

  return {
    tickets,
    loading,
    error,
    fetchTickets,
    createTicket,
    updateTicket,
    deleteTicket,
  };
}
