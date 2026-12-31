import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Urgent Care Open Sunday & Saturday in Ann Arbor | HELLOMED",
  description: "HELLOMED urgent care open Sunday at Central Campus (11am-4pm) and Saturday inside Meijer (10am-4pm) in Ann Arbor. Walk-ins welcome.",
  metadataBase: new URL("https://www.hello-med.com"),
  alternates: { canonical: "https://www.hello-med.com/urgent-care/weekend-hours" },
  openGraph: {
    title: "Urgent Care Open Sunday & Saturday in Ann Arbor | HELLOMED",
    description: "HELLOMED urgent care open Sunday at Central Campus (11am-4pm) and Saturday inside Meijer (10am-4pm) in Ann Arbor. Walk-ins welcome.",
    url: "https://www.hello-med.com/urgent-care/weekend-hours",
    type: "website",
  },
};

const faqs = [
  { q: "Which urgent care is open Sunday in Ann Arbor?", a: "HELLOMED Urgent Care-Central Campus at 625 E Liberty St is open Sundays 11:00 am-4:00 pm for walk-in urgent care." },
  { q: "Which HELLOMED location is open Saturday?", a: "HELLOMED Urgent Care in Meijer at 3145 Ann Arbor-Saline Rd is open Saturdays 10:00 am-4:00 pm. North Campus and the Meijer location both offer immigration medical exams by appointment any open day, including Saturdays." },
  { q: "Do I need an appointment on weekends?", a: "No. Walk in during weekend hours, or book online to reserve a time." },
];

export default function Page() {
  return (
    <main className="bg-white py-14 md:py-20">
      <div className="mx-auto w-full max-w-4xl px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#AD1F23]">
          HELLOMED Urgent Care · Ann Arbor, MI
        </p>
        <h1 className="mt-4 text-4xl md:text-5xl font-semibold leading-[1.08] tracking-tight text-[#153C55]">
          Urgent Care Open on Weekends in Ann Arbor
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-slate-700">Need urgent care on a Sunday or Saturday in Ann Arbor? HELLOMED Urgent Care-Central Campus is open Sundays 11:00 am-4:00 pm, and HELLOMED Urgent Care in Meijer is open Saturdays 10:00 am-4:00 pm. Walk-ins are welcome; no appointment needed.</p>
        <p className="mt-4 leading-relaxed text-slate-700">Weekend visits cover sick visits, strep and flu testing, UTI, pink eye, minor cuts, rashes, and more. Sick visits start at $99 for self-pay patients, and most major insurance is accepted. Hours can change on holidays — check the location page or call (734) 210-1122 before you come.</p>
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
