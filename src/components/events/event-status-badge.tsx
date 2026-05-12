import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { EventStatus } from "@/lib/types";

const styles: Record<EventStatus, string> = {
  Draft: "bg-muted text-muted-foreground border-transparent",
  Upcoming: "bg-primary/10 text-primary border-transparent",
  Live: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-transparent",
  Completed: "bg-zinc-500/15 text-zinc-700 dark:text-zinc-300 border-transparent",
};

export function EventStatusBadge({ status }: { status: EventStatus }) {
  return (
    <Badge variant="outline" className={cn("font-medium", styles[status])}>
      {status}
    </Badge>
  );
}
