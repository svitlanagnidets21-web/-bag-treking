"use client";

import { useEffect, useState } from "react";
import type { Priority, Status } from "@prisma/client";
import {
  PRIORITIES,
  PRIORITY_LABELS,
  STATUSES,
  STATUS_LABELS,
  type TicketFilters,
} from "@/lib/types";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SearchInput } from "./SearchInput";

interface FilterBarProps {
  filters: TicketFilters;
  onFiltersChange: (filters: TicketFilters) => void;
}

function MultiSelect({
  label,
  options,
  selected,
  onChange,
}: {
  label: string;
  options: { value: string; label: string }[];
  selected: string[];
  onChange: (values: string[]) => void;
}) {
  const [openValue, setOpenValue] = useState<string>("");

  const toggle = (value: string) => {
    if (selected.includes(value)) {
      onChange(selected.filter((v) => v !== value));
    } else {
      onChange([...selected, value]);
    }
    setOpenValue("");
  };

  const display =
    selected.length === 0
      ? label
      : selected.length === 1
        ? options.find((o) => o.value === selected[0])?.label ?? label
        : `${label} (${selected.length})`;

  return (
    <Select
      value={openValue || undefined}
      onValueChange={(value) => toggle(value)}
    >
      <SelectTrigger className="w-[160px]">
        <SelectValue placeholder={display}>{display}</SelectValue>
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {selected.includes(option.value) ? "✓ " : ""}
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function FilterBar({ filters, onFiltersChange }: FilterBarProps) {
  const [assignees, setAssignees] = useState<string[]>([]);

  useEffect(() => {
    fetch("/api/assignees")
      .then((res) => res.json())
      .then(setAssignees)
      .catch(() => setAssignees([]));
  }, []);

  const hasActiveFilters =
    (filters.status?.length ?? 0) > 0 ||
    (filters.priority?.length ?? 0) > 0 ||
    Boolean(filters.assignee) ||
    Boolean(filters.search);

  const resetFilters = () => {
    onFiltersChange({});
  };

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-lg border border-[var(--color-border)] bg-white p-4 shadow-sm">
      <SearchInput
        value={filters.search ?? ""}
        onChange={(search) =>
          onFiltersChange({ ...filters, search: search || undefined })
        }
      />

      <MultiSelect
        label="Статус"
        options={STATUSES.map((s) => ({
          value: s,
          label: STATUS_LABELS[s as Status],
        }))}
        selected={filters.status ?? []}
        onChange={(status) =>
          onFiltersChange({
            ...filters,
            status: status.length ? (status as Status[]) : undefined,
          })
        }
      />

      <MultiSelect
        label="Пріоритет"
        options={PRIORITIES.map((p) => ({
          value: p,
          label: PRIORITY_LABELS[p as Priority],
        }))}
        selected={filters.priority ?? []}
        onChange={(priority) =>
          onFiltersChange({
            ...filters,
            priority: priority.length ? (priority as Priority[]) : undefined,
          })
        }
      />

      <Select
        value={filters.assignee ?? "all"}
        onValueChange={(value) =>
          onFiltersChange({
            ...filters,
            assignee: value === "all" ? undefined : value,
          })
        }
      >
        <SelectTrigger className="w-[160px]">
          <SelectValue placeholder="Виконавець" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Усі виконавці</SelectItem>
          {assignees.map((name) => (
            <SelectItem key={name} value={name}>
              {name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {hasActiveFilters && (
        <Button variant="outline" size="sm" onClick={resetFilters}>
          Скинути фільтри
        </Button>
      )}
    </div>
  );
}
