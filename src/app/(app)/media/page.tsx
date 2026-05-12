import { Images } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { ComingSoon } from "@/components/layout/coming-soon";

export default function MediaPage() {
  return (
    <>
      <PageHeader
        title="Media Library"
        description="Speaker photos, event videos, posters, press assets, and branding."
      />
      <ComingSoon
        title="Media library"
        description="Centralised media storage organised by year, event, and category — including talk videos and branding assets."
        icon={Images}
        phase="Phase 3"
        features={[
          "Speaker photos & event videos",
          "Posters and reels by edition",
          "Press kit & branding assets",
          "Filter by year, event, or category",
        ]}
      />
    </>
  );
}
