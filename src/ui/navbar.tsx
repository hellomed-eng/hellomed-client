"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import {
  urgentNavBarItems,
  primaryNavBarItems,
} from "@/lib/content/navbar-items";
import { HamburgerX } from "@/ui/hamburger-x";
import {
  DesktopMenu,
  DesktopMenuItem,
  MobileMenu,
  MobileMenuItem,
} from "@/ui/navbar-components";

// Sample redesign: radius-24 glass bar with a larger (240px desktop) logo.
// Same menu contents/links as before, including Insurance Information and
// the mobile menu; one booking CTA ("Walk-in or Book Online") plus
// Contact — no duplicate "Book Now".
export default function Navbar({ theme }: { theme: "urgent" | "primary" }) {
  const [navOpen, setNavOpen] = useState(false);
  const [active, setActive] = useState(null);

  const navItems = {
    urgent: urgentNavBarItems,
    primary: primaryNavBarItems,
  };

  return (
    <header className="sticky top-2.5 z-50 mx-2 md:mx-6 mt-2.5 rounded-[24px] border border-white/60 bg-white/80 backdrop-blur-2xl shadow-[0_8px_32px_rgba(21,60,85,0.12)] text-hmblue">
      <div className="flex items-center justify-between gap-3 px-4 py-3 md:px-6">
        <div className="flex items-center gap-4 min-w-0">
          <Link href="/" aria-label="HELLOMED home">
            <Image
              src="/logo.svg"
              width={694}
              height={142}
              unoptimized
              alt="HELLOMED logo"
              className="w-[150px] sm:w-[190px] md:w-[230px] h-auto"
              priority
            />
          </Link>
          <Link
            href={`/${theme}-care`}
            className="hidden lg:block font-semibold text-2xl capitalize tracking-tight"
          >
            {theme} care
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/make-appointment"
            className="hm-btn-primary !px-4 !py-2.5 text-sm md:text-base whitespace-nowrap"
          >
            Walk-in or Book Online
          </Link>
          <Link
            href="/contact"
            className="hm-btn-secondary !px-4 !py-2.5 text-sm md:text-base whitespace-nowrap hidden sm:inline-flex"
          >
            Contact Us
          </Link>
          <div className="md:hidden text-hmblue">
            <HamburgerX setNavOpen={setNavOpen} navOpen={navOpen} />
          </div>
        </div>
      </div>

      <div className="hidden md:block px-6 pb-1">
        <DesktopMenu setActive={setActive}>
          {navItems[theme].map((item, i) => (
            <DesktopMenuItem
              key={i}
              setActive={setActive}
              active={active}
              item={item}
              bgColor="bg-white"
            />
          ))}
          <div className="py-3">
            <div className="font-semibold lg:text-lg text-nowrap text-center mr-6 lg:mr-10">
              <Link href="/insurance-information">Insurance Information</Link>
            </div>
          </div>
          <div className="py-3">
            <div className="font-semibold lg:text-lg text-nowrap text-center mr-6 lg:mr-10">
              <Link href="/future-employee">Careers</Link>
            </div>
          </div>
        </DesktopMenu>
      </div>

      <div className="block md:hidden">
        <MobileMenu setActive={setActive} navOpen={navOpen}>
          {navItems[theme].map((item, i) => (
            <MobileMenuItem
              key={i}
              setActive={setActive}
              active={active}
              navOpen={navOpen}
              setNavOpen={setNavOpen}
              item={item}
            />
          ))}
          <Link
            href="/insurance-information"
            className="mt-1 block px-2 py-1 font-semibold rounded"
            onClick={() => setNavOpen(false)}
          >
            Insurance Information
          </Link>
          <Link
            href="/future-employee"
            className="mt-1 block px-2 py-1 font-semibold rounded"
            onClick={() => setNavOpen(false)}
          >
            Careers
          </Link>
          <Link
            href="/contact"
            className="mt-1 block px-2 py-1 font-semibold rounded sm:hidden"
            onClick={() => setNavOpen(false)}
          >
            Contact Us
          </Link>
        </MobileMenu>
      </div>
    </header>
  );
}
