import Image from "next/image";
import Link from "next/link";

// Sample redesign: left-aligned two-column white hero. Headline, paragraph,
// CTAs and photos are the existing contents, rearranged — main photo large
// with a service photo offset over it and a floating phrase badge.
export default function MainBackground() {
  return (
    <section className="bg-white overflow-hidden">
      <div className="hm-wrap mx-auto w-full max-w-7xl px-6 pt-14 pb-16 md:pt-20 md:pb-24 grid items-center gap-12 lg:grid-cols-2 lg:gap-16 text-left">
        <div className="grid justify-items-start gap-6 text-left">
          <span className="hm-pill inline-flex items-center gap-2 rounded-full border border-[#AD1F23]/25 bg-[#AD1F23]/5 px-4 py-1.5 text-sm font-semibold uppercase tracking-[0.14em] text-[#AD1F23]">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#AD1F23]" />
            Urgent Care · Ann Arbor
          </span>
          <h1 className="text-5xl md:text-7xl font-semibold leading-[1.02] tracking-tight text-[#153C55]">
            Urgent Care in Ann Arbor You Can{" "}
            <span className="text-[#AD1F23]">Trust</span>
          </h1>
          <p className="text-lg md:text-xl leading-relaxed text-[#6e6e73] max-w-xl">
            HELLOMED is an Ann Arbor urgent care clinic serving the community's urgent healthcare needs since 2014. Our team of experienced medical professionals is committed to providing comprehensive care to individuals and families. We understand how important it is to have access to quality medical care, which is why we make it our priority to provide the best possible services for our patients. Visit us today and let us be a part of your healthcare experience.
          </p>
          <div className="flex flex-wrap justify-start gap-3 pt-1">
            <Link href="/make-appointment" className="hm-btn-primary">
              Walk-in or Book Online
            </Link>
            <Link href="/contact" className="hm-btn-secondary">
              Contact Us
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:max-w-none pb-14 pl-2 sm:pl-8 lg:pb-16">
          <div
            aria-hidden="true"
            className="absolute -top-8 -right-8 h-44 w-44 rounded-full bg-[#AD1F23]/10"
          />
          <div className="relative aspect-[4/3] rounded-[32px] overflow-hidden shadow-[0_24px_56px_rgba(21,60,85,0.20)]">
            <Image
              src="/sample-urgent.svg"
              alt="Ann Arbor urgent care clinic"
              fill
              priority
              sizes="(max-width:1024px) 100vw, 640px"
              className="object-cover"
            />
          </div>
          <div className="absolute bottom-0 left-0 w-2/5 max-w-[240px] aspect-[4/3] rounded-[24px] overflow-hidden border-4 border-white shadow-[0_18px_40px_rgba(21,60,85,0.24)]">
            <Image
              src="/sample-hero.svg"
              alt="HELLOMED clinic reception and waiting area"
              fill
              sizes="(max-width:1024px) 40vw, 240px"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-1 right-3 sm:right-8 rounded-full bg-[#153C55] px-5 py-3 text-base md:text-lg font-semibold text-white shadow-[0_16px_36px_rgba(21,60,85,0.30)]">
            Care that says hello.
          </div>
        </div>
      </div>
    </section>
  );
}
