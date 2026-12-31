import { Metadata } from "next";
import Link from "next/link";
import MedicalReviewer from "@/ui/medical-reviewer";

export const metadata: Metadata = {
  title: "Ear Wax Removal in Ann Arbor | HELLOMED Urgent Care",
  description: "Walk-in ear wax removal in Ann Arbor at all three HELLOMED locations — Central Campus, North Campus, and inside Meijer. No appointment needed.",
  metadataBase: new URL("https://www.hello-med.com"),
  alternates: { canonical: "https://www.hello-med.com/urgent-care/ear-wax-removal" },
  openGraph: {
    title: "Ear Wax Removal in Ann Arbor | HELLOMED Urgent Care",
    description: "Walk-in ear wax removal in Ann Arbor at all three HELLOMED locations — Central Campus, North Campus, and inside Meijer. No appointment needed.",
    url: "https://www.hello-med.com/urgent-care/ear-wax-removal",
    type: "website",
  },
};

const faqs = [
  { q: "Where can I get ear wax removed in Ann Arbor?", a: "At any HELLOMED location: Central Campus (625 E Liberty St), North Campus (2731 Plymouth Rd), or inside Meijer (3145 Ann Arbor-Saline Rd). Walk-ins are welcome during clinic hours." },
  { q: "Do I need an appointment for ear wax removal?", a: "No. Walk in during clinic hours, or book online if you prefer a set time." },
  { q: "Is ear wax removal covered by insurance?", a: "HELLOMED accepts most major insurance plans. Coverage depends on your plan; call (734) 210-1122 or check our Insurance Information page before your visit." },
];

export default function Page() {
  return (
    <main className="bg-white py-14 md:py-20">
      <div className="mx-auto w-full max-w-4xl px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#AD1F23]">
          HELLOMED Urgent Care · Ann Arbor, MI
        </p>
        <h1 className="mt-4 text-4xl md:text-5xl font-semibold leading-[1.08] tracking-tight text-[#153C55]">
          Ear Wax Removal in Ann Arbor
        </h1>
        <MedicalReviewer pageName="Ear Wax Removal in Ann Arbor" pageUrl="https://www.hello-med.com/urgent-care/ear-wax-removal" />
        <p className="mt-6 text-lg leading-relaxed text-slate-700">HELLOMED offers gentle ear wax removal for clogged or blocked ears at all three Ann Arbor locations: HELLOMED Urgent Care-Central Campus, HELLOMED Urgent Care-North Campus, and HELLOMED Urgent Care in Meijer. Walk in during clinic hours or book online — no referral needed.</p>
        <p className="mt-4 leading-relaxed text-slate-700">Ear wax buildup can cause muffled hearing, ear fullness, ringing, itching, or ear pain. A clinician examines your ear first, then removes wax safely in the clinic. If your symptoms are from an ear infection instead, we can diagnose and treat that during the same visit.</p>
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
