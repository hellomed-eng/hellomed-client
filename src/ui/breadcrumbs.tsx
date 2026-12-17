"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LABELS: Record<string, string> = {
  "urgent-care": "Urgent Care",
  "primary-care": "Primary Care",
  "acute-conditions": "Acute Conditions",
  "physical-exam": "Physical Exam",
  "screening-test": "Screening Test",
  "lab-services": "Lab Services",
  "imaging-services": "Imaging Services",
  "std-testing": "STD Testing",
  "iv-infusion": "IV Infusion",
  telemedicine: "Telemedicine",
};

function label(segment: string) {
  return (
    LABELS[segment] ||
    segment
      .split("-")
      .map((w) => (w === "uti" ? "UTI" : w === "covid" ? "COVID-19" : w[0].toUpperCase() + w.slice(1)))
      .join(" ")
  );
}

// Visible breadcrumbs + BreadcrumbList structured data for service subpages.
export default function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length < 2) return null;
  const items = segments.map((segment, i) => ({
    name: label(segment),
    href: "/" + segments.slice(0, i + 1).join("/"),
  }));
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.hello-med.com" },
      ...items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 2,
        name: item.name,
        item: `https://www.hello-med.com${item.href}`,
      })),
    ],
  };
  return (
    <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-6 pt-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#6e6e73]">
        <li>
          <Link href="/" className="hover:text-hmred">Home</Link>
        </li>
        {items.map((item, i) => (
          <li key={item.href} className="flex items-center gap-1.5">
            <span aria-hidden="true">›</span>
            {i === items.length - 1 ? (
              <span aria-current="page" className="font-semibold text-hmblue">{item.name}</span>
            ) : (
              <Link href={item.href} className="hover:text-hmred">{item.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
