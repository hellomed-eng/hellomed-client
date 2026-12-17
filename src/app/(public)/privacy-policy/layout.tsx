import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | HELLOMED",
  description: "HELLOMED privacy policy for hello-med.com, check-in, and post-visit SMS messaging.",
  alternates: { canonical: "https://www.hello-med.com/privacy-policy" },
  openGraph: {
    title: "Privacy Policy | HELLOMED",
    description: "HELLOMED privacy policy for hello-med.com, check-in, and post-visit SMS messaging.",
    url: "https://www.hello-med.com/privacy-policy",
    siteName: "HELLOMED Urgent Care",
    locale: "en_US",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
