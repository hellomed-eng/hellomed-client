import { Metadata } from "next";
import UrgentMainBackground from "@/ui/urgent-care/main-background";
import UrgentServicesSection from "@/ui/urgent-care/services-section";
import ReviewsGrid from "@/ui/reviews-grid";
import LocationsSection from "@/ui/locations-section";
import HoursTable from "@/ui/hours-table";
import FaqSection from "@/ui/urgent-care/faq-section";
import { urgentCareFaqStructuredData } from "@/lib/content/structured-data/urgent-care-faq";
import { fetchLocations } from "@/lib/hours";
import Link from "next/link";
import { urgentNavBarItems } from "@/lib/content/navbar-items";

// Hours come from the locations API (admin "Change hours" page); revalidate
// hourly so the server-rendered hours stay current without a deploy.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Urgent Care in Ann Arbor, MI | HELLOMED",
  description:
    "Walk-in urgent care in Ann Arbor with same-day visits, X-ray, labs, and telemedicine. Three convenient locations, walk-ins welcome. Book online or walk in today.",
  metadataBase: new URL("https://www.hello-med.com"),
  alternates: {
    canonical: "https://www.hello-med.com/urgent-care",
  },
};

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

export default async function UrgentHome() {
  // Fetched on the server so clinic hours are in the initial HTML for
  // crawlers/AI fetchers; HoursTable still refreshes on mount.
  const locations = await fetchLocations();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(urgentCareFaqStructuredData),
        }}
      />
      {/* Hero */}
      <UrgentMainBackground />

      {/* Services Section (before Clinic Hours) */}
      <UrgentServicesSection />

      {/* Acute Conditions: every subpage as a direct, tappable link */}
      <section className="bg-white py-14 md:py-20" id="acute-conditions">
        <div className="hm-wrap mx-auto w-full max-w-7xl px-6 text-left">
          <SectionHeader pill="Acute Conditions" title="Conditions We Treat" />
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {urgentNavBarItems[0].dropdown.map((condition) => (
              <Link
                key={condition.href}
                href={condition.href}
                className="rounded-2xl border border-[#153C55]/10 bg-[#f5f5f7] px-4 py-3 font-semibold text-[#153C55] transition-colors hover:bg-white hover:text-[#AD1F23]"
              >
                {condition.name} <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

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

      {/* FAQ Section */}
      <FaqSection />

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
