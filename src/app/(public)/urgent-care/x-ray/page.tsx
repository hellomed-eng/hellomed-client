import { Metadata } from "next";
import Link from "next/link";
import MedicalReviewer from "@/ui/medical-reviewer";

export const metadata: Metadata = {
  title: "Urgent Care X-Ray in Ann Arbor | HELLOMED North & Meijer",
  description: "On-site X-ray at HELLOMED Urgent Care-North Campus and HELLOMED Urgent Care in Meijer in Ann Arbor. Walk-in imaging for sprains, fractures, and chest symptoms.",
  metadataBase: new URL("https://www.hello-med.com"),
  alternates: { canonical: "https://www.hello-med.com/urgent-care/x-ray" },
  openGraph: {
    title: "Urgent Care X-Ray in Ann Arbor | HELLOMED North & Meijer",
    description: "On-site X-ray at HELLOMED Urgent Care-North Campus and HELLOMED Urgent Care in Meijer in Ann Arbor. Walk-in imaging for sprains, fractures, and chest symptoms.",
    url: "https://www.hello-med.com/urgent-care/x-ray",
    type: "website",
  },
};

const faqs = [
  { q: "Where can I get an urgent care X-ray in Ann Arbor?", a: "HELLOMED Urgent Care-North Campus and HELLOMED Urgent Care in Meijer both offer on-site X-ray during walk-in hours." },
  { q: "Does HELLOMED Central Campus have X-ray?", a: "No. Central Campus does not offer on-site X-ray; use North Campus or the Meijer location for imaging." },
  { q: "Do I need an appointment for X-ray?", a: "No. Walk in during clinic hours at North Campus (Mon/Wed/Fri 9am–6pm, Tue/Thu 3–7pm) or inside Meijer, or book online." },
];

export default function Page() {
  return (
    <main className="bg-white py-14 md:py-20">
      <div className="mx-auto w-full max-w-4xl px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#AD1F23]">
          HELLOMED Urgent Care · Ann Arbor, MI
        </p>
        <h1 className="mt-4 text-4xl md:text-5xl font-semibold leading-[1.08] tracking-tight text-[#153C55]">
          Urgent Care X-Ray in Ann Arbor
        </h1>
        <MedicalReviewer pageName="Urgent Care X-Ray in Ann Arbor" pageUrl="https://www.hello-med.com/urgent-care/x-ray" />
        <p className="mt-6 text-lg leading-relaxed text-slate-700">HELLOMED offers on-site X-ray at two Ann Arbor locations: HELLOMED Urgent Care-North Campus (2731 Plymouth Rd) and HELLOMED Urgent Care in Meijer (3145 Ann Arbor-Saline Rd). Central Campus does not offer on-site X-ray.</p>
        <p className="mt-4 leading-relaxed text-slate-700">Walk in for X-ray evaluation of sprains, possible fractures, joint pain, and chest symptoms such as persistent cough. A clinician examines you first and orders imaging only when it will change your care, so you avoid an ER visit and ER pricing for minor injuries.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/make-appointment" className="rounded-full bg-[#AD1F23] px-6 py-3 font-semibold text-white">
            Walk in or Book Online
          </Link>
          <Link href="/locations" className="rounded-full border border-[#153C55]/20 px-6 py-3 font-semibold text-[#153C55]">
            Locations &amp; hours
          </Link>
        </div>
        <section className="mt-14">
          <h2 className="text-3xl font-semibold text-[#153C55]">Frequently asked questions</h2>
          <div className="mt-6 space-y-6">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="text-lg font-semibold text-[#153C55]">{f.q}</h3>
                <p className="mt-2 leading-relaxed text-slate-700">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }) }}
        />
      </div>
    </main>
  );
}
