"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  Crown,
  MapPin,
  Mic2,
  Ticket,
  UserCheck,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { EventStatusBadge } from "@/components/events/event-status-badge";
import { useEvent, useSpeakers } from "@/lib/queries";
import { formatDate, formatNumber, pct } from "@/lib/format";

export default function EventDetailPage() {
  const params = useParams<{ id: string }>();
  const { data: event, isLoading } = useEvent(params.id);
  const { data: allSpeakers } = useSpeakers();

  if (isLoading) {
    return <Skeleton className="h-[400px] w-full rounded-xl" />;
  }

  if (!event) {
    return (
      <div className="rounded-xl border border-dashed p-12 text-center">
        <p className="text-muted-foreground">Event not found.</p>
        <Link
          href="/events"
          className={buttonVariants({ variant: "link", className: "mt-2" })}
        >
          Back to events
        </Link>
      </div>
    );
  }

  const lineup = allSpeakers?.filter((s) => event.speakerIds.includes(s.id)) ?? [];
  const stats = event.ticketStats;

  return (
    <>
      <Link
        href="/events"
        className={buttonVariants({
          variant: "ghost",
          size: "sm",
          className: "-ml-2 w-fit",
        })}
      >
        <ArrowLeft className="mr-1 size-4" />
        All events
      </Link>

      <div className="relative overflow-hidden rounded-2xl border bg-card">
        <div className="relative aspect-[21/8] w-full bg-muted">
          <Image
            src={event.coverImage}
            alt={event.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <EventStatusBadge status={event.status} />
              <span className="text-white/80">·</span>
              <span className="text-white/90">{event.year}</span>
            </div>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              {event.title}
            </h1>
            <p className="mt-1 text-lg text-white/85">“{event.theme}”</p>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-white/80">
              <span className="flex items-center gap-1.5">
                <CalendarDays className="size-4" />
                {formatDate(event.date, "EEEE, MMMM d, yyyy")}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="size-4" />
                {event.venue}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Tickets sold
              </p>
              <Ticket className="size-4 text-muted-foreground" />
            </div>
            <p className="mt-2 text-2xl font-semibold">
              {formatNumber(stats.sold)}
              <span className="ml-1 text-sm font-normal text-muted-foreground">
                / {formatNumber(stats.capacity)}
              </span>
            </p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full bg-primary"
                style={{ width: `${pct(stats.sold, stats.capacity)}%` }}
              />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Checked in
              </p>
              <UserCheck className="size-4 text-muted-foreground" />
            </div>
            <p className="mt-2 text-2xl font-semibold">{formatNumber(stats.checkedIn)}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {stats.sold ? pct(stats.checkedIn, stats.sold) : 0}% attendance
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                VIP guests
              </p>
              <Crown className="size-4 text-muted-foreground" />
            </div>
            <p className="mt-2 text-2xl font-semibold">{stats.vip}</p>
            <p className="mt-1 text-xs text-muted-foreground">Reserved seats</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Speakers
              </p>
              <Mic2 className="size-4 text-muted-foreground" />
            </div>
            <p className="mt-2 text-2xl font-semibold">{event.speakerIds.length}</p>
            <p className="mt-1 text-xs text-muted-foreground">In the lineup</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">About this edition</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-muted-foreground">{event.description}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Logistics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Venue</span>
              <span className="font-medium text-right">{event.venue}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Date</span>
              <span className="font-medium">{formatDate(event.date)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Capacity</span>
              <span className="font-medium">{formatNumber(stats.capacity)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status</span>
              <EventStatusBadge status={event.status} />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">Speaker lineup</CardTitle>
          <Link
            href="/speakers"
            className={buttonVariants({ variant: "ghost", size: "sm" })}
          >
            View all speakers
          </Link>
        </CardHeader>
        <CardContent>
          {lineup.length === 0 ? (
            <p className="text-sm text-muted-foreground">No speakers assigned yet.</p>
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {lineup.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/speakers/${s.id}`}
                    className="flex items-center gap-3 rounded-lg border p-3 transition-colors hover:bg-accent"
                  >
                    <Avatar className="size-12">
                      <AvatarImage src={s.photo} alt={s.fullName} />
                      <AvatarFallback>
                        {s.fullName
                          .split(" ")
                          .map((n) => n[0])
                          .slice(0, 2)
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{s.fullName}</p>
                      <p className="truncate text-xs text-muted-foreground">{s.profession}</p>
                      <p className="mt-1 truncate text-xs text-primary">“{s.talkTitle}”</p>
                    </div>
                    <Badge variant="outline" className="shrink-0 text-[10px]">
                      {s.status}
                    </Badge>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </>
  );
}
