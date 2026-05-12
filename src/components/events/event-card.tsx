import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin, Mic2, Ticket } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { EventStatusBadge } from "./event-status-badge";
import { formatDate, formatNumber, pct } from "@/lib/format";
import type { Event } from "@/lib/types";

export function EventCard({ event }: { event: Event }) {
  return (
    <Link href={`/events/${event.id}`} className="group block">
      <Card className="h-full overflow-hidden transition-shadow hover:shadow-lg">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-muted">
          <Image
            src={event.coverImage}
            alt={event.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute left-3 top-3">
            <EventStatusBadge status={event.status} />
          </div>
        </div>
        <CardContent className="space-y-3 p-5">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {event.year}
            </p>
            <h3 className="mt-1 text-lg font-semibold tracking-tight">{event.title}</h3>
            <p className="text-sm text-primary">“{event.theme}”</p>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <CalendarDays className="size-3.5" />
              {formatDate(event.date)}
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="size-3.5" />
              <span className="truncate">{event.city}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Mic2 className="size-3.5" />
              {event.speakerIds.length} speakers
            </div>
            <div className="flex items-center gap-1.5">
              <Ticket className="size-3.5" />
              {formatNumber(event.ticketStats.sold)} / {formatNumber(event.ticketStats.capacity)}
            </div>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full bg-primary"
              style={{
                width: `${pct(event.ticketStats.sold, event.ticketStats.capacity)}%`,
              }}
            />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
