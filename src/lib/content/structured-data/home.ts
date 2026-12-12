// Structured data for the homepage. openingHoursSpecification and telephone
// per location must stay identical to each clinic's Google Business Profile
// and the locations API hours (admin "Change hours" page) — search engines
// and AI tools compare them, and mismatches weaken local rankings.
const homeStructuredData = {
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
  description: `HELLOMED Urgent Care is a walk-in clinic that provides urgent care services to the community. We are located in Ann Arbor, Michigan and serve the surrounding areas.`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "2731 Plymouth Rd",
    addressLocality: "Ann Arbor",
    addressRegion: "Michigan",
    postalCode: "48105",
    addressCountry: "US",
  },
  containsPlace: [
    {
      "@type": "MedicalClinic",
      name: "HELLOMED Urgent Care-North Campus",
      url: "https://www.hello-med.com/locations/north-campus",
      telephone: "+1-734-619-0777",
      image: "https://www.hello-med.com/landing-img.webp",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Wednesday", "Friday"],
          opens: "09:00",
          closes: "18:00",
        },
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "2731 Plymouth Rd",
        addressLocality: "Ann Arbor",
        addressRegion: "Michigan",
        postalCode: "48105",
        addressCountry: "US",
      },
      potentialAction: {
        "@type": "ReserveAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate:
            "https://calendar.google.com/calendar/u/0/appointments/AcZssZ3YAF2k-13KqDQerAO87OY9fx46q7g-8XC_OnM=",
          actionPlatform: [
            "http://schema.org/DesktopWebPlatform",
            "http://schema.org/MobileWebPlatform",
          ],
        },
      },
    },
    {
      "@type": "MedicalClinic",
      name: "HELLOMED Urgent Care-Central Campus",
      url: "https://www.hello-med.com/locations/central-campus",
      telephone: "+1-734-707-1904",
      image: "https://www.hello-med.com/landing-img.webp",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday"],
          opens: "09:00",
          closes: "18:30",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Wednesday",
          opens: "08:30",
          closes: "18:30",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Thursday",
          opens: "09:00",
          closes: "14:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Friday",
          opens: "10:00",
          closes: "14:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Sunday",
          opens: "11:00",
          closes: "16:00",
        },
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "625 E Liberty St, Suite 10",
        addressLocality: "Ann Arbor",
        addressRegion: "Michigan",
        postalCode: "48104",
        addressCountry: "US",
      },
      potentialAction: {
        "@type": "ReserveAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate:
            "https://calendar.google.com/calendar/u/0/appointments/AcZssZ1ShT3cr2KENkFggsD0CDqXNIooOQLuYa5o7Xc=",
          actionPlatform: [
            "http://schema.org/DesktopWebPlatform",
            "http://schema.org/MobileWebPlatform",
          ],
        },
      },
    },
    {
      "@type": "MedicalClinic",
      name: "HELLOMED Urgent Care in Meijer",
      url: "https://www.hello-med.com/locations/meijer",
      telephone: "+1-734-255-3185",
      image: "https://www.hello-med.com/landing-img.webp",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Tuesday", "Thursday"],
          opens: "10:00",
          closes: "17:30",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Wednesday",
          opens: "10:00",
          closes: "18:30",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Friday",
          opens: "15:00",
          closes: "18:30",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Saturday",
          opens: "10:00",
          closes: "16:00",
        },
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "3145 Ann Arbor-Saline Rd Space B",
        addressLocality: "Ann Arbor",
        addressRegion: "Michigan",
        postalCode: "48103",
        addressCountry: "US",
      },
      potentialAction: {
        "@type": "ReserveAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate:
            "https://calendar.google.com/calendar/u/0/appointments/AcZssZ2R7wwx1LOxXF4t5LsMP16McAcJxCW3AX3pI4Y=",
          actionPlatform: [
            "http://schema.org/DesktopWebPlatform",
            "http://schema.org/MobileWebPlatform",
          ],
        },
      },
    },
  ],
};

export default homeStructuredData;
