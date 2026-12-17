import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import styles from "./page.module.css";
import HoursTable from "@/ui/hours-table";
import { fetchLocations } from "@/lib/hours";
import LocationsSection from "@/ui/locations-section";
import Carousel from "@/ui/landing-page/carousel";
import ReviewsGrid from "@/ui/reviews-grid";
import { buildHomeStructuredData } from "@/lib/content/structured-data/home";
import { homeFaqStructuredData } from "@/lib/content/structured-data/home-faq";
import HomeFaqSection from "@/ui/landing-page/home-faq-section";
import { fetchNewsItems } from "@/lib/news";

export const metadata: Metadata = {
  title: "Urgent Care in Ann Arbor, MI | HELLOMED",
  description:
    "Looking for the best urgent care in Ann Arbor? HelloMed offers fast, affordable healthcare solutions at our walk-in clinics on Meijer Ann Arbor-Saline Rd & Plymouth Rd & Liberty St. Walk-ins welcome.",
  metadataBase: new URL("https://www.hello-med.com"),
  alternates: {
    canonical: "https://www.hello-med.com",
  },
  openGraph: {
    title: "Best Urgent Care Inside Meijer Ann Arbor-Saline Rd | HELLOMED",
    description:
      "Looking for the best urgent care in Ann Arbor? HelloMed offers fast, affordable healthcare solutions at our walk-in clinics on Plymouth Rd & Meijer Ann Arbor-Saline Rd. Walk-ins welcome.",
    url: "https://www.hello-med.com",
    siteName: "HELLOMED Urgent Care",
    images: [
      {
        url: "https://www.hello-med.com/landing-img.webp",
        width: 1200,
        height: 630,
        alt: "HELLOMED Urgent Care Clinic",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Urgent Care Inside Meijer Ann Arbor-Saline Rd | HELLOMED",
    description:
      "Looking for the best urgent care in Ann Arbor? HelloMed offers fast, affordable healthcare solutions.",
    images: ["https://www.hello-med.com/landing-img.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default async function LandingPage() {
  const homeStructuredData = await buildHomeStructuredData();
  const locations = await fetchLocations();
  const newsItems = await fetchNewsItems();
  return (
    <main className={styles.main}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeFaqStructuredData),
        }}
      />

      {/* Hero — left-aligned two-column approved-sample layout */}
      <section className={styles.hero} id="about">
        <div className={`hm-wrap ${styles.heroInner}`}>
          <div className={styles.heroContent}>
            <p className="hm-pill">Urgent Care Clinic Ann Arbor</p>
            <h1 className={styles.heroTitle}>
              Walk-In <span className={styles.heroAccent}>Urgent Care</span>{" "}
              in Ann Arbor
            </h1>
            <p className={styles.heroPhrase}>Care that says hello.</p>
            <p className={styles.heroSubtitle}>
              HELLOMED Walk-in Clinic is a neighborhood-focused clinic dedicated
              to providing medical care in an accessible and convenient way. We
              are here to serve the urgent healthcare needs of the Ann Arbor
              community and have been doing so since 2014.
            </p>
            <div className={styles.heroActions}>
              <Link href="/make-appointment" className={styles.primaryButton}>
                Walk-in or Book Online
              </Link>
              <Link href="/contact" className={styles.secondaryButton}>
                Contact Us
              </Link>
            </div>
            <nav className={styles.heroTextLinks} aria-label="Explore HELLOMED">
              <a href="tel:+17342101122">Call (734) 210-1122</a>
              <Link href="/urgent-care">Explore urgent care</Link>
              <Link href="/primary-care">Explore primary care</Link>
              <Link href="/immigration-medical-exam">
                Immigration Medical Exam
              </Link>
              <Link href="/insurance-information">Insurance Information</Link>
            </nav>
          </div>

          <div className={styles.heroCollage} aria-label="Inside HELLOMED">
            <div className={styles.collageMain}>
              <Image
                src="/sample-urgent.svg"
                alt="A HELLOMED clinician listening to a patient with a stethoscope in an Ann Arbor urgent care clinic"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className={styles.heroImage}
              />
            </div>
            <div className={`${styles.collageSmall} ${styles.collageImmigration}`}>
              <Image
                src="/sample-hero.svg"
                alt="A calm, bright HELLOMED walk-in clinic reception and waiting area in Ann Arbor"
                fill
                sizes="(max-width: 1024px) 45vw, 22vw"
                className={styles.heroImage}
              />
            </div>
            <div className={`${styles.collageSmall} ${styles.collageTelemedicine}`}>
              <Image
                src="/sample-telemed.svg"
                alt="A patient at home on a telemedicine video call with a HELLOMED doctor"
                fill
                sizes="(max-width: 1024px) 45vw, 22vw"
                className={styles.heroImage}
              />
            </div>
            <p className={styles.collageBadge}>3 locations. 1 hello.</p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className={styles.section} id="services">
        <div className="hm-wrap">
          <div className="hm-section-head">
            <p className="hm-pill">Care that fits your schedule</p>
            <h2 className="hm-section-title">Walk-In Clinic Ann Arbor</h2>
            <p className="hm-section-sub">
              We blend quick access with thoughtful care, so you can get back to
              your day confidently.
            </p>
          </div>
          <div className={styles.featureGrid}>
            <article className={`hm-card ${styles.featureCard}`}>
              <h3>Fast, friendly visits</h3>
              <p>
                Same-day walk-ins and appointments with a team that takes time
                to listen.
              </p>
            </article>
            <article className={`hm-card ${styles.featureCard}`}>
              <h3>Primary &amp; urgent care</h3>
              <p>
                From annual checkups to unexpected injuries, we are here when
                you need us most.
              </p>
            </article>
            <article className={`hm-card ${styles.featureCard}`}>
              <h3>Convenient locations</h3>
              <p>
                Three community clinics across Ann Arbor, easy parking, and
                walk-ins welcome with no appointment needed.
              </p>
            </article>
            <article className={`hm-card ${styles.featureCard} ${styles.serviceCard}`}>
              <p className={styles.cardKicker}>Urgent care</p>
              <h3>Walk in. Feel better.</h3>
              <p>Same-day care for illness, injury, labs, and more.</p>
              <Link href="/urgent-care" className={styles.cardLink}>
                Explore urgent care &rarr;
              </Link>
            </article>
            <article className={`hm-card ${styles.featureCard} ${styles.serviceCard}`}>
              <p className={styles.cardKicker}>Primary care</p>
              <h3>Your everyday doctor</h3>
              <p>Checkups, physicals, and ongoing care for the whole family.</p>
              <Link href="/primary-care" className={styles.cardLink}>
                Explore primary care &rarr;
              </Link>
            </article>
            <article className={`hm-card ${styles.featureCard} ${styles.serviceCard} ${styles.highlightCard}`}>
              <p className={styles.cardKicker}>Immigration medical exam</p>
              <h3>Form I-693, done right</h3>
              <p>
                USCIS immigration medical exams for <strong>$359</strong>, or{" "}
                <strong>$259</strong> with insurance.
              </p>
              <Link href="/immigration-medical-exam" className={styles.cardLink}>
                Immigration Medical Exam &rarr;
              </Link>
            </article>
            <article className={`hm-card ${styles.featureCard} ${styles.serviceCard}`}>
              <p className={styles.cardKicker}>Telemedicine</p>
              <h3>Care from your couch</h3>
              <p>See a HELLOMED provider by secure video, from anywhere.</p>
              <Link href="/urgent-care/telemedicine" className={styles.cardLink}>
                Telemedicine &rarr;
              </Link>
            </article>
            <article className={`hm-card ${styles.featureCard} ${styles.serviceCard}`}>
              <p className={styles.cardKicker}>Insurance</p>
              <h3>Coverage, made clear</h3>
              <p>See the plans we accept before you come in.</p>
              <Link href="/insurance-information" className={styles.cardLink}>
                Insurance Information &rarr;
              </Link>
            </article>
            <article className={`hm-card ${styles.featureCard} ${styles.serviceCard}`}>
              <p className={styles.cardKicker}>Locations</p>
              <h3>3 locations. 1 hello.</h3>
              <p>Central Campus, North Campus, and inside Meijer.</p>
              <Link href="/locations" className={styles.cardLink}>
                Locations &rarr;
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className={styles.sectionAlt} id="reviews">
        <div className="hm-wrap">
          <div className="hm-section-head">
            <p className="hm-pill">What patients say</p>
            <h2 className="hm-section-title">
              Trusted by the Ann Arbor Community
            </h2>
          </div>
          <ReviewsGrid />
        </div>
      </section>

      {/* What's new */}
      <section className={`${styles.section} ${styles.carouselSection}`}>
        <div className="hm-wrap">
          <div className="hm-section-head">
            <p className="hm-pill">News &amp; updates</p>
            <h2 className="hm-section-title">What&apos;s new at HELLOMED</h2>
            <p className="hm-section-sub">
              Updates, announcements, and community highlights.
            </p>
          </div>
          <div className={styles.carouselFrame}>
            <Carousel items={newsItems} />
          </div>
        </div>
      </section>

      {/* Clinic Hours */}
      <section className={styles.sectionAlt} id="hours">
        <div className="hm-wrap">
          <div className="hm-section-head">
            <p className="hm-pill">When we&apos;re open</p>
            <h2 className="hm-section-title">Clinic Hours</h2>
            <p className="hm-section-sub">
              All three clinics, full week — updated from our admin dashboard.
            </p>
          </div>
          <div className={styles.hoursPanel}>
            <HoursTable initialLocations={locations} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.section} id="faq">
        <div className="hm-wrap">
          <div className="hm-section-head">
            <p className="hm-pill">Questions</p>
            <h2 className="hm-section-title">Frequently Asked Questions</h2>
          </div>
          <HomeFaqSection />
        </div>
      </section>

      {/* Locations */}
      <section
        className={`${styles.sectionAlt} ${styles.sectionTightBottom}`}
        id="locations"
      >
        <div className="hm-wrap">
          <div className="hm-section-head">
            <p className="hm-pill">Find us</p>
            <h2 className="hm-section-title">Locations</h2>
            <p className="hm-section-sub">
              Choose the clinic that works best for you. Appointments are
              available at all three locations.
            </p>
          </div>
          <LocationsSection appointmentLinks />
        </div>
      </section>
    </main>
  );
}
