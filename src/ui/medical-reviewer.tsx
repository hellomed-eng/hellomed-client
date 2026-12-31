import React from "react";

// Single source for the clinician reviewer shown on medical pages.
// Display name confirmed by the owner Dec 31, 2026: "Dr Lee, MD".
export const MEDICAL_REVIEWER_NAME = "Dr Lee, MD";
export const MEDICAL_REVIEW_DATE = "2026-12-31";
export const MEDICAL_REVIEW_DATE_LABEL = "December 31, 2026";

export function medicalWebPageSchema(name: string, url?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name,
    ...(url ? { url } : {}),
    lastReviewed: MEDICAL_REVIEW_DATE,
    reviewedBy: {
      "@type": "Person",
      name: MEDICAL_REVIEWER_NAME,
      jobTitle: "Physician",
      worksFor: {
        "@type": "MedicalClinic",
        name: "HELLOMED",
        url: "https://www.hello-med.com",
      },
    },
  };
}

export default function MedicalReviewer({
  pageName,
  pageUrl,
}: {
  pageName: string;
  pageUrl?: string;
}) {
  return (
    <>
      <p className="mt-4 text-sm text-[#6e6e73]">
        Medically reviewed by {MEDICAL_REVIEWER_NAME} · Last reviewed{" "}
        <time dateTime={MEDICAL_REVIEW_DATE}>{MEDICAL_REVIEW_DATE_LABEL}</time>
      </p>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(medicalWebPageSchema(pageName, pageUrl)),
        }}
      />
    </>
  );
}
