"use client";

import { ReactNode } from "react";
import { usePathname } from "next/navigation";
import LandingNavbar from "@/ui/landing-page/navbar";

const ROUTES_WITH_OWN_LAYOUT = ["/primary-care", "/urgent-care"];

export default function PublicLayoutShell({
  children,
  footer,
}: {
  children: ReactNode;
  // Server-rendered {footer} passed from the layout: Footer is an async
  // server component (live hours), so this client shell can't import it.
  footer: ReactNode;
}) {
  const pathname = usePathname();
  const shouldHideShell = ROUTES_WITH_OWN_LAYOUT.some((route) =>
    pathname.startsWith(route)
  );

  if (shouldHideShell) {
    return <>{children}</>;
  }

  return (
    <>
      <LandingNavbar />
      {children}
      {footer}
    </>
  );
}
