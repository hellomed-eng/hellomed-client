"use client";

import { useState, useEffect } from "react";
import { Table, TableBody, TableCell, TableRow } from "@/ui/external/table";
import { getLocationsInfo } from "@/apis/locations";
import { LocationInfo } from "@/lib/types/locations";
import { isAfter, isBefore, differenceInDays } from "date-fns";
import { toZonedTime } from "date-fns-tz";
import { formatDate } from "@/lib/features/utils";

interface HoursTableProps {
  /**
   * Hours fetched on the server (locations API) so the full week is in the
   * initial HTML for crawlers/AI fetchers. The client still refreshes from
   * the API on mount for same-day changes and holiday state.
   */
  initialLocations?: LocationInfo[];
}

export default function HoursTable({
  initialLocations = [],
}: HoursTableProps) {
  const [locations, setLocations] =
    useState<LocationInfo[]>(initialLocations);
  const [error, setError] = useState<string | null>(null);

  async function fetchLocations() {
    try {
      setError(null);
      const res = await getLocationsInfo();
      setLocations(res);
    } catch (error) {
      setError(error.message);
    } finally {
      setError(null);
    }
  }

  enum HolidayStatus {
    None,
    Upcoming,
    Ongoing,
  }

  function getHolidayStatus(holidayStart: string, holidayEnd: string) {
    if (!holidayStart || !holidayEnd) return null;

    const now = toZonedTime(new Date(), "America/New_York");
    const start = toZonedTime(new Date(holidayStart), "America/New_York");
    const end = toZonedTime(new Date(holidayEnd), "America/New_York");
    const daysUntilStart = differenceInDays(start, now);

    if (daysUntilStart > 7) {
      return HolidayStatus.None;
    } else if (daysUntilStart <= 7 && isAfter(start, now)) {
      return HolidayStatus.Upcoming;
    } else if (isBefore(start, now) && isAfter(end, now)) {
      return HolidayStatus.Ongoing;
    }
  }

  useEffect(() => {
    fetchLocations();
  }, []);

  if (error) {
    return <div>{error}</div>;
  }
  return (
    <div className="grid grid-cols-1 items-start gap-6 text-left lg:grid-cols-3">
      {locations.map(
        ({
          code,
          title,
          address,
          holiday_start,
          holiday_end,
          holiday_message,
          mon,
          tue,
          wed,
          thu,
          fri,
          sat,
          sun,
          lunch_break,
          open,
        }) => (
          <div key={code} className="overflow-hidden rounded-[28px] bg-white text-left shadow-[0_4px_24px_rgba(21,60,85,0.08)]">
            {/* Always-visible clinic hours (approved sample): full week for
                every location, server-rendered from the admin Change Hours
                API — no tap/accordion needed to see hours. */}
            <div className="w-full bg-hmblue p-5 text-left text-white md:p-6 md:text-xl">
              {/* Explicit white: global heading color otherwise overrides
                  the inherited header color, leaving clinic names dark
                  navy on the navy header (address stayed readable). */}
              <h3 className="font-semibold leading-snug tracking-tight text-white" style={{ color: "#fff" }}>{title}</h3>
              {address ? <p className="text-sm font-normal text-white/90 mt-1" style={{ color: "rgba(255,255,255,0.92)" }}>{address}</p> : null}
            </div>
            <div className="bg-transparent">
                  {!open ? (
                    <div className="m-5 rounded-[20px] bg-red-50 p-5 text-left text-red-800">
                      <p className="font-bold text-lg">Closed</p>
                      <p>Coming soon</p>
                    </div>
                  ) : (
                    <>
                      {/* Table is displayed unless holiday is ongoing */}
                      {getHolidayStatus(holiday_start, holiday_end) !==
                        HolidayStatus.Ongoing && (
                        <Table className="mt-1 text-[15px] md:text-base">
                          <TableBody>
                            {[
                              { day: "Mon", hours: mon },
                              { day: "Tue", hours: tue },
                              { day: "Wed", hours: wed },
                              { day: "Thu", hours: thu },
                              { day: "Fri", hours: fri },
                              { day: "Sat", hours: sat },
                              { day: "Sun", hours: sun },
                              { day: "Lunch Break", hours: lunch_break },
                            ].map(({ day, hours }) => (
                              <TableRow key={day} className="border-black/5 hover:bg-transparent">
                                <TableCell className="w-1/2 px-5 py-3 text-left font-medium text-hmblue md:px-6">
                                  {day}
                                </TableCell>
                                <TableCell className="w-1/2 px-5 py-3 text-right text-[#3a3a3c] md:px-6">
                                  {hours ? hours : "Closed"}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      )}

                      {/* Upcoming holiday message is displayed with the table */}
                      {getHolidayStatus(holiday_start, holiday_end) ===
                        HolidayStatus.Upcoming && (
                        <div className="mx-5 mb-5 mt-4 rounded-[20px] bg-red-50 p-5 text-left text-red-800">
                          <p className="font-bold text-lg">Upcoming Holiday</p>
                          <p>
                            {formatDate(holiday_start, "MMM dd yyyy")} -{" "}
                            {formatDate(holiday_end, "MMM dd yyyy")}
                          </p>
                          <p className="mt-4">{holiday_message}</p>
                        </div>
                      )}

                      {/* Ongoing holiday message is displayed without the table */}
                      {getHolidayStatus(holiday_start, holiday_end) ===
                        HolidayStatus.Ongoing && (
                        <div className="m-5 rounded-[20px] bg-red-50 p-5 text-left text-red-800">
                          <p className="font-bold text-lg">Closed</p>
                          <p>
                            {formatDate(holiday_start, "MMM dd yyyy")} -{" "}
                            {formatDate(holiday_end, "MMM dd yyyy")}
                          </p>
                          <p className="mt-4">{holiday_message}</p>
                        </div>
                      )}
                    </>
                  )}
            </div>
          </div>
        )
      )}
      {(() => {
        const now = toZonedTime(new Date(), "America/New_York");
        const openingDate = toZonedTime(
          new Date("2025-05-12T00:00:00"),
          "America/New_York"
        );
        return (
          isBefore(now, openingDate) && (
            <div className="rounded-[28px] bg-red-50 p-6 text-left font-bold text-red-800">
              <p>HELLOMED South is opening on May 12th!</p>
            </div>
          )
        );
      })()}
    </div>
  );
}
