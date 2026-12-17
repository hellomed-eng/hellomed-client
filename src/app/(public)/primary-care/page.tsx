import { Metadata } from "next";
import PrimaryMainBackground from "@/ui/primary-care/main-background";
import HoursTable from "@/ui/hours-table";
import { fetchLocations } from "@/lib/hours";
import PrimaryServicesSection from "@/ui/primary-care/services-section";
import ReviewsGrid from "@/ui/reviews-grid";
import LocationsSection from "@/ui/locations-section";

export const metadata: Metadata = {
  title: "Primary Care in Ann Arbor, MI | HELLOMED",
  description:
    "Comprehensive primary care services at HELLOMED. Our experienced healthcare providers offer personalized medical care for you and your family in Ann Arbor.",
  metadataBase: new URL("https://hello-med.com"),
  alternates: {
    canonical: "https://www.hello-med.com/primary-care",
  },
};

export const revalidate = 3600;

// Sample redesign: left-aligned pill section header (replaces the centered
// PlusSign + <strong> headers). Uses the shared .hm-pill / .hm-section-title
// utilities with Tailwind fallbacks.
function SectionHeader({ pill, title }: { pill: string; title: string }) {
  return (
    <div className="text-left">
      <span className="hm-pill inline-flex items-center gap-2 rounded-full border border-[#AD1F23]/25 bg-[#AD1F23]/5 px-4 py-1.5 text-sm font-semibold uppercase tracking-[0.14em] text-[#AD1F23]">
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#AD1F23]" />
        {pill}
      </span>
      <h2 className="hm-section-title mt-4 text-left text-4xl md:text-5xl font-semibold leading-[1.08] tracking-tight text-[#153C55]">
        {title}
      </h2>
    </div>
  );
}

export default async function PrimaryHome() {
  const locations = await fetchLocations();
  return (
    <>
      {/* Hero */}
      <PrimaryMainBackground />

      {/* Services Section (before Clinic Hours) */}
      <PrimaryServicesSection />

      {/* Clinic Hours */}
      <section className="relative bg-white py-14 md:py-20">
        {/* This invisible div is used to scroll to the hours section */}
        <div className="absolute mt-[-94px] md:mt-[-150px]" id="hours"></div>
        <div className="hm-wrap mx-auto w-full max-w-7xl px-6 text-left">
          <SectionHeader pill="Hours" title="Clinic Hours" />
          <div className="mt-10 w-full">
            <HoursTable initialLocations={locations} />
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="bg-[#f5f5f7] py-14 md:py-20">
        <div className="hm-wrap mx-auto w-full max-w-7xl px-6 text-left">
          <SectionHeader pill="Patient Reviews" title="Based on Real Reviews" />
        </div>
        <div className="mx-auto w-full max-w-7xl mt-10">
          <ReviewsGrid />
        </div>
      </section>

      {/* Location Section */}
      <section className="bg-white py-14 md:py-20">
        <div className="hm-wrap mx-auto w-full max-w-7xl px-6 text-left">
          <SectionHeader pill="Locations" title="Three locations. One hello." />
          <div className="mt-10">
            <LocationsSection />
          </div>
        </div>
      </section>
    </>
  );
}
