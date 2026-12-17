import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact HELLOMED Urgent Care in Ann Arbor | HELLOMED",
  description: "Contact HELLOMED walk-in urgent care in Ann Arbor, MI. Call (734) 210-1122 or email JWHS@hello-med.com. Three locations: Central Campus, North Campus, and inside Meijer.",
  alternates: { canonical: "https://www.hello-med.com/contact" },
  openGraph: {
    title: "Contact HELLOMED Urgent Care in Ann Arbor | HELLOMED",
    description: "Contact HELLOMED walk-in urgent care in Ann Arbor, MI. Call (734) 210-1122 or email JWHS@hello-med.com. Three locations: Central Campus, North Campus, and inside Meijer.",
    url: "https://www.hello-med.com/contact",
    siteName: "HELLOMED Urgent Care",
    locale: "en_US",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
