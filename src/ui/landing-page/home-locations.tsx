"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./home-locations.module.css";
import type { LocationInfo } from "@/lib/types/locations";
import { holidayNotice } from "@/lib/holiday";
import { getLocationsInfo } from "@/apis/locations";

// Location cards exactly as the approved sample: tag, name, address, phone,
// live open-now status (America/Detroit), full-week hours table from the
// admin "Change hours" locations API, note, rating, Call / Hours & directions.

export interface HomeClinic {
  slug: string;
  name: string;
  address: string;
  phoneDisplay: string;
  phoneE164: string;
  mapUrl: string;
  appointmentUrl: string;
  hours: LocationInfo | null;
}

const META: Record<string, { tag: string; note: string; rating: string }> = {
  "central-campus": {
    tag: "Downtown · U-M Central Campus · Open Sundays",
    note: "No on-site X-ray at this location.",
    rating: "4.5 · 42 Google reviews",
  },
  "north-campus": {
    tag: "Plymouth Rd · U-M North Campus · On-Site X-Ray",
    note: "Walk-in urgent care Mon, Wed & Fri 9am–6pm, Tue & Thu 3–7pm. Immigration exams (I-693) by appointment any open day, including Tue, Thu & Sat. On-site X-ray available.",
    rating: "4.7 · 246 Google reviews",
  },
  meijer: {
    tag: "Ann Arbor–Saline Rd · Inside Meijer · Open Saturdays",
    note: "On-site X-ray available. Immigration exams (I-693) by appointment any open day, including Saturday. Pharmacy steps away, inside the same store.",
    rating: "4.9 · 29 Google reviews",
  },
};

const DAYS = [
  ["mon", "Monday"], ["tue", "Tuesday"], ["wed", "Wednesday"],
  ["thu", "Thursday"], ["fri", "Friday"], ["sat", "Saturday"], ["sun", "Sunday"],
] as const;

function fmt(value: string): string {
  return value.replace(/(\d{1,2}):(\d{2})\s*(am|pm)/gi, (_, h, m, ap) =>
    `${parseInt(h, 10)}:${m} ${ap.toUpperCase()}`).replace(/\s*-\s*/, " – ");
}
function parse(value: string): [number, number] | null {
  const m = /(\d{1,2}):(\d{2})\s*(am|pm)\s*-\s*(\d{1,2}):(\d{2})\s*(am|pm)/i.exec(value || "");
  if (!m) return null;
  const conv = (h: string, min: string, ap: string) =>
    ((parseInt(h, 10) % 12) + (ap.toLowerCase() === "pm" ? 12 : 0)) * 60 + parseInt(min, 10);
  return [conv(m[1], m[2], m[3]), conv(m[4], m[5], m[6])];
}
function compact(mins: number): string {
  const h24 = Math.floor(mins / 60), m = mins % 60;
  const ap = h24 >= 12 ? "PM" : "AM", h = h24 % 12 || 12;
  return m ? `${h}:${String(m).padStart(2, "0")} ${ap}` : `${h} ${ap}`;
}
function lunchRange(hours: LocationInfo, dayIdx: number): [number, number] | null {
  const lb = hours.lunch_break || "";
  const range = parse(lb);
  if (!range) return null;
  // e.g. "Mon - Wed 1:00 pm - 1:30 pm" only applies Mon-Wed
  const dayPart = lb.split(/\d/)[0];
  const names = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
  const found = names.filter((n) => new RegExp(n, "i").test(dayPart));
  if (found.length === 2 && dayPart.includes("-")) {
    const a = names.indexOf(found[0]), b = names.indexOf(found[1]);
    if (dayIdx < a || dayIdx > b) return null;
  } else if (found.length > 0 && !found.includes(names[dayIdx])) return null;
  return range;
}

function status(hours: LocationInfo | null, now: Date | null) {
  if (!hours || !now) return { label: "Checking hours…", note: "", tone: "closed" };
  const holiday = holidayNotice(hours, now);
  if (holiday?.state === "ongoing")
    return { label: "Closed for the holiday", note: holiday.rangeLabel, tone: "closed" };
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Detroit", weekday: "short", hour: "numeric", minute: "numeric", hour12: false,
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value || "";
  const dayIdx = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(get("weekday"));
  const mins = (parseInt(get("hour"), 10) % 24) * 60 + parseInt(get("minute"), 10);
  const today = String(hours[DAYS[dayIdx][0]] || "");
  const range = parse(today);
  const nextOpen = () => {
    for (let i = 1; i <= 7; i++) {
      const d = (dayIdx + i) % 7;
      const r = parse(String(hours[DAYS[d][0]] || ""));
      if (r) return `Opens ${compact(r[0])} ${i === 1 ? "tomorrow" : DAYS[d][1]}`;
    }
    return "";
  };
  if (/immigration/i.test(today))
    return { label: "Immigration exams only today", note: `By appointment. Walk-in care ${nextOpen().toLowerCase()}`, tone: "soon" };
  if (!range) return { label: "Closed now", note: nextOpen(), tone: "closed" };
  const lunch = lunchRange(hours, dayIdx);
  if (lunch && mins >= lunch[0] && mins < lunch[1])
    return { label: "On lunch break", note: `Reopens at ${compact(lunch[1])} · Closes ${compact(range[1])} today`, tone: "soon" };
  if (mins >= range[0] && mins < range[1])
    return { label: "Open now", note: `Walk-ins welcome${lunch ? ` · Lunch ${compact(lunch[0])}–${compact(lunch[1])}` : ""} · Closes ${compact(range[1])} today`, tone: "open" };
  if (mins < range[0]) return { label: "Closed now", note: `Opens ${compact(range[0])} today`, tone: "closed" };
  return { label: "Closed now", note: nextOpen(), tone: "closed" };
}

export default function HomeLocations({ clinics: initialClinics }: { clinics: HomeClinic[] }) {
  const [clinics, setClinics] = useState(initialClinics);
  const [now, setNow] = useState<Date | null>(null);
  // Refresh from the locations API on mount so admin "Change hours" edits
  // (including holiday closures) show immediately, not only after ISR.
  useEffect(() => {
    let cancelled = false;
    getLocationsInfo()
      .then((locations) => {
        if (cancelled || !Array.isArray(locations)) return;
        setClinics((prev) =>
          prev.map((clinic) => {
            const fresh = locations.find((l) => l.code === clinic.hours?.code);
            return fresh ? { ...clinic, hours: fresh } : clinic;
          })
        );
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(t);
  }, []);
  const todayIdx = now
    ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(
        new Intl.DateTimeFormat("en-US", { timeZone: "America/Detroit", weekday: "short" }).format(now))
    : -1;

  return (
    <div className={styles.grid}>
      {clinics.map((clinic) => {
        const meta = META[clinic.slug];
        const st = status(clinic.hours, now);
        // Server-rendered too (now ?? new Date()) so the notice is in initial HTML.
        const holiday = holidayNotice(clinic.hours, now ?? new Date());
        return (
          <article key={clinic.slug} className={styles.card}>
            <p className={styles.tag}>{meta?.tag}</p>
            <h3><Link href={`/locations/${clinic.slug}`}>{clinic.name}</Link></h3>
            <address className={styles.address}>{clinic.address}</address>
            <a href={`tel:${clinic.phoneE164}`} className={styles.phone}>{clinic.phoneDisplay}</a>
            <p className={`${styles.status} ${styles[st.tone]}`}>
              <span className={styles.dot} />{st.label}
            </p>
            {st.note ? <p className={styles.statusNote}>{st.note}</p> : null}
            {holiday ? (
              <div className={styles.holiday} role="note">
                <p className={styles.holidayTitle}>
                  {holiday.state === "ongoing"
                    ? "Closed for the holiday"
                    : "Upcoming holiday closure"}
                  {" · "}
                  {holiday.rangeLabel}
                </p>
                {holiday.message ? (
                  <p className={styles.holidayMessage}>
                    {holiday.message}
                  </p>
                ) : null}
              </div>
            ) : null}
            {clinic.hours ? (
              <table className={styles.hours}>
                <tbody>
                  {DAYS.map(([key, full], i) => (
                    <tr key={key} className={i === todayIdx ? styles.today : undefined}>
                      <th scope="row">{full}</th>
                      <td>{fmt(String(clinic.hours?.[key] || "Closed"))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : null}
            <p className={styles.note}>
              {clinic.hours?.lunch_break ? `Lunch break ${clinic.hours.lunch_break.replace(/(\d{1,2}):(\d{2})\s*(am|pm)/gi, (_, h, m, ap) => `${parseInt(h, 10)}:${m} ${ap.toUpperCase()}`)}. ` : ""}
              {meta?.note}
            </p>
            <p className={styles.rating}><span aria-hidden="true">★★★★★</span> {meta?.rating}</p>
            <div className={styles.actions}>
              <a href={`tel:${clinic.phoneE164}`} className={styles.call}>Call</a>
              <Link href={`/locations/${clinic.slug}`} className={styles.directions}>Hours &amp; directions</Link>
            </div>
            <div className={styles.mapRow}>
              <a href={clinic.appointmentUrl} target="_blank" rel="noreferrer" className={styles.book}>
                Book appointment
              </a>
              <a href={clinic.mapUrl} target="_blank" rel="noreferrer" className={styles.mapLink}>
                View on Google Maps ›
              </a>
            </div>
          </article>
        );
      })}
    </div>
  );
}
