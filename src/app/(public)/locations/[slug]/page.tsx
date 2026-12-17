import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { MapPin, Phone, CalendarCheck, Car, Languages, Star } from "lucide-react";
import ClinicHours from "@/ui/clinic-hours";
import {
  fetchLocations,
  matchLocation,
  openingHoursSpecification,
} from "@/lib/hours";
import { LocationInfo } from "@/lib/types/locations";
import {
  clinicLocations,
  clinicPageUrl,
  getClinicBySlug,
  SICK_VISIT_PRICE,
  ClinicLocation,
} from "@/lib/content/clinic-locations";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return clinicLocations.map((clinic) => ({ slug: clinic.slug }));
}

export const dynamicParams = false;

// Regenerate hourly so server-rendered hours/schema follow admin edits.
export const revalidate = 3600;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const clinic = getClinicBySlug(slug);
  if (!clinic) return {};
  const url = clinicPageUrl(clinic.slug);
  return {
    title: clinic.metaTitle,
    description: clinic.metaDescription,
    keywords: clinic.keywords,
    metadataBase: new URL("https://www.hello-med.com"),
    alternates: { canonical: url },
    openGraph: {
      title: clinic.metaTitle,
      description: clinic.metaDescription,
      url,
      siteName: "HELLOMED Urgent Care",
      images: [{ url: `https://www.hello-med.com${encodeURI(clinic.imageUrl)}` }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: clinic.metaTitle,
      description: clinic.metaDescription,
      images: [`https://www.hello-med.com${encodeURI(clinic.imageUrl)}`],
    },
  };
}

function structuredData(
  clinic: ClinicLocation,
  location: LocationInfo | undefined
) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": `${clinicPageUrl(clinic.slug)}#clinic`,
    name: clinic.name,
    url: clinicPageUrl(clinic.slug),
    telephone: clinic.phoneE164,
    image: `https://www.hello-med.com${encodeURI(clinic.imageUrl)}`,
    description: clinic.intro,
    priceRange: "$$",
    isAcceptingNewPatients: true,
    address: {
      "@type": "PostalAddress",
      streetAddress: [clinic.streetAddress, clinic.addressLine2]
        .filter(Boolean)
        .join(", "),
      addressLocality: "Ann Arbor",
      addressRegion: "MI",
      postalCode: clinic.postalCode,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: clinic.lat,
      longitude: clinic.lng,
    },
    hasMap: clinic.mapUrl,
    ...(location
      ? { openingHoursSpecification: openingHoursSpecification(location) }
      : {}),
    availableLanguage: clinic.languages,
    availableService: clinic.services.map((service) => ({
      "@type": "MedicalProcedure",
      name: service.name,
    })),
    parentOrganization: {
      "@type": "MedicalOrganization",
      name: "HELLOMED Urgent Care",
      url: "https://www.hello-med.com",
    },
    potentialAction: {
      "@type": "ReserveAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: clinic.appointmentUrl,
        actionPlatform: [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform",
        ],
      },
    },
  };
}

function breadcrumbStructuredData(clinic: ClinicLocation) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.hello-med.com/" },
      { "@type": "ListItem", position: 2, name: "Locations", item: "https://www.hello-med.com/locations" },
      { "@type": "ListItem", position: 3, name: clinic.name, item: clinicPageUrl(clinic.slug) },
    ],
  };
}

function faqStructuredData(clinic: ClinicLocation) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${clinicPageUrl(clinic.slug)}#faq`,
    mainEntity: clinic.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export default async function ClinicLocationPage({ params }: PageProps) {
  const { slug } = await params;
  const clinic = getClinicBySlug(slug);
  if (!clinic) notFound();

  const otherClinics = clinicLocations.filter((c) => c.slug !== clinic.slug);

  // Server-side hours: full week in the initial HTML + schema, refreshed
  // hourly (see revalidate above). Client component re-checks on mount.
  const locations = await fetchLocations();
  const location = matchLocation(locations, clinic.hoursMatch);

  return (
    <main className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData(clinic, location)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData(clinic)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbStructuredData(clinic)),
        }}
      />

      {/* Header */}
      <section className="bg-[#f5f5f7] text-[#153C55]">
        <div className="container mx-auto grid gap-8 px-4 py-10 md:grid-cols-2 md:items-center md:py-14">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm text-[#255C4F]">
              <Link href="/" className="hover:underline">Home</Link>
              <span aria-hidden="true"> / </span>
              <Link href="/locations" className="hover:underline">Locations</Link>
              <span aria-hidden="true"> / </span>
              <span aria-current="page">{clinic.name}</span>
            </nav>
            <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-[#255C4F]">
              Walk-in urgent care · Ann Arbor, MI
            </p>
            <h1 className="mt-2 text-3xl font-bold text-[#153C55] md:text-4xl" style={{ color: "#153C55" }}>{clinic.name}</h1>
            <p className="mt-3 text-lg text-slate-700">{clinic.tagline}</p>
            <address className="mt-5 flex items-start gap-2 not-italic">
              <MapPin className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
              <span>
                {clinic.streetAddress}
                {clinic.addressLine2 && <>, {clinic.addressLine2}</>}
                <br />
                Ann Arbor, MI {clinic.postalCode}
              </span>
            </address>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`tel:${clinic.phoneE164}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#153C55] px-4 py-2 font-bold text-white hover:bg-[#255C4F]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {clinic.phoneDisplay}
              </a>
              <a
                href={clinic.appointmentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-hmred px-4 py-2 font-bold text-white hover:bg-opacity-90"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                Walk in or Book Online
              </a>
              <a
                href={clinic.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#153C55] px-4 py-2 font-bold text-[#153C55] hover:bg-[#153C55] hover:text-white"
              >
                Get directions
              </a>
            </div>
            <p className="mt-4 text-sm text-slate-600">
              Walk-ins welcome. Sick visits start at {SICK_VISIT_PRICE}.
            </p>
          </div>
          <div className="relative h-56 overflow-hidden rounded-xl md:h-80">
            <Image
              src={clinic.imageUrl}
              alt={clinic.imageAlt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Intro + highlights */}
      <section className="container mx-auto px-4 py-10">
        <p className="max-w-3xl text-lg text-gray-700">{clinic.intro}</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {clinic.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-2 rounded-lg bg-hmpink p-4 font-medium"
            >
              <span className="text-hmred" aria-hidden="true">
                ✓
              </span>
              {highlight}
            </li>
          ))}
        </ul>
      </section>

      {/* Hours + map */}
      <section className="container mx-auto grid gap-8 px-4 pb-10 md:grid-cols-2">
        <div className="rounded-xl border border-gray-200 p-6">
          <h2 className="text-2xl font-bold">Hours</h2>
          <div className="mt-4">
            <ClinicHours
              hoursMatch={clinic.hoursMatch}
              phoneDisplay={clinic.phoneDisplay}
              phoneE164={clinic.phoneE164}
              initialLocation={location ?? null}
            />
          </div>
          <dl className="mt-6 space-y-3 text-gray-700">
            <div className="flex items-start gap-2">
              <Car className="mt-0.5 h-5 w-5 shrink-0 text-hmblue" aria-hidden="true" />
              <div>
                <dt className="sr-only">Parking</dt>
                <dd>{clinic.parking}</dd>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Languages
                className="mt-0.5 h-5 w-5 shrink-0 text-hmblue"
                aria-hidden="true"
              />
              <div>
                <dt className="sr-only">Languages</dt>
                <dd>Care in {clinic.languages.join(", ")}</dd>
              </div>
            </div>
          </dl>
        </div>
        <div className="overflow-hidden rounded-xl border border-gray-200">
          <iframe
            title={`Map showing ${clinic.name}`}
            src={`https://maps.google.com/maps?q=${clinic.lat},${clinic.lng}&z=15&output=embed`}
            width="100%"
            height="100%"
            className="min-h-[320px]"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      {/* Services */}
      <section className="bg-hmpink py-10">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold">Services at this clinic</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {clinic.services.map((service) => {
              const content = (
                <>
                  <span className="font-semibold">{service.name}</span>
                  {service.detail && (
                    <span className="mt-1 block text-sm text-gray-600">
                      {service.detail}
                    </span>
                  )}
                </>
              );
              return (
                <li key={service.name}>
                  {service.href ? (
                    <Link
                      href={service.href}
                      className="block h-full rounded-lg bg-white p-4 shadow-sm transition hover:shadow-md"
                    >
                      {content}
                      <span className="mt-2 block text-sm font-medium text-hmblue">
                        Learn more →
                      </span>
                    </Link>
                  ) : (
                    <div className="h-full rounded-lg bg-white p-4 shadow-sm">
                      {content}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          <p className="mt-6 text-sm text-gray-600">
            Most insurance plans accepted.{" "}
            <Link href="/insurance-information" className="text-hmblue underline">
              See insurance information
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Location-specific FAQs */}
      <section className="container mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold">
          {clinic.shortName} clinic FAQs
        </h2>
        <div className="mt-6 divide-y divide-gray-200 rounded-xl border border-gray-200">
          {clinic.faqs.map((faq) => (
            <details key={faq.question} className="group p-5">
              <summary className="cursor-pointer font-semibold text-gray-900">
                {faq.question}
              </summary>
              <p className="mt-3 text-gray-700">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Reviews + other clinics */}
      <section className="container mx-auto grid gap-8 px-4 py-10 md:grid-cols-2">
        <div className="rounded-xl border border-gray-200 p-6">
          <h2 className="flex items-center gap-2 text-2xl font-bold">
            <Star className="h-6 w-6 text-yellow-500" aria-hidden="true" />
            Visited us recently?
          </h2>
          <p className="mt-2 text-gray-700">
            Your review helps neighbors find walk-in care nearby.
          </p>
          <a
            href={clinic.reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block rounded-lg bg-hmblue px-4 py-2 font-bold text-white hover:bg-opacity-90"
          >
            Leave a Google review
          </a>
        </div>
        <div className="rounded-xl border border-gray-200 p-6">
          <h2 className="text-2xl font-bold">Other HELLOMED clinics</h2>
          <ul className="mt-4 space-y-3">
            {otherClinics.map((other) => (
              <li key={other.slug}>
                <Link
                  href={`/locations/${other.slug}`}
                  className="font-semibold text-hmblue hover:underline"
                >
                  {other.name}
                </Link>
                <p className="text-sm text-gray-600">
                  {other.streetAddress}, Ann Arbor · {other.phoneDisplay}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
