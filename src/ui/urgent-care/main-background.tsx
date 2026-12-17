import Image from "next/image";
import Link from "next/link";

// Clean white hero (approved sample): no background image, photo as a
// rounded card below the headline. Contents unchanged.
export default function MainBackground() {
  return (
    <section className="bg-white px-6 pt-14 pb-10 md:pt-20">
      <div className="max-w-5xl mx-auto text-center grid justify-items-center gap-6">
        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">Urgent Care in Ann Arbor You Can Trust</h1>
        <p className="text-lg md:text-2xl leading-relaxed text-[#6e6e73] max-w-4xl">HELLOMED is an Ann Arbor urgent care clinic serving the community's urgent healthcare needs since 2014. Our team of experienced medical professionals is committed to providing comprehensive care to individuals and families. We understand how important it is to have access to quality medical care, which is why we make it our priority to provide the best possible services for our patients. Visit us today and let us be a part of your healthcare experience.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/make-appointment" className="hm-btn-primary">WALK-IN OR BOOK ONLINE</Link>
          <Link href="/contact" className="hm-btn-secondary">CONTACT US</Link>
        </div>
        <div className="relative w-full max-w-5xl aspect-[16/7] rounded-[28px] overflow-hidden shadow-[0_18px_48px_rgba(21,60,85,0.16)]">
          <Image src="/urgent-main-bg.jpg" alt="Ann Arbor urgent care clinic" fill priority sizes="(max-width:1024px) 100vw, 1024px" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
