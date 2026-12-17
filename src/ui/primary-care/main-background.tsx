import Image from "next/image";
import Link from "next/link";

// Clean white hero (approved sample): no background image, photo as a
// rounded card below the headline. Contents unchanged.
export default function MainBackground() {
  return (
    <section className="bg-white px-6 pt-14 pb-10 md:pt-20">
      <div className="max-w-5xl mx-auto text-center grid justify-items-center gap-6">
        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">Personalized, Preventive, and Continuous Care.</h1>
        <p className="text-lg md:text-2xl leading-relaxed text-[#6e6e73] max-w-4xl">At our clinic, we believe in building long-term relationships with our patients to support their overall health and wellness. Since 2014, we have proudly served the Ann Arbor community with a focus on preventive care, chronic disease management, and comprehensive health services for all stages of life. Our dedicated team of medical professionals is here to help you achieve your health goals and provide the guidance you need to stay well. Schedule your visit today and experience healthcare designed for you and your family.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/make-appointment" className="hm-btn-primary">WALK-IN OR BOOK ONLINE</Link>
          <Link href="/contact" className="hm-btn-secondary">CONTACT US</Link>
        </div>
        <div className="relative w-full max-w-5xl aspect-[16/7] rounded-[28px] overflow-hidden shadow-[0_18px_48px_rgba(21,60,85,0.16)]">
          <Image src="/primary-main-bg.jpg" alt="HELLOMED primary care clinic in Ann Arbor" fill priority sizes="(max-width:1024px) 100vw, 1024px" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
