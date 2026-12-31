// Single source of truth for clinic hours on the website.
//
// Hours are managed in the admin "Change hours" page and served by the
// locations API. Everything that prints hours — footer, homepage schema,
// llms-full.txt — reads them from here on the server, so editing hours in
// admin updates the whole site (within the revalidate window) with no code
// change or deploy. Google Business Profiles are separate and still need
// their own edit.

import { LocationInfo } from "@/lib/types/locations";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://hellomed-api.com/api/v1/";

const DAYS: { key: keyof LocationInfo; full: string; short: string }[] = [
  { key: "mon", full: "Monday", short: "Mon" },
  { key: "tue", full: "Tuesday", short: "Tue" },
  { key: "wed", full: "Wednesday", short: "Wed" },
  { key: "thu", full: "Thursday", short: "Thu" },
  { key: "fri", full: "Friday", short: "Fri" },
  { key: "sat", full: "Saturday", short: "Sat" },
  { key: "sun", full: "Sunday", short: "Sun" },
];

// Last known-good hours (January 2027 schedule, confirmed Dec 31, 2026). Used only if the API is unreachable,
// so the footer/schema/llms-full never render empty.
const FALLBACK_LOCATIONS: LocationInfo[] = [
  {
    code: "HELLOMED_Central",
    title: "HELLOMED Urgent Care-Central Campus",
    address: "625 E Liberty St, suite 10, Ann Arbor",
    mon: "9:00 am - 6:30 pm",
    tue: "9:00 am - 6:30 pm",
    wed: "9:00 am - 6:30 pm",
    thu: "9:00 am - 6:30 pm",
    fri: "9:00 am - 3:00 pm",
    sat: "Closed",
    sun: "11:00 am - 4:00 pm",
    lunch_break: "Mon - Fri 1:00 pm - 1:30 pm",
    holiday_start: "",
    holiday_end: "",
    holiday_message: "",
    open: true,
  },
  {
    code: "HELLOMED_North",
    title: "HELLOMED Urgent Care-North Campus",
    address: "2731 Plymouth Rd, Ann Arbor",
    mon: "9:00 am - 6:00 pm",
    tue: "3:00 pm - 7:00 pm",
    wed: "9:00 am - 6:00 pm",
    thu: "3:00 pm - 7:00 pm",
    fri: "9:00 am - 6:00 pm",
    sat: "Immigration medical exam only",
    sun: "Closed",
    lunch_break: "Mon, Wed, Fri 1:00 pm - 1:30 pm",
    holiday_start: "",
    holiday_end: "",
    holiday_message: "",
    open: true,
  },
  {
    code: "HELLOMED_South",
    title: "HELLOMED Urgent Care in Meijer",
    address: "3145 Ann Arbor-Saline Rd, Ann Arbor, MI 48103",
    mon: "10:00 am - 6:30 pm",
    tue: "10:00 am - 2:00 pm",
    wed: "10:00 am - 6:30 pm",
    thu: "10:00 am - 2:00 pm",
    fri: "10:00 am - 6:30 pm",
    sat: "10:00 am - 4:00 pm",
    sun: "Closed",
    lunch_break: "Mon, Wed, Fri 1:30 pm - 2:00 pm",
    holiday_start: "",
    holiday_end: "",
    holiday_message: "",
    open: true,
  },
];

export async function fetchLocations(): Promise<LocationInfo[]> {
  try {
    const response = await fetch(`${API_BASE_URL}locations/`, {
      next: { revalidate: 300 },
    });
    if (!response.ok) return FALLBACK_LOCATIONS;
    const data = (await response.json()) as LocationInfo[];
    return Array.isArray(data) && data.length > 0 ? data : FALLBACK_LOCATIONS;
  } catch {
    return FALLBACK_LOCATIONS;
  }
}

export function matchLocation(
  locations: LocationInfo[],
  keywords: string[]
): LocationInfo | undefined {
  return locations.find((location) => {
    const haystack = `${location.code} ${location.title}`.toLowerCase();
    return keywords.some((keyword) => haystack.includes(keyword));
  });
}

interface TimeRange {
  opens: string; // "HH:MM" 24h
  closes: string;
}

export function parseRange(value: string): TimeRange | null {
  const match =
    /(\d{1,2}):(\d{2})\s*(am|pm)\s*-\s*(\d{1,2}):(\d{2})\s*(am|pm)/i.exec(
      value || ""
    );
  if (!match) return null;
  const convert = (hour: string, minute: string, meridiem: string) => {
    let h = parseInt(hour, 10) % 12;
    if (meridiem.toLowerCase() === "pm") h += 12;
    return `${String(h).padStart(2, "0")}:${minute}`;
  };
  return {
    opens: convert(match[1], match[2], match[3]),
    closes: convert(match[4], match[5], match[6]),
  };
}

interface DayGroup {
  value: string;
  days: { full: string; short: string }[];
}

function groupDays(location: LocationInfo): DayGroup[] {
  const map = new Map<string, DayGroup>();
  for (const day of DAYS) {
    const raw = String(location[day.key] || "").trim();
    // "Immigration medical exam" and "... only" are the same schedule.
    const key = raw.toLowerCase().replace(/\s+only$/, "");
    if (!map.has(key)) map.set(key, { value: raw, days: [] });
    map.get(key)!.days.push({ full: day.full, short: day.short });
  }
  return [...map.values()];
}

function compactTime(time: string): string {
  const [h, m] = time.split(":").map(Number);
  const meridiem = h >= 12 ? "pm" : "am";
  const hour = h % 12 || 12;
  return m ? `${hour}:${String(m).padStart(2, "0")}${meridiem}` : `${hour}${meridiem}`;
}

function longTime(time: string): string {
  const [h, m] = time.split(":").map(Number);
  const meridiem = h >= 12 ? "PM" : "AM";
  const hour = h % 12 || 12;
  return `${hour}:${String(m).padStart(2, "0")} ${meridiem}`;
}

/** Compact footer line, e.g. "Mon, Tue 9am-6:30pm. Closed Saturday." */
export function footerHoursSummary(location: LocationInfo): string {
  const groups = groupDays(location);
  const parts: string[] = [];
  for (const group of groups) {
    const range = parseRange(group.value);
    if (range) {
      parts.push(
        `${group.days.map((d) => d.short).join(", ")} ${compactTime(range.opens)}-${compactTime(range.closes)}`
      );
    }
  }
  for (const group of groups) {
    if (/immigration/i.test(group.value)) {
      parts.push(
        `${group.days.map((d) => d.short).join(", ")} immigration exams by appointment`
      );
    }
  }
  for (const group of groups) {
    if (/^closed$/i.test(group.value)) {
      parts.push(`Closed ${group.days.map((d) => d.full).join(", ")}`);
    }
  }
  return parts.join(". ") + ".";
}

/** Full sentence for llms-full.txt. */
export function llmsHoursLine(location: LocationInfo): string {
  const groups = groupDays(location);
  const sentences: string[] = [];
  const ranges: string[] = [];
  for (const group of groups) {
    const range = parseRange(group.value);
    if (range) {
      ranges.push(
        `${group.days.map((d) => d.full).join(", ")} ${longTime(range.opens)} - ${longTime(range.closes)}`
      );
    }
  }
  if (ranges.length > 0) sentences.push(ranges.join(", "));
  for (const group of groups) {
    if (/immigration/i.test(group.value)) {
      sentences.push(
        `${group.days.map((d) => d.full).join(", ")}: immigration medical exams (Form I-693) by appointment`
      );
    }
  }
  for (const group of groups) {
    if (/^closed$/i.test(group.value)) {
      sentences.push(`Closed ${group.days.map((d) => d.full).join(", ")}`);
    }
  }
  if (location.lunch_break) {
    sentences.push(`Lunch break ${location.lunch_break}`);
  }
  return sentences.join(". ") + ".";
}

/** schema.org openingHoursSpecification for walk-in hours. */
export function openingHoursSpecification(location: LocationInfo) {
  const specs: {
    "@type": string;
    dayOfWeek: string[];
    opens: string;
    closes: string;
  }[] = [];
  for (const group of groupDays(location)) {
    const range = parseRange(group.value);
    if (range) {
      specs.push({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: group.days.map((d) => d.full),
        opens: range.opens,
        closes: range.closes,
      });
    }
  }
  return specs;
}
