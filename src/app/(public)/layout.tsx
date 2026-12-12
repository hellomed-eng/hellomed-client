import GoogleAnalytics from "@/components/GoogleAnalytics";
import PublicLayoutShell from "@/ui/public-layout-shell";
import Footer from "@/ui/footer";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <GoogleAnalytics />
      <PublicLayoutShell footer={<Footer />}>{children}</PublicLayoutShell>
    </>
  );
}
