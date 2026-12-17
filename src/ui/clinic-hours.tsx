"use client";

import { useEffect, useState } from "react";
import { isAfter, isBefore, differenceInDays } from "date-fns";
import { toZonedTime } from "date-fns-tz";
import { getLocationsInfo } from "@/apis/locations";
import { LocationInfo } from "@/lib/types/locations";
import { formatDate } from "@/lib/features/utils";

const DAYS: { key: keyof LocationInfo; label: string }[] = [
  { key: "mon", label: "Monday" },
  { key: "tue", label: "Tuesday" },
  { key: "wed", label: "Wednesday" },
  { key: "thu", label: "Thursday" },
  { key: "fri", label: "Friday" },
  { key: "sat", label: "Saturday" },
  { key: "sun", label: "Sunday" },
];

type HolidayState = "none" | "upcoming" | "ongoing";

function getHolidayState(start: string, end: string): HolidayState {
  if (!start || !end) return "none";
  const now = toZonedTime(new Date(), "America/New_York");
  const startDate = toZonedTime(new Date(start), "America/New_York");
  const endDate = toZonedTime(new Date(end), "America/New_York");
  if (isBefore(startDate, now) && isAfter(endDate, now)) return "ongoing";
  if (isAfter(startDate, now) && differenceInDays(startDate, now) <= 7) {
    return "upcoming";
  }
  return "none";
}

function findLocation(
  locations: LocationInfo[],
  keywords: string[]
): LocationInfo | undefined {
  return locations.find((location) => {
    const haystack = `${location.code} ${location.title}`.toLowerCase();
    return keywords.some((keyword) => haystack.includes(keyword));
  });
}

interface ClinicHoursProps {
  hoursMatch: string[];
  phoneDisplay: string;
  phoneE164: string;
  /**
   * Hours fetched on the server (locations API) so the full week is in the
   * initial HTML for crawlers/AI fetchers. The client still refreshes from
   * the API on mount for same-day changes and holiday state.
   */
  initialLocation?: LocationInfo | null;
}

/**
 * Live hours for a single clinic, read from the same locations API the
 * homepage hours table and the admin "Change hours" page use.
 */
export default function ClinicHours({
  hoursMatch,
  phoneDisplay,
  phoneE164,
  initialLocation = null,
}: ClinicHoursProps) {
  const [location, setLocation] = useState<LocationInfo | null>(
    initialLocation
  );
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    initialLocation ? "ready" : "loading"
  );

  const matchKey = hoursMatch.join(",");

  useEffect(() => {
    let cancelled = false;
    getLocationsInfo()
      .then((locations) => {
        if (cancelled) return;
        const match = findLocation(locations, matchKey.split(","));
        if (match) {
          setLocation(match);
          setStatus("ready");
        } else if (!initialLocation) {
          setStatus("error");
        }
      })
      .catch(() => {
        if (!cancelled && !initialLocation) setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [matchKey]);

  if (status === "loading") {
    return <p className="text-left text-[#6e6e73]">Loading today&apos;s hours…</p>;
  }

  if (status === "error" || !location) {
    return (
      <p className="text-left leading-relaxed text-[#3a3a3c]">
        Hours are temporarily unavailable. Please call{" "}
        <a href={`tel:${phoneE164}`} className="font-semibold text-hmblue underline">
          {phoneDisplay}
        </a>{" "}
        before your visit.
      </p>
    );
  }

  if (!location.open) {
    return (
      <div className="rounded-[20px] bg-red-50 p-5 text-left text-red-800">
        <p className="font-bold">Temporarily closed</p>
        <p>Please visit one of our other clinics.</p>
      </div>
    );
  }

  const holiday = getHolidayState(location.holiday_start, location.holiday_end);
  const todayIndex = (toZonedTime(new Date(), "America/New_York").getDay() + 6) % 7;

  return (
    <div className="text-left">
      {holiday !== "none" && (
        <div className="mb-5 rounded-[20px] bg-red-50 p-5 text-left text-red-800">
          <p className="font-bold">
            {holiday === "ongoing" ? "Closed for the holiday" : "Upcoming holiday"}
          </p>
          <p>
            {formatDate(location.holiday_start, "MMM dd yyyy")} –{" "}
            {formatDate(location.holiday_end, "MMM dd yyyy")}
          </p>
          {location.holiday_message && (
            <p className="mt-2">{location.holiday_message}</p>
          )}
        </div>
      )}
      {holiday !== "ongoing" && (
        <table className="w-full text-left">
          <tbody>
            {DAYS.map(({ key, label }, index) => {
              const hours = location[key] as string;
              const isToday = index === todayIndex;
              return (
                <tr
                  key={key}
                  className={`border-b border-black/5 ${
                    isToday ? "bg-[#f5f5f7] font-bold" : ""
                  }`}
                >
                  <th scope="row" className="py-3 pl-3 pr-4 text-left font-medium text-hmblue">
                    {label}
                    {isToday && (
                      <span className="ml-2 inline-flex items-center rounded-full bg-hmred/10 px-2.5 py-0.5 align-middle text-[11px] font-semibold uppercase tracking-wide text-hmred">
                        Today
                      </span>
                    )}
                  </th>
                  <td className="py-3 pl-4 pr-3 text-right text-[#3a3a3c]">{hours || "Closed"}</td>
                </tr>
              );
            })}
            {location.lunch_break && (
              <tr>
                <th scope="row" className="py-3 pl-3 pr-4 text-left font-medium text-[#6e6e73]">
                  Lunch break
                </th>
                <td className="py-3 pl-4 pr-3 text-right text-[#6e6e73]">
                  {location.lunch_break}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}
