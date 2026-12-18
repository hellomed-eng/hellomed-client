import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { MapPin, Phone, Clock } from "lucide-react";
import {
  clinicLocations,
  clinicPageUrl,
  SICK_VISIT_PRICE,
} from "@/lib/content/clinic-locations";
import {
  fetchLocations,
  footerHoursSummary,
  matchLocation,
} from "@/lib/hours";

// Regenerate hourly so server-rendered hours follow admin "Change hours" edits.
export const revalidate = 300;

const TITLE = "Urgent Care Locations in Ann Arbor | HELLOMED";
const DESCRIPTION =
  "Three HELLOMED walk-in urgent care clinics in Ann Arbor: Central Campus on E Liberty St, North Campus on Plymouth Rd, and inside Meijer on Ann Arbor-Saline Rd. Sick visits from $99.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  metadataBase: new URL("https://www.hello-med.com"),
  alternates: { canonical: "https://www.hello-med.com/locations" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.hello-med.com/locations",
    siteName: "HELLOMED Urgent Care",
    images: [{ url: "https://www.hello-med.com/central-location.png" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://www.hello-med.com/central-location.png"],
  },
};

function itemListStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "HELLOMED Urgent Care Locations in Ann Arbor",
    itemListElement: clinicLocations.map((clinic, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: clinic.name,
      url: clinicPageUrl(clinic.slug),
    })),
  };
}

function breadcrumbStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.hello-med.com/" },
      { "@type": "ListItem", position: 2, name: "Locations", item: "https://www.hello-med.com/locations" },
    ],
  };
}

export default async function LocationsIndexPage() {
  const locations = await fetchLocations();
  return (
    <main className="container mx-auto px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListStructuredData()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData()) }} />
      <nav aria-label="Breadcrumb" className="text-sm text-gray-600">
        <Link href="/" className="hover:underline">Home</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">Locations</span>
      </nav>
      <h1 className="mt-3 text-3xl font-bold md:text-4xl">HELLOMED Urgent Care Locations in Ann Arbor</h1>
      <p className="mt-3 max-w-2xl text-lg text-gray-700">
        Three walk-in clinics across Ann Arbor. No appointment needed, and sick visits start at {SICK_VISIT_PRICE}.
      </p>
      <ul className="mt-8 grid gap-6 md:grid-cols-3">
        {clinicLocations.map((clinic) => {
          const location = matchLocation(locations, clinic.hoursMatch);
          const address = [clinic.streetAddress, clinic.addressLine2, `Ann Arbor, MI ${clinic.postalCode}`].filter(Boolean).join(", ");
          return (
            <li key={clinic.slug} className="flex flex-col overflow-hidden rounded-xl border border-gray-200 shadow-sm">
              <div className="relative h-44">
                <Image src={clinic.imageUrl} alt={clinic.imageAlt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h2 className="text-xl font-bold">
                  <Link href={`/locations/${clinic.slug}`} className="hover:underline">{clinic.name}</Link>
                </h2>
                <p className="mt-1 text-gray-600">{clinic.tagline}</p>
                <address className="mt-3 flex items-start gap-2 text-sm not-italic">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{address}
                </address>
                <p className="mt-1 flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <a href={`tel:${clinic.phoneE164}`} className="hover:underline">{clinic.phoneDisplay}</a>
                </p>
                {location ? (
                  <p className="mt-1 flex items-start gap-2 text-sm">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{footerHoursSummary(location)}
                  </p>
                ) : null}
                <Link href={`/locations/${clinic.slug}`} className="mt-5 inline-block rounded-lg bg-hmblue px-4 py-2 text-center font-bold text-white hover:bg-opacity-90">
                  Hours, services &amp; directions
                </Link>
                <div className="mt-2 flex flex-nowrap items-center gap-2">
                  <a href={clinic.appointmentUrl} target="_blank" rel="noopener noreferrer" className="min-w-0 flex-[0.9] whitespace-nowrap rounded-lg bg-hmred px-2 py-2 text-center text-[13px] sm:text-sm font-bold text-white hover:bg-opacity-90">
                    Book appointment
                  </a>
                  <a href={clinic.mapUrl} target="_blank" rel="noopener noreferrer" className="min-w-0 flex-[1.1] whitespace-nowrap px-2 py-2 text-center text-[13px] sm:text-sm font-medium text-hmblue hover:underline">
                    View on Google Maps
                  </a>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
