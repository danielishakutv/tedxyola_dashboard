import Image from "next/image";
import Link from "next/link";
import { Building2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SpeakerStatusBadge } from "./speaker-status-badge";
import type { Speaker } from "@/lib/types";

export function SpeakerCard({ speaker }: { speaker: Speaker }) {
  return (
    <Link href={`/speakers/${speaker.id}`} className="group block">
      <Card className="h-full overflow-hidden transition-shadow hover:shadow-lg">
        <div className="relative aspect-square w-full overflow-hidden bg-muted">
          <Image
            src={speaker.photo}
            alt={speaker.fullName}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 25vw"
          />
          <div className="absolute right-3 top-3">
            <SpeakerStatusBadge status={speaker.status} />
          </div>
          <div className="absolute left-3 top-3">
            <Badge variant="outline" className="bg-background/80 backdrop-blur">
              TEDxYola {speaker.tedxYear}
            </Badge>
          </div>
        </div>
        <CardContent className="space-y-2 p-4">
          <div>
            <h3 className="line-clamp-1 font-semibold tracking-tight">
              {speaker.fullName}
            </h3>
            <p className="line-clamp-1 text-xs text-muted-foreground">{speaker.profession}</p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Building2 className="size-3.5 shrink-0" />
            <span className="truncate">{speaker.company}</span>
          </div>
          <p className="line-clamp-2 pt-1 text-sm text-primary">
            “{speaker.talkTitle}”
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
