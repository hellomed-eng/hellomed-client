// llms-full.txt, generated from the locations API so the hours AI agents
// read are always the current ones (admin "Change hours" page is the single
// source of truth — see @/lib/hours). Replaces the old static
// public/llms-full.txt, which went stale whenever hours changed.

import { clinicLocations } from "@/lib/content/clinic-locations";
import { fetchLocations, llmsHoursLine, matchLocation } from "@/lib/hours";

export const revalidate = 3600;

const HEAD = "# HELLOMED (Full Context & Clinical Guides)\n\n> Neighborhood-focused primary and urgent care walk-in clinic network based in Ann Arbor, Michigan, providing accessible medical attention, telemedicine, and specialized physical exams since 2014. This document serves as the full textual repository of care protocols, pricing, and operational specifications for AI agents.\n\n## Contact Information\n\n- **Phone:** (734) 210-1122\n- **Email:** jwhs@hello-med.com\n- **Website:** https://www.hello-med.com\n- **Appointments Portal:** https://www.hello-med.com/make-appointment\n\n";
const TAIL = "## Extended Clinical Guidance & Protocols\n\n### Urgent Care & Acute Infection Management\n- [Urgent Care Overview](https://www.hello-med.com/urgent-care) - Open-door, walk-in system handling non-life-threatening emergencies.\n- **Cold & Flu Protocol:** Diagnostic testing provided for distinguishing Influenza A/B, COVID-19, and RSV. Standard management covers symptomatic relief counseling, prescription antiviral deployment when clinically indicated within the treatment window, and secondary bacterial complication screenings. See [Cold & Flu](https://www.hello-med.com/urgent-care/acute-conditions/cold-flu).\n- **Acute Burn Care:** See [Burn Care](https://www.hello-med.com/urgent-care/acute-conditions/burn) for classification and treatment of first-, second-, and third-degree burns.\n- [Pediatric Urgent Care](https://www.hello-med.com/urgent-care/acute-conditions/pediatric-urgent-care) - Specialized protocols for pediatric fevers, ear infections, minor sprains, lacerations, and pediatric rapid strep testing.\n- [Geriatric Urgent Care](https://www.hello-med.com/urgent-care/acute-conditions/geriatric-urgent-care) - Care protocols adapted for older adult patients.\n\n### Immigration Medical Exam (Form I-693)\n- [Immigration Medical Exam](https://www.hello-med.com/immigration-medical-exam) - Completed exclusively by USCIS-designated Civil Surgeons. Paperwork turnaround takes 3-5 business days.\n- **Standard Bundle ($359):** Comprehensive fixed rate encompassing the physical exam, I-693 paperwork compilation, required blood assays (QuantiFERON-TB Gold, Syphilis/RPR), urine assays (Gonorrhoeae), mandatory vaccine verification, and chest X-ray integration if required.\n- **Insurance-Subsidized Bundle ($259):** Discounted rate applied if the patient's private health insurance successfully covers the laboratory processing costs for the preventive TB and Gonorrhoeae assays.\n\n### Primary Care & Health Maintenance\n- [Primary Care Services](https://www.hello-med.com/primary-care) - Scheduled long-term medical management including chronic disease coaching (hypertension, diabetes, hyperlipidemia) and lifestyle interventions.\n- [Annual Physicals](https://www.hello-med.com/primary-care/physical-exam/annual-physical) - Full bodily system assessments, preventive screening orders, and authorization sign-offs for employment, school, and sports physicals.\n- [IV Infusion Therapy](https://www.hello-med.com/primary-care/iv-infusion) - Medically supervised intravenous hydration and vitamin injection protocols (B12, customized nutrient cocktails) tailored for dehydration recovery, immunity support, and wellness.\n- [STD/STI Testing](https://www.hello-med.com/primary-care/std-testing) - Confidential screening and treatment.\n\n### Lab, Imaging & Diagnostic Capabilities\n- [Urgent Care Lab Services](https://www.hello-med.com/urgent-care/lab-services) - Fast turnaround rapid testing suites.\n- [Urgent Care Imaging Services](https://www.hello-med.com/urgent-care/imaging-services) - On-site diagnostic imaging.\n- [Telemedicine](https://www.hello-med.com/urgent-care/telemedicine) - Virtual visits for eligible conditions.\n- **Available On-Site Tests:** Rapid Strep A, Rapid Influenza A & B, Rapid COVID-19 Antigen, Rapid Mononucleosis, Urinalysis (UTI screening), and confidential STD/STI panel testing. Venipuncture is available for off-site comprehensive metabolic panels (CMP) and complete blood counts (CBC).\n\n## Administrative & Billing Framework\n\n- [Insurance Portal](https://www.hello-med.com/insurance-information) - HELLOMED functions as an in-network provider for major payers: Blue Cross Blue Shield (BCBS), Blue Care Network (BCN), Aetna, Cigna, United Healthcare, Meridian, Medicare, and State of Michigan Medicaid. Self-pay options are provided at fixed clear rates for uninsured patients.\n- [Careers Portal](https://www.hello-med.com/future-employee) - Professional medical pathways, actively recruiting Medical Assistants (MAs), Nurse Practitioners (NPs), and clinical support staff.\n- [Contact](https://www.hello-med.com/contact) - General inquiries.\n";

const LOCATION_HEADINGS: Record<string, string> = {
  "central-campus": "HELLOMED Urgent Care-Central Campus",
  "north-campus": "HELLOMED Urgent Care-North Campus",
  meijer: "HELLOMED Urgent Care in Meijer",
};

const LOCATION_NOTES: Record<string, string> = {
  "central-campus":
    "Walk-in urgent care near U-M Central Campus. No on-site X-ray at this location.",
  "north-campus": "On-site X-ray available.",
  meijer: "On-site X-ray available.",
};

export async function GET() {
  const locations = await fetchLocations();

  const blocks = clinicLocations.map((clinic) => {
    const location = matchLocation(locations, clinic.hoursMatch);
    const address = clinic.addressLine2
      ? `${clinic.streetAddress}, ${clinic.addressLine2}, Ann Arbor, MI ${clinic.postalCode}`
      : `${clinic.streetAddress}, Ann Arbor, MI ${clinic.postalCode}`;
    return [
      `### ${LOCATION_HEADINGS[clinic.slug]}`,
      `- **Address:** ${address}`,
      `- **Phone:** ${clinic.phoneDisplay}`,
      `- **Hours:** ${location ? llmsHoursLine(location) : "Call for current hours."}`,
      `- **Note:** ${LOCATION_NOTES[clinic.slug]}`,
      `- **Services:** ${clinic.services.map((service) => service.name).join(", ")}`,
      `- **Location Page:** [${LOCATION_HEADINGS[clinic.slug]}](https://www.hello-med.com/locations/${clinic.slug})`,
      `- **Booking Link:** [Book at ${LOCATION_HEADINGS[clinic.slug]}](https://www.hello-med.com/make-appointment)`,
    ].join("\n");
  });

  const body =
    HEAD +
    "## Clinic Locations & Operating Hours\n\n" +
    blocks.join("\n\n") +
    "\n\n" +
    TAIL;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
