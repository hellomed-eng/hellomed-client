"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Mobile sticky bottom bar. Hidden on the check-in forms, where it
// overlaps form fields while patients type (owner screenshot Dec 31, 2026).
const HIDDEN_ON = ["/check-in", "/check-in/returning"];

export default function MobileCallBar() {
  const pathname = usePathname();
  if (HIDDEN_ON.includes(pathname)) {
    return null;
  }
  return (
    <div className="hm-callbar">
      <Link href="/make-appointment" className="hm-callbar-book">
        Walk-in or Book Online
      </Link>
      <Link href="/locations" className="hm-callbar-locations">
        Locations
      </Link>
    </div>
  );
}
