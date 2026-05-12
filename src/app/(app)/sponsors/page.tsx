import { HandCoins } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { ComingSoon } from "@/components/layout/coming-soon";

export default function SponsorsPage() {
  return (
    <>
      <PageHeader
        title="Sponsors"
        description="Track partnerships, packages, and deliverables."
      />
      <ComingSoon
        title="Sponsors CRM"
        description="A full record of every TEDxYola sponsor — packages, contracts, and deliverables — is coming in Phase 2."
        icon={HandCoins}
        features={[
          "Sponsor profiles & contact persons",
          "Sponsorship packages and value",
          "Deliverables checklist per partner",
          "Contract & document uploads",
        ]}
      />
    </>
  );
}
