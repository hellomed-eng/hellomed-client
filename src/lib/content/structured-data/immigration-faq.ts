import { immigrationFaq } from "@/lib/content/immigration-faq";

export const immigrationFaqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: immigrationFaq.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: {
      "@type": "Answer",
      text: answer,
    },
  })),
};

// Service schema for the I-693 exam. Prices must match the fee schedule on
// the page ($359 standard / $259 when insurance covers lab costs;
// vaccinations extra). Clinic names match the Google Business Profiles.
export const immigrationServiceStructuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Immigration Medical Exam (Form I-693)",
  serviceType: "Immigration medical examination by a USCIS-designated civil surgeon",
  url: "https://www.hello-med.com/immigration-medical-exam",
  description:
    "Immigration medical exam (Form I-693) in Ann Arbor, MI by a USCIS-designated civil surgeon. $359 standard, or $259 if insurance covers lab costs. Includes exam, I-693 paperwork in a sealed envelope, QuantiFERON-TB Gold, syphilis (RPR), and gonorrhea tests, vaccination record review, and chest X-ray if required. Vaccinations extra.",
  areaServed: {
    "@type": "City",
    name: "Ann Arbor",
  },
  provider: {
    "@type": "MedicalClinic",
    name: "HELLOMED Urgent Care",
    url: "https://www.hello-med.com",
  },
  availableChannel: [
    {
      "@type": "ServiceChannel",
      serviceLocation: {
        "@type": "MedicalClinic",
        name: "HELLOMED Urgent Care-North Campus",
        telephone: "+1-734-619-0777",
        address: {
          "@type": "PostalAddress",
          streetAddress: "2731 Plymouth Rd",
          addressLocality: "Ann Arbor",
          addressRegion: "MI",
          postalCode: "48105",
          addressCountry: "US",
        },
      },
    },
    {
      "@type": "ServiceChannel",
      serviceLocation: {
        "@type": "MedicalClinic",
        name: "HELLOMED Urgent Care in Meijer",
        telephone: "+1-734-255-3185",
        address: {
          "@type": "PostalAddress",
          streetAddress: "3145 Ann Arbor-Saline Rd",
          addressLocality: "Ann Arbor",
          addressRegion: "MI",
          postalCode: "48103",
          addressCountry: "US",
        },
      },
    },
  ],
  offers: [
    {
      "@type": "Offer",
      name: "Standard bundle (no insurance)",
      price: "359",
      priceCurrency: "USD",
      description:
        "Physical exam, I-693 paperwork in a sealed envelope, QuantiFERON-TB Gold, syphilis (RPR), gonorrhea urine test, vaccination record review, and chest X-ray if required. Vaccinations extra.",
    },
    {
      "@type": "Offer",
      name: "Insurance-subsidized bundle",
      price: "259",
      priceCurrency: "USD",
      description:
        "Same exam when the patient's health insurance covers the laboratory costs for the preventive TB blood test and gonorrhea urine test. Vaccinations extra.",
    },
  ],
};
