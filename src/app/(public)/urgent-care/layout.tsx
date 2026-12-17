import "@/ui/globals.css";
import Navbar from "@/ui/navbar";
import Footer from "@/ui/footer";
import Breadcrumbs from "@/ui/breadcrumbs";

export default function UrgentLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="">
      {/* Navbar */}
      <Navbar theme="urgent" />

      {/* Main Content */}
      <Breadcrumbs />
      <div>{children}</div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
