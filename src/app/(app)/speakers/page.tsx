"use client";

import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { SpeakerCard } from "@/components/speakers/speaker-card";
import {
  SpeakersFilters,
  type SpeakerFiltersValue,
} from "@/components/speakers/speakers-filters";
import { useSpeakers } from "@/lib/queries";
import { toast } from "sonner";

export default function SpeakersPage() {
  const { data, isLoading } = useSpeakers();
  const [filters, setFilters] = useState<SpeakerFiltersValue>({
    query: "",
    year: "All",
    status: "All",
  });

  const years = useMemo(() => {
    const set = new Set(data?.map((s) => s.tedxYear) ?? []);
    return Array.from(set).sort((a, b) => b - a);
  }, [data]);

  const filtered = useMemo(() => {
    if (!data) return [];
    const q = filters.query.trim().toLowerCase();
    return data.filter((s) => {
      if (filters.year !== "All" && s.tedxYear !== Number(filters.year)) return false;
      if (filters.status !== "All" && s.status !== filters.status) return false;
      if (!q) return true;
      const haystack = [
        s.fullName,
        s.talkTitle,
        s.profession,
        s.company,
        ...s.tags,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [data, filters]);

  return (
    <>
      <PageHeader
        title="Speakers"
        description="The full TEDxYola speaker archive — search, filter, and explore."
        actions={
          <Button onClick={() => toast.info("Speaker invite flow coming in Phase 2.")}>
            <Plus className="mr-1 size-4" />
            Invite speaker
          </Button>
        }
      />

      <SpeakersFilters value={filters} onChange={setFilters} years={years} />

      <div className="text-sm text-muted-foreground">
        {isLoading ? (
          <Skeleton className="h-4 w-32" />
        ) : (
          <>
            Showing <span className="font-medium text-foreground">{filtered.length}</span> of{" "}
            <span className="font-medium text-foreground">{data?.length ?? 0}</span> speakers
          </>
        )}
      </div>

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="aspect-[3/4] rounded-xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed p-12 text-center">
          <p className="text-sm text-muted-foreground">
            No speakers match your filters.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((spk) => (
            <SpeakerCard key={spk.id} speaker={spk} />
          ))}
        </div>
      )}
    </>
  );
}
