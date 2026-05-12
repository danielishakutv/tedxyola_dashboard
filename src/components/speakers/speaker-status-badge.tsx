import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { SpeakerStatus } from "@/lib/types";

const styles: Record<SpeakerStatus, string> = {
  Invited: "bg-amber-500/15 text-amber-700 dark:text-amber-400 border-transparent",
  Confirmed: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-transparent",
  Completed: "bg-zinc-500/15 text-zinc-700 dark:text-zinc-300 border-transparent",
};

export function SpeakerStatusBadge({ status }: { status: SpeakerStatus }) {
  return (
    <Badge variant="outline" className={cn("font-medium", styles[status])}>
      {status}
    </Badge>
  );
}
