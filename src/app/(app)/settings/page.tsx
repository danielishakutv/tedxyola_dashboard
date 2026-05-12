import { Settings } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const roles = [
  { name: "Super Admin", desc: "Full access to every module and setting." },
  { name: "Curator", desc: "Manages speakers and event lineups." },
  { name: "Event Coordinator", desc: "Owns event logistics, venues, and schedules." },
  { name: "Media Team", desc: "Uploads and manages the media library." },
  { name: "Ticketing Team", desc: "Sells tickets and runs door check-in." },
  { name: "Sponsor Relations", desc: "Manages partnerships and deliverables." },
  { name: "Volunteer", desc: "Read-only access to assigned event info." },
];

export default function SettingsPage() {
  return (
    <>
      <PageHeader
        title="Settings & User Roles"
        description="Configure team permissions and platform preferences."
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Settings className="size-4 text-primary" />
            Role definitions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="grid gap-3 sm:grid-cols-2">
            {roles.map((r) => (
              <li
                key={r.name}
                className="flex items-start justify-between gap-3 rounded-lg border p-4"
              >
                <div>
                  <p className="font-medium">{r.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{r.desc}</p>
                </div>
                <Badge variant="outline" className="shrink-0">
                  Phase 1
                </Badge>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </>
  );
}
