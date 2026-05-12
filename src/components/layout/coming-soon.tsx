import { type LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function ComingSoon({
  title,
  description,
  icon: Icon,
  phase = "Phase 2",
  features,
}: {
  title: string;
  description: string;
  icon: LucideIcon;
  phase?: string;
  features: string[];
}) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center gap-4 px-6 py-16 text-center">
        <span className="grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary">
          <Icon className="size-7" />
        </span>
        <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">
          {phase}
        </Badge>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            {description}
          </p>
        </div>
        <ul className="mt-2 grid max-w-2xl gap-2 sm:grid-cols-2">
          {features.map((f) => (
            <li
              key={f}
              className="rounded-lg border bg-card px-3 py-2 text-left text-xs text-muted-foreground"
            >
              {f}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
