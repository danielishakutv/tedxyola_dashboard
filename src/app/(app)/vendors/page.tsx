import { Truck } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { ComingSoon } from "@/components/layout/coming-soon";

export default function VendorsPage() {
  return (
    <>
      <PageHeader
        title="Vendors"
        description="Store vendor and service-provider records."
      />
      <ComingSoon
        title="Vendor directory"
        description="A searchable archive of trusted service providers, with ratings and previous-job history."
        icon={Truck}
        features={[
          "Vendor profiles & services",
          "Pricing history",
          "Ratings & internal reviews",
          "Previous jobs and references",
        ]}
      />
    </>
  );
}
