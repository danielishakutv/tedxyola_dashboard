"use client";

import {
  CalendarDays,
  HandCoins,
  Images,
  Mic2,
  Ticket,
  type LucideIcon,
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useRecentActivity } from "@/lib/queries";
import { timeAgo } from "@/lib/format";
import type { Activity } from "@/lib/types";

const iconMap: Record<Activity["type"], LucideIcon> = {
  speaker: Mic2,
  ticket: Ticket,
  sponsor: HandCoins,
  event: CalendarDays,
  media: Images,
};

export function RecentActivity() {
  const { data, isLoading } = useRecentActivity();

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-start gap-3">
            <Skeleton className="size-8 rounded-md" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-3 w-3/4" />
              <Skeleton className="h-3 w-1/3" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <ul className="space-y-4">
      {data?.map((a) => {
        const Icon = iconMap[a.type];
        return (
          <li key={a.id} className="flex items-start gap-3">
            <span className="mt-0.5 grid size-8 place-items-center rounded-md bg-primary/10 text-primary">
              <Icon className="size-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm leading-snug">{a.message}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {a.actor} · {timeAgo(a.timestamp)}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
