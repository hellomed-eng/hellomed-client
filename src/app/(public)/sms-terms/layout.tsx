import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SMS Terms & Conditions | HELLOMED",
  description: "Terms and conditions for the HELLOMED post-visit SMS text messaging program.",
  alternates: { canonical: "https://www.hello-med.com/sms-terms" },
  openGraph: {
    title: "SMS Terms & Conditions | HELLOMED",
    description: "Terms and conditions for the HELLOMED post-visit SMS text messaging program.",
    url: "https://www.hello-med.com/sms-terms",
    siteName: "HELLOMED Urgent Care",
    locale: "en_US",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
