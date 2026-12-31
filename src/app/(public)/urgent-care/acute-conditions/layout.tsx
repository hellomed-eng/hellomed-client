import "@/ui/globals.css";
import Link from "next/link";

export default function AcuteConditionsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="bg-[#f5f5f7]">
      <div className="sm:py-10">{children}</div>
      {/* Shared visit block: price, locations, hours link on every condition page */}
      <section className="mx-auto w-full max-w-4xl px-6 pb-16">
        <div className="rounded-[28px] bg-white p-8">
          <h2 className="text-2xl font-semibold text-[#153C55]">
            Get treated today in Ann Arbor
          </h2>
          <p className="mt-3 leading-relaxed text-slate-700">
            Walk in at HELLOMED Urgent Care-Central Campus (625 E Liberty St,
            open Sundays 11am–4pm), HELLOMED Urgent Care-North Campus (2731
            Plymouth Rd, walk-in Mon/Wed/Fri 9am–6pm, Tue/Thu 3–7pm), or HELLOMED Urgent Care in
            Meijer (3145 Ann Arbor-Saline Rd, open Saturdays 10am–4pm). Sick
            visits start at $99 for self-pay patients; most major insurance
            is accepted. On-site X-ray is available at North Campus and
            inside Meijer. No appointment needed — walk in or book online.
          </p>
          <div className="mt-5 flex flex-wrap gap-3 font-semibold text-[#153C55]">
            <Link href="/make-appointment" className="underline">Walk in or Book Online</Link>
            <Link href="/locations" className="underline">Locations &amp; hours</Link>
            <Link href="/urgent-care" className="underline">Urgent care in Ann Arbor</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
