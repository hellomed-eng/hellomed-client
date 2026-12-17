import type { LocationInfo } from "@/lib/types/locations";

// Holiday closures are set in the admin "Change hours" page and served by
// the locations API (holiday_start / holiday_end / holiday_message).
// Nothing here is hardcoded: a notice shows only while the API window is
// ongoing, or starting within the next 7 days (same window the location
// pages have always used), and disappears on its own after holiday_end.
export interface HolidayNotice {
  state: "upcoming" | "ongoing";
  /** e.g. "Dec 18, 2026 – Jan 12, 2027" in America/Detroit. */
  rangeLabel: string;
  message: string;
}

const DAY_MS = 24 * 60 * 60 * 1000;

function detroitDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Detroit",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function holidayNotice(
  location: LocationInfo | null | undefined,
  now: Date
): HolidayNotice | null {
  if (!location?.holiday_start || !location?.holiday_end) return null;
  const start = new Date(location.holiday_start);
  const end = new Date(location.holiday_end);
  if (isNaN(start.getTime()) || isNaN(end.getTime()) || end <= start) return null;
  const ongoing = now >= start && now < end;
  const upcoming = now < start && start.getTime() - now.getTime() <= 7 * DAY_MS;
  if (!ongoing && !upcoming) return null;
  return {
    state: ongoing ? "ongoing" : "upcoming",
    rangeLabel: `${detroitDate(start)} – ${detroitDate(end)}`,
    message: (location.holiday_message || "").trim(),
  };
}
