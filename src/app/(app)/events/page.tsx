"use client";

import { Plus } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EventCard } from "@/components/events/event-card";
import { useEvents } from "@/lib/queries";
import { toast } from "sonner";

export default function EventsPage() {
  const { data, isLoading } = useEvents();

  return (
    <>
      <PageHeader
        title="Events"
        description="Every TEDxYola edition — past, present, and planned."
        actions={
          <Button onClick={() => toast.info("Event creation coming in Phase 2.")}>
            <Plus className="mr-1 size-4" />
            New event
          </Button>
        }
      />

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="aspect-[4/5] rounded-xl" />
            ))
          : data?.map((evt) => <EventCard key={evt.id} event={evt} />)}
      </div>
    </>
  );
}
