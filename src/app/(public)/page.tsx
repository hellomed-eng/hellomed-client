import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import styles from "./page.module.css";
import { fetchLocations, matchLocation } from "@/lib/hours";
import { clinicLocations } from "@/lib/content/clinic-locations";
import { buildHomeStructuredData } from "@/lib/content/structured-data/home";
import { homeFaqStructuredData } from "@/lib/content/structured-data/home-faq";
import { homeFaq } from "@/lib/content/home-faq";
import { fetchNewsItems } from "@/lib/news";
import HomeLocations from "@/ui/landing-page/home-locations";

// Homepage rebuilt to match the approved sample landing page file exactly:
// centered hero + collage, 6 photo service cards, locations & hours cards,
// What's new (admin Manage Carousel), FAQ, navy closing panel (in footer).
// Hours come from the admin "Change hours" locations API via @/lib/hours.

// Regenerate every 5 minutes so admin "Change hours" edits (incl. holiday
// closures) reach the landing page promptly; cards also refresh on mount.
export const revalidate = 300;

export const metadata: Metadata = {
  title: "Urgent Care in Ann Arbor, MI | HELLOMED Walk-In Clinic",
  description:
    "Walk-in urgent care in Ann Arbor at three HELLOMED clinics — Central Campus, North Campus, and inside Meijer. Sick visits from $99, no appointment needed.",
  metadataBase: new URL("https://www.hello-med.com"),
  alternates: { canonical: "https://www.hello-med.com/" },
  openGraph: {
    title: "Urgent Care in Ann Arbor, MI | HELLOMED Walk-In Clinic",
    description:
      "Walk-in urgent care in Ann Arbor at three HELLOMED clinics — Central Campus, North Campus, and inside Meijer. Sick visits from $99, no appointment needed.",
    url: "https://www.hello-med.com/",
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
    title: "Urgent Care in Ann Arbor, MI | HELLOMED Walk-In Clinic",
    description:
      "Walk-in urgent care in Ann Arbor at three HELLOMED clinics — Central Campus, North Campus, and inside Meijer. Sick visits from $99, no appointment needed.",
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

const services = [
  {
    img: "/sample-urgent.svg",
    alt: "A HELLOMED clinician listening to a patient with a stethoscope in an Ann Arbor urgent care exam room",
    title: "Walk-In Urgent Care in Ann Arbor",
    copy: "Care that says hello — three HELLOMED locations. Central Campus, North Campus, and inside Meijer. No appointment needed.",
    link: "/urgent-care",
    linkText: "Urgent care in Ann Arbor ›",
  },
  {
    img: "/sample-hero.svg",
    alt: "A calm, bright HELLOMED walk-in clinic reception and waiting area in Ann Arbor",
    title: "Primary Care & Physicals in Ann Arbor",
    copy: "Everyday primary care, annual checkups, and school and sports physicals — since 2014.",
    link: "/primary-care",
    linkText: "Primary care in Ann Arbor ›",
    id: "primary-care",
  },
  {
    img: "/sample-immigration.svg",
    alt: "A passport resting on Form I-693 immigration medical exam paperwork",
    title: "Immigration Medical Exam in Ann Arbor",
    copy: "Form I-693, done right — by a USCIS-designated civil surgeon. HELLOMED completes immigration medical exams for green card applicants in Ann Arbor, including the required labs and vaccination record review.",
    price: "$359 standard · $259 with insurance",
    link: "/immigration-medical-exam",
    linkText: "Immigration medical exam in Ann Arbor ›",
    id: "immigration",
  },
  {
    img: "/sample-std.svg",
    alt: "Gloved hands holding blood sample tubes for confidential STD testing in a laboratory",
    title: "STD Testing in Ann Arbor",
    copy: "Confidential, judgment-free STD and STI testing, steps from U-M Central Campus.",
    link: "/primary-care/std-testing",
    linkText: "Walk in for STD testing ›",
  },
  {
    img: "/sample-xray.svg",
    alt: "A modern X-ray imaging room at HELLOMED North Campus in Ann Arbor",
    title: "On-Site X-Ray in Ann Arbor",
    copy: "Digital X-ray at North Campus and inside Meijer. Answers before you leave. Central Campus does not offer on-site X-ray.",
    link: "/urgent-care/imaging-services",
    linkText: "X-ray & imaging services ›",
  },
  {
    img: "/sample-telemed.svg",
    alt: "A patient at home on a telemedicine video call with a HELLOMED doctor on her laptop",
    title: "Telemedicine Visits in Michigan",
    copy: "Care from your couch. Same HELLOMED clinicians, from anywhere in Michigan.",
    link: "/urgent-care/telemedicine",
    linkText: "Telemedicine visits in Michigan ›",
  },
];

export default async function LandingPage() {
  const homeStructuredData = await buildHomeStructuredData();
  const locations = await fetchLocations();
  const newsItems = (await fetchNewsItems()).slice(0, 3);
  const clinics = clinicLocations.map((clinic) => ({
    slug: clinic.slug,
    name: clinic.name,
    address: `${clinic.streetAddress}${clinic.addressLine2 ? `, ${clinic.addressLine2}` : ""}, Ann Arbor, MI ${clinic.postalCode}`,
    phoneDisplay: clinic.phoneDisplay,
    phoneE164: clinic.phoneE164,
    mapUrl: clinic.mapUrl,
    appointmentUrl: clinic.appointmentUrl,
    hours: matchLocation(locations, clinic.hoursMatch) ?? null,
  }));

  return (
    <main className={styles.main}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqStructuredData) }}
      />

      {/* Hero — centered type + photo collage, as in the sample file */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrowRed}>
            <span className={styles.eyebrowDotRed} />
            Urgent Care Clinic · Ann Arbor, Michigan
          </p>
          <h1 className={styles.heroTitle}>
            Walk-In <span className={styles.heroAccent}>Urgent Care</span> in
            Ann Arbor
          </h1>
          <p className={styles.lede}>
            Care that says hello — three HELLOMED locations. Central Campus,
            North Campus, and inside Meijer. No appointment needed.
          </p>
          <p className={styles.ledeDetail}>
            HELLOMED is a neighborhood walk-in clinic serving Ann Arbor since
            2014 — same-day care for flu, strep throat, COVID-19, UTIs,
            sprains, and minor injuries, plus primary care, STD testing,
            on-site X-ray, telemedicine, and immigration medical exams.
          </p>
          <div className={styles.heroActions}>
            <Link href="/locations" className={styles.btnRed}>
              Find an urgent care location
            </Link>
            <a href="tel:+17342101122" className={styles.btnOutline}>
              Call (734) 210-1122
            </a>
          </div>
          <p className={styles.heroNote}>
            Serving Ann Arbor since 2014 · Walk-ins welcome · Sunday urgent
            care at Central Campus · Saturday urgent care inside Meijer
          </p>
          <div className={styles.heroVisual} aria-hidden="true">
            <figure className={styles.heroMain}>
              <Image src="/sample-urgent.svg" alt="" fill priority sizes="(max-width: 900px) 100vw, 720px" className={styles.cover} />
              <figcaption className={styles.heroCaption}>
                <span className={styles.greenDot} />
                Walk-ins welcome — no appointment needed
              </figcaption>
            </figure>
            <div className={styles.heroSide}>
              <figure className={styles.heroSideFig}>
                <Image src="/sample-hero.svg" alt="" fill sizes="(max-width: 900px) 50vw, 420px" className={styles.cover} />
              </figure>
              <figure className={styles.heroSideFig}>
                <Image src="/sample-telemed.svg" alt="" fill sizes="(max-width: 900px) 50vw, 420px" className={styles.cover} />
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className={styles.services} id="urgent-care">
        <div className={styles.wrap}>
          <p className={styles.eyebrow}><span className={styles.eyebrowDot} />Services</p>
          <h2 className={styles.h2}>HELLOMED Services in Ann Arbor</h2>
          <p className={styles.sub}>
            Urgent care, primary care, immigration exams, STD testing, X-ray,
            and telemedicine — at Central Campus, North Campus, and inside
            Meijer.
          </p>
          <div className={styles.svcGrid}>
            {services.map((s) => (
              <article key={s.title} id={s.id} className={styles.svc}>
                <div className={styles.svcPhoto}>
                  <Image src={s.img} alt={s.alt} fill loading="lazy" sizes="(max-width: 900px) 100vw, 380px" className={styles.cover} />
                </div>
                <div className={styles.svcBody}>
                  <h3>{s.title}</h3>
                  <p>{s.copy}</p>
                  {s.price ? <p className={styles.pricePill}>{s.price}</p> : null}
                  <Link href={s.link} className={styles.more}>{s.linkText}</Link>
                </div>
              </article>
            ))}
          </div>
          <p className={styles.insuranceLine}>
            Most insurance plans accepted, with self-pay rates and a Budget
            Saving Program if you are uninsured.{" "}
            <Link href="/insurance-information">Insurance Information ›</Link>
          </p>
        </div>
      </section>

      {/* Locations & hours — admin Change Hours API */}
      <section className={styles.locations} id="locations">
        <div className={styles.wrap}>
          <p className={styles.eyebrow}><span className={styles.eyebrowDot} />Locations &amp; hours</p>
          <h2 className={styles.h2}>Three Urgent Care Locations in Ann Arbor</h2>
          <p className={styles.sub}>
            Which hello is closest? Live open-now status, in Ann Arbor time. 3
            locations. 1 hello.
          </p>
          <HomeLocations clinics={clinics} />
        </div>
      </section>

      {/* What's new — admin Manage Carousel */}
      <section className={styles.news} id="whats-new">
        <div className={styles.wrap}>
          <p className={styles.eyebrow}><span className={styles.eyebrowDot} />Announcements</p>
          <h2 className={styles.h2}>What&apos;s new at HELLOMED</h2>
          <p className={styles.sub}>Updates, announcements, and community highlights.</p>
          {newsItems.length === 0 ? (
            <p className={styles.sub}>No updates published right now.</p>
          ) : (
            <div className={styles.newsGrid}>
              {newsItems.map((item, i) => (
                <article key={`${item.title}-${i}`} className={i === 0 ? styles.newsFeatured : styles.newsCard}>
                  <p className={styles.newsCat}>Announcement</p>
                  <h3>{item.title}</h3>
                  {item.description ? <p className={styles.newsSummary}>{item.description}</p> : null}
                  {item.href ? (
                    <a href={item.href} className={styles.newsLink}>Learn more ›</a>
                  ) : null}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.faq} id="faq">
        <div className={styles.wrap}>
          <p className={styles.eyebrow}><span className={styles.eyebrowDot} />Questions</p>
          <h2 className={styles.h2}>Ann Arbor Urgent Care Questions</h2>
          <div className={styles.faqList}>
            {homeFaq.map((item) => (
              <details key={item.question} className={styles.faqItem}>
                <summary>
                  {item.question}
                  <span className={styles.faqIcon} aria-hidden="true" />
                </summary>
                <p>
                  {item.answer}
                  {item.question.startsWith("What insurance") ? (
                    <> <Link href="/insurance-information">See Insurance Information</Link></>
                  ) : null}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
