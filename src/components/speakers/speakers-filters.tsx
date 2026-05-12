"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { SpeakerStatus } from "@/lib/types";

export type SpeakerFiltersValue = {
  query: string;
  year: string;
  status: string;
};

export function SpeakersFilters({
  value,
  onChange,
  years,
}: {
  value: SpeakerFiltersValue;
  onChange: (next: SpeakerFiltersValue) => void;
  years: number[];
}) {
  const statuses: (SpeakerStatus | "All")[] = ["All", "Invited", "Confirmed", "Completed"];

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search by name, talk, or profession…"
          value={value.query}
          onChange={(e) => onChange({ ...value, query: e.target.value })}
          className="pl-9"
        />
      </div>
      <div className="flex gap-2">
        <Select
          value={value.year}
          onValueChange={(v) => onChange({ ...value, year: v ?? "All" })}
        >
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Year" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All years</SelectItem>
            {years.map((y) => (
              <SelectItem key={y} value={String(y)}>
                TEDxYola {y}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={value.status}
          onValueChange={(v) => onChange({ ...value, status: v ?? "All" })}
        >
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            {statuses.map((s) => (
              <SelectItem key={s} value={s}>
                {s === "All" ? "All statuses" : s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
