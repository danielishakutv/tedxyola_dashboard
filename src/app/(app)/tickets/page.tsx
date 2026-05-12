import { Ticket } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { ComingSoon } from "@/components/layout/coming-soon";

export default function TicketsPage() {
  return (
    <>
      <PageHeader
        title="Ticketing & Check-in"
        description="Sell tickets, manage attendees, and run venue check-in."
      />
      <ComingSoon
        title="Ticketing module"
        description="QR check-in, attendee management, and live attendance dashboards land in Phase 2 of the rollout."
        icon={Ticket}
        features={[
          "Ticket tiers & VIP allocation",
          "QR code generation per attendee",
          "Door scanning + check-in interface",
          "Live attendance / no-show metrics",
        ]}
      />
    </>
  );
}
