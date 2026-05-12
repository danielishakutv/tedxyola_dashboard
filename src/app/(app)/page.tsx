"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  HandCoins,
  Mic2,
  Ticket,
  Truck,
  UserCheck,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { PageHeader } from "@/components/layout/page-header";
import { StatCard } from "@/components/dashboard/stat-card";
import { TicketsChart } from "@/components/dashboard/tickets-chart";
import { SpeakersBarChart } from "@/components/dashboard/speakers-bar-chart";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { useDashboard, useEvents } from "@/lib/queries";
import { formatDate, formatNumber, pct } from "@/lib/format";

export default function DashboardHome() {
  const { data, isLoading } = useDashboard();
  const { data: events } = useEvents();
  const upcoming = events?.find((e) => e.status === "Upcoming");

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="An at-a-glance view of TEDxYola operations."
        actions={
          <Link href="/events" className={buttonVariants()}>
            View events
            <ArrowUpRight className="ml-1 size-4" />
          </Link>
        }
      />

      {upcoming ? (
        <Card className="border-primary/30 bg-gradient-to-br from-primary/5 via-background to-background">
          <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <Badge variant="secondary" className="bg-primary/10 text-primary border-0">
                Next event
              </Badge>
              <h2 className="text-2xl font-semibold tracking-tight">
                {upcoming.title} · {upcoming.theme}
              </h2>
              <p className="text-sm text-muted-foreground">
                {formatDate(upcoming.date, "EEEE, MMMM d, yyyy")} · {upcoming.venue}
              </p>
            </div>
            <div className="flex items-center gap-6">
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Tickets</p>
                <p className="mt-0.5 text-xl font-semibold">
                  {formatNumber(upcoming.ticketStats.sold)}
                  <span className="text-sm font-normal text-muted-foreground">
                    /{formatNumber(upcoming.ticketStats.capacity)}
                  </span>
                </p>
                <p className="text-xs text-muted-foreground">
                  {pct(upcoming.ticketStats.sold, upcoming.ticketStats.capacity)}% sold
                </p>
              </div>
              <Link
                href={`/events/${upcoming.id}`}
                className={buttonVariants({ variant: "outline" })}
              >
                Open event
              </Link>
            </div>
          </CardContent>
        </Card>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {isLoading || !data ? (
          Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))
        ) : (
          <>
            <StatCard
              label="Total Speakers"
              value={data.summary.totalSpeakers}
              icon={Mic2}
              delta="+3"
              hint="this edition"
              trend="up"
            />
            <StatCard
              label="Tickets Sold"
              value={formatNumber(data.summary.ticketsSold)}
              icon={Ticket}
              delta={`${pct(data.summary.ticketsSold, data.summary.ticketCapacity)}%`}
              hint={`of ${formatNumber(data.summary.ticketCapacity)} capacity`}
              trend="up"
            />
            <StatCard
              label="Upcoming Events"
              value={data.summary.upcomingEvents}
              icon={CalendarDays}
              hint="TEDxYola 2026"
            />
            <StatCard
              label="Checked-in"
              value={formatNumber(data.summary.checkedIn)}
              icon={UserCheck}
              hint="opens on event day"
            />
          </>
        )}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base">Ticket sales · TEDxYola 2026</CardTitle>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Monthly ticket volume, year to date
              </p>
            </div>
            <Badge variant="outline">Live</Badge>
          </CardHeader>
          <CardContent>
            {data ? <TicketsChart data={data.ticketsOverTime} /> : <Skeleton className="h-64 w-full" />}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent activity</CardTitle>
            <p className="mt-0.5 text-xs text-muted-foreground">Across the platform</p>
          </CardHeader>
          <CardContent>
            <RecentActivity />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Speakers across years</CardTitle>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Total speakers featured per TEDxYola edition
            </p>
          </CardHeader>
          <CardContent>
            {data ? <SpeakersBarChart data={data.speakersByYear} /> : <Skeleton className="h-64 w-full" />}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Partnerships</CardTitle>
            <p className="mt-0.5 text-xs text-muted-foreground">Sponsors & vendors snapshot</p>
          </CardHeader>
          <CardContent className="space-y-4">
            {data && (
              <>
                <div className="flex items-center justify-between rounded-lg border p-3">
                  <div className="flex items-center gap-3">
                    <span className="grid size-9 place-items-center rounded-md bg-primary/10 text-primary">
                      <HandCoins className="size-4" />
                    </span>
                    <div>
                      <p className="text-sm font-medium">Sponsors</p>
                      <p className="text-xs text-muted-foreground">Active partners</p>
                    </div>
                  </div>
                  <p className="text-xl font-semibold">{data.summary.sponsors}</p>
                </div>
                <div className="flex items-center justify-between rounded-lg border p-3">
                  <div className="flex items-center gap-3">
                    <span className="grid size-9 place-items-center rounded-md bg-primary/10 text-primary">
                      <Truck className="size-4" />
                    </span>
                    <div>
                      <p className="text-sm font-medium">Vendors</p>
                      <p className="text-xs text-muted-foreground">Service providers</p>
                    </div>
                  </div>
                  <p className="text-xl font-semibold">{data.summary.vendors}</p>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
