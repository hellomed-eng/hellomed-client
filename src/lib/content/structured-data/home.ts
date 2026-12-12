// Homepage structured data. Per-location telephone comes from
// clinic-locations.ts and openingHoursSpecification from the locations API
// (admin "Change hours" page) via @/lib/hours, so schema hours stay current
// without a deploy. Keep Google Business Profiles in sync separately —
// search engines compare the two.

import { clinicLocations } from "@/lib/content/clinic-locations";
import {
  fetchLocations,
  matchLocation,
  openingHoursSpecification,
} from "@/lib/hours";

const BOOKING_URLS: Record<string, string> = {
  "central-campus":
    "https://calendar.google.com/calendar/u/0/appointments/AcZssZ1ShT3cr2KENkFggsD0CDqXNIooOQLuYa5o7Xc=",
  "north-campus":
    "https://calendar.google.com/calendar/u/0/appointments/AcZssZ3YAF2k-13KqDQerAO87OY9fx46q7g-8XC_OnM=",
  meijer:
    "https://calendar.google.com/calendar/u/0/appointments/AcZssZ2R7wwx1LOxXF4t5LsMP16McAcJxCW3AX3pI4Y=",
};

export async function buildHomeStructuredData() {
  const locations = await fetchLocations();

  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: "HELLOMED Urgent Care",
    url: "https://www.hello-med.com",
    sameAs: [
      "https://www.instagram.com/hellomedclinic/",
      "https://www.facebook.com/hellomedclinic/",
    ],
    telephone: "+1-734-210-1122",
    email: "mailto:JWHS@hello-med.com",
    image: "https://www.hello-med.com/landing-img.webp",
    description:
      "HELLOMED Urgent Care is a walk-in clinic that provides urgent care services to the community. We are located in Ann Arbor, Michigan and serve the surrounding areas.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "2731 Plymouth Rd",
      addressLocality: "Ann Arbor",
      addressRegion: "Michigan",
      postalCode: "48105",
      addressCountry: "US",
    },
    containsPlace: clinicLocations.map((clinic) => {
      const location = matchLocation(locations, clinic.hoursMatch);
      return {
        "@type": "MedicalClinic",
        name: clinic.name,
        url: `https://www.hello-med.com/locations/${clinic.slug}`,
        telephone: `+1${clinic.phoneE164.replace("+1", "")}`,
        image: "https://www.hello-med.com/landing-img.webp",
        ...(location
          ? { openingHoursSpecification: openingHoursSpecification(location) }
          : {}),
        address: {
          "@type": "PostalAddress",
          streetAddress: clinic.addressLine2
            ? `${clinic.streetAddress}, ${clinic.addressLine2}`
            : clinic.streetAddress,
          addressLocality: "Ann Arbor",
          addressRegion: "Michigan",
          postalCode: clinic.postalCode,
          addressCountry: "US",
        },
        potentialAction: {
          "@type": "ReserveAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: BOOKING_URLS[clinic.slug],
            actionPlatform: [
              "http://schema.org/DesktopWebPlatform",
              "http://schema.org/MobileWebPlatform",
            ],
          },
        },
      };
    }),
  };
}
