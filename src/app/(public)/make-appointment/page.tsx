import LocationsSection from "@/ui/locations-section";
import { Metadata } from "next";
import { fetchLocations } from "@/lib/hours";
import { holidayNotice } from "@/lib/holiday";

export const metadata: Metadata = {
  title: "Make an Appointment at HELLOMED",
  description:
    "HELLOMED is your trusted walk-in urgent care clinic in Ann Arbor. Make an appointment or walk-in for fast, reliable medical care.",
  metadataBase: new URL("https://hello-med.com"),
  alternates: {
    canonical: "https://www.hello-med.com/make-appointment",
  },
};

// Regenerate every 5 minutes so admin "Change hours" holiday closures
// appear/disappear here promptly, same as the homepage location cards.
export const revalidate = 300;

// Day after the closure's last day (America/Detroit), e.g. a closure
// ending Jan 12, 2027 reopens Jan 13, 2027.
function reopenLabel(holidayEnd: string): string | null {
  const end = new Date(holidayEnd);
  if (isNaN(end.getTime())) return null;
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Detroit",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(end);
  const get = (type: string) =>
    Number(parts.find((part) => part.type === type)?.value);
  const reopen = new Date(
    Date.UTC(get("year"), get("month") - 1, get("day") + 1)
  );
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(reopen);
}

export default async function MakeAppointmentPage() {
  // Holiday closures come from the admin "Change hours" locations API —
  // nothing hardcoded. A notice shows only while a closure is ongoing or
  // starting within 7 days, and disappears on its own afterwards.
  const locations = await fetchLocations();
  const now = new Date();
  const notices = locations
    .map((location) => ({
      location,
      notice: holidayNotice(location, now),
      reopen: reopenLabel(location.holiday_end),
    }))
    .filter((entry) => entry.notice !== null);

  return (
    <>
      <h1 className="text-center text-3xl font-semibold mt-10">
        Please Choose A Location / Service
      </h1>
      <div className="p-10">
        {notices.map(({ location, notice, reopen }) => (
          <div
            key={location.code}
            role="note"
            className="mb-6 rounded-[20px] border border-[#f0d9ae] bg-[#fdf0dc] p-5 text-left text-[#7a4d00]"
          >
            <p className="font-bold">
              {location.title}:{" "}
              {notice!.state === "ongoing"
                ? "Closed for the holiday"
                : "Upcoming holiday closure"}{" "}
              · {notice!.rangeLabel}
              {reopen ? `. Reopens ${reopen}.` : ""}
            </p>
            {notice!.message ? (
              <p className="mt-2 leading-relaxed">{notice!.message}</p>
            ) : null}
            <p className="mt-2 leading-relaxed">
              You can still book a future appointment below.
            </p>
          </div>
        ))}
        <LocationsSection appointmentLinks={true} />
      </div>
    </>
  );
}
