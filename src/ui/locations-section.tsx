import React from "react";
import LocationCard from "./locations-card";
import Link from "next/link";

const locations = [
  {
    name: "Immigration Medical Exam",
    imageUrl: "/sample-immigration.svg",
    mapUrl: "",
    internalUrl: "/immigration-medical-exam",
    appointmentUrl:
      "https://calendar.google.com/calendar/u/0/appointments/AcZssZ0nxIjPYateQ8_Kkiap4-KN_y6AGXvAiM4kAF4=",
    alt: "Immigration Medical Exam in Ann Arbor",
  },
  {
    name: "HELLOMED Urgent Care-Central Campus",
    address: "625 E Liberty St, Suite 10 (Lower Level), Ann Arbor, MI 48104",
    phone: "(734) 707-1904",
    pageUrl: "/locations/central-campus",
    imageUrl: "/central-location.png",
    mapUrl:
      "https://www.google.com/maps/place/HELLOMED+CENTRAL/@42.2794416,-83.742861,17.41z/data=!3m1!5s0x883cae40822b66c1:0xa12c8057c45fcd20!4m6!3m5!1s0x883cafdbcba9f80d:0xe73623ae4cab907e!8m2!3d42.2794509!4d-83.7411722!16s%2Fg%2F11qf_v5z15?entry=ttu",
    appointmentUrl:
      "https://calendar.google.com/calendar/u/0/appointments/AcZssZ1ShT3cr2KENkFggsD0CDqXNIooOQLuYa5o7Xc=",
    alt: "walk in clinic in Ann Arbor",
    lat: 42.2794509,
    lng: -83.7411722,
  },
  {
    name: "HELLOMED Urgent Care-North Campus",
    address: "2731 Plymouth Rd, Ann Arbor, MI 48105",
    phone: "(734) 619-0777",
    pageUrl: "/locations/north-campus",
    imageUrl: "/north-location.png",
    mapUrl:
      "https://www.google.com/maps/place/HELLOMED+North/@42.3037993,-83.7089182,16.7z/data=!3m1!5s0x883cac265eb73f1f:0xe91c7cb229ccc520!4m6!3m5!1s0x883cac2654df9761:0x82dccbb38ec4cca!8m2!3d42.3036726!4d-83.7063491!16s%2Fg%2F1pt_kvcq7?entry=ttu",
    appointmentUrl:
      "https://calendar.google.com/calendar/u/0/appointments/AcZssZ3YAF2k-13KqDQerAO87OY9fx46q7g-8XC_OnM=",
    alt: "Walk In Clinic Ann Arbor MI",
    lat: 42.3036726,
    lng: -83.7063491,
  },
  {
    name: "HELLOMED Urgent Care in Meijer",
    address: "3145 Ann Arbor-Saline Rd, Inside Meijer, Ann Arbor, MI 48103",
    phone: "(734) 255-3185",
    pageUrl: "/locations/meijer",
    imageUrl: "/meijer's-location.png",
    mapUrl:
      "https://www.google.com/maps/place/HELLOMED+South(Inside+Meijer)+Urgent+Care+Ann+Arbor/@42.2398356,-83.7690996,17z/data=!3m1!4b1!4m6!3m5!1s0x883cb16d1922f951:0x3491d30ab536b7e9!8m2!3d42.2398356!4d-83.7665247!16s%2Fg%2F11x38v5w5c?entry=ttu&g_ep=EgoyMDI1MDUwNS4wIKXMDSoASAFQAw%3D%3D",
    appointmentUrl:
      "https://calendar.google.com/calendar/u/0/appointments/AcZssZ2R7wwx1LOxXF4t5LsMP16McAcJxCW3AX3pI4Y=",
    alt: "Walk In Clinic Ann Arbor MI",
    lat: 42.2398356,
    lng: -83.7665247,
  },
  {
    name: "Telemedicine",
    imageUrl: "/sample-telemed.svg",
    mapUrl: "",
    internalUrl: "/urgent-care/telemedicine",
    appointmentUrl:
      "https://calendar.google.com/calendar/u/0/appointments/AcZssZ1x0Q-g6WSa_xtiFrXkbd5fX9M-JQxk5aoiUGk=",
    alt: "Telemedicine visit with a HELLOMED doctor",
  },
 
];

interface LocationsSectionProps {
  appointmentLinks?: boolean;
}

export default function LocationsSection({
  appointmentLinks = false,
}: LocationsSectionProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 text-left">
      {locations.map((location, index) => (
        <div key={index} className="flex flex-col text-left">
          <LocationCard
            name={location.name}
            imageUrl={location.imageUrl}
            mapUrl={location.mapUrl}
            appointmentUrl={location.internalUrl ? undefined : location.appointmentUrl}
            internalUrl={location.internalUrl}
            pageUrl={location.pageUrl}
            alt={location.alt}
            address={location.address}
            phone={location.phone}
            lat={location.lat}
            lng={location.lng}
          />
          {appointmentLinks && location.internalUrl &&
            (location.appointmentUrl ? (
              <div className="flex justify-start items-center mt-4 px-1">
                <Link
                  href={location.appointmentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full bg-hmred px-5 py-2.5 text-sm font-semibold text-white shadow-[0_4px_16px_rgba(173,31,35,0.25)] transition hover:bg-hmblue"
                >
                  Book Appointment
                </Link>
              </div>
            ) : (
              <p className="mt-4 px-1 text-left text-sm font-medium text-hmblue">Coming Soon</p>
            ))}
        </div>
      ))}
    </div>
  );
}
