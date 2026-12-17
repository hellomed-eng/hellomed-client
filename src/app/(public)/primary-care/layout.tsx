import "@/ui/globals.css";
import Navbar from "@/ui/navbar";
import Footer from "@/ui/footer";
import Breadcrumbs from "@/ui/breadcrumbs";

export default function PrimaryLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      {/* Navbar */}
      <Navbar theme="primary" />

      {/* Main Content */}
      <Breadcrumbs />
      <div>{children}</div>

      <Footer />
    </div>
  );
}
