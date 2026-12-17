import Image from "next/image";
import Link from "next/link";

const primaryServices = [
  {
    name: "Physical Exam",
    src: "/primary-service-0.jpg",
    href: "/primary-care/physical-exam/annual-physical",
  },
  {
    name: "STD Testing",
    src: "/primary-service-1.jpg",
    href: "/primary-care/std-testing",
  },
  {
    name: "Screening Test",
    src: "/primary-service-2.jpg",
    href: "/primary-care/screening-test/depression-screening",
  },
  {
    name: "Lab Services",
    src: "/primary-service-3.jpg",
    href: "/primary-care/lab-services",
  },
  {
    name: "Imaging Services",
    src: "/primary-service-4.jpg",
    href: "/primary-care/imaging-services",
  },
  {
    name: "IV Infusion",
    src: "/primary-service-5.jpg",
    href: "/primary-care/iv-infusion",
  },
];

// Sample redesign: left-aligned pill header; white cards with the photo on
// top (rounded-28) and the service name below it, left-aligned — no dark
// overlay, no centered text. Names, hrefs and images unchanged.
export default function PrimaryServicesSection() {
  return (
    <section className="bg-[#f5f5f7] py-14 md:py-20">
      <div className="hm-wrap mx-auto w-full max-w-7xl px-6 text-left">
        <span className="hm-pill inline-flex items-center gap-2 rounded-full border border-[#AD1F23]/25 bg-white px-4 py-1.5 text-sm font-semibold uppercase tracking-[0.14em] text-[#AD1F23]">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#AD1F23]" />
          Services
        </span>
        <h2 className="hm-section-title mt-4 text-left text-4xl md:text-5xl font-semibold leading-[1.08] tracking-tight text-[#153C55]">
          Providing Quality Healthcare
        </h2>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {primaryServices.map(({ name, src, href }) => (
            <Link
              key={name}
              href={href}
              className="group block rounded-[28px] bg-white p-3 shadow-[0_4px_24px_rgba(21,60,85,0.10)] transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(21,60,85,0.16)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
                <Image
                  src={src}
                  alt={name}
                  fill
                  sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 400px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="px-3 pt-5 pb-3 text-left">
                <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-[#153C55]">
                  {name}
                </h3>
                <span className="mt-2 inline-flex items-center gap-1.5 font-semibold text-[#AD1F23]">
                  Explore
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
