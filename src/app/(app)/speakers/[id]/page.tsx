"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Briefcase,
  Building2,
  Camera,
  Globe,
  Mail,
  Phone,
  Play,
  Send,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { SpeakerStatusBadge } from "@/components/speakers/speaker-status-badge";
import { useSpeaker, useEvents } from "@/lib/queries";

export default function SpeakerProfilePage() {
  const params = useParams<{ id: string }>();
  const { data: speaker, isLoading } = useSpeaker(params.id);
  const { data: events } = useEvents();

  if (isLoading) {
    return <Skeleton className="h-[400px] w-full rounded-xl" />;
  }

  if (!speaker) {
    return (
      <div className="rounded-xl border border-dashed p-12 text-center">
        <p className="text-muted-foreground">Speaker not found.</p>
        <Link
          href="/speakers"
          className={buttonVariants({ variant: "link", className: "mt-2" })}
        >
          Back to speakers
        </Link>
      </div>
    );
  }

  const speakerEvents =
    events?.filter((e) => e.speakerIds.includes(speaker.id)) ?? [];

  const socialIconClass = buttonVariants({ variant: "outline", size: "icon" });

  return (
    <>
      <Link
        href="/speakers"
        className={buttonVariants({
          variant: "ghost",
          size: "sm",
          className: "-ml-2 w-fit",
        })}
      >
        <ArrowLeft className="mr-1 size-4" />
        All speakers
      </Link>

      <Card className="overflow-hidden">
        <div className="grid gap-0 md:grid-cols-[280px_1fr]">
          <div className="relative aspect-square md:aspect-auto md:h-full bg-muted">
            <Image
              src={speaker.photo}
              alt={speaker.fullName}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 280px"
              className="object-cover"
            />
          </div>
          <div className="space-y-4 p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline">TEDxYola {speaker.tedxYear}</Badge>
              <SpeakerStatusBadge status={speaker.status} />
            </div>
            <div>
              <h1 className="text-3xl font-semibold tracking-tight">{speaker.fullName}</h1>
              <p className="mt-1 text-sm text-muted-foreground">{speaker.profession}</p>
              <p className="mt-2 flex items-center gap-1.5 text-sm">
                <Building2 className="size-4 text-muted-foreground" />
                {speaker.company}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {speaker.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="font-normal">
                  {tag}
                </Badge>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              {speaker.social.twitter && (
                <a
                  href={speaker.social.twitter}
                  target="_blank"
                  rel="noreferrer"
                  className={socialIconClass}
                  aria-label="X / Twitter"
                >
                  <Send className="size-4" />
                </a>
              )}
              {speaker.social.linkedin && (
                <a
                  href={speaker.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className={socialIconClass}
                  aria-label="LinkedIn"
                >
                  <Briefcase className="size-4" />
                </a>
              )}
              {speaker.social.instagram && (
                <a
                  href={speaker.social.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className={socialIconClass}
                  aria-label="Instagram"
                >
                  <Camera className="size-4" />
                </a>
              )}
              {speaker.social.website && (
                <a
                  href={speaker.social.website}
                  target="_blank"
                  rel="noreferrer"
                  className={socialIconClass}
                  aria-label="Website"
                >
                  <Globe className="size-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">The talk</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Title
              </p>
              <p className="mt-1 text-xl font-semibold text-primary">
                “{speaker.talkTitle}”
              </p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Description
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {speaker.talkDescription}
              </p>
            </div>
            {speaker.talkVideoUrl ? (
              <a
                href={speaker.talkVideoUrl}
                target="_blank"
                rel="noreferrer"
                className={buttonVariants({ variant: "outline", className: "w-fit" })}
              >
                <Play className="mr-1 size-4" />
                Watch the talk
              </a>
            ) : null}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Contact</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <a
              href={`mailto:${speaker.email}`}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
            >
              <Mail className="size-4" />
              {speaker.email}
            </a>
            <a
              href={`tel:${speaker.phone}`}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
            >
              <Phone className="size-4" />
              {speaker.phone}
            </a>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Bio</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-relaxed text-muted-foreground">{speaker.bio}</p>
        </CardContent>
      </Card>

      {speakerEvents.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Appearances</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {speakerEvents.map((e) => (
                <li key={e.id}>
                  <Link
                    href={`/events/${e.id}`}
                    className="flex items-center justify-between rounded-lg border p-3 hover:bg-accent"
                  >
                    <div>
                      <p className="text-sm font-medium">{e.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {e.theme} · {e.venue}
                      </p>
                    </div>
                    <Badge variant="outline">{e.year}</Badge>
                  </Link>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </>
  );
}
