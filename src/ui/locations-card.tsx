import React from "react";
import Image from "next/image";
import Link from "next/link";

interface LocationCardProps {
  name: string;
  imageUrl: string;
  internalUrl?: string;
  pageUrl?: string;
  mapUrl: string;
  appointmentUrl?: string;
  alt: string;
  address?: string;
  phone?: string;
  lat?: number;
  lng?: number;
}

export default function LocationCard({
  name,
  imageUrl,
  internalUrl,
  pageUrl,
  mapUrl,
  appointmentUrl,
  alt,
  address,
  phone,
  lat,
  lng,
}: LocationCardProps) {
  return (
    <div className="h-full overflow-hidden rounded-[28px] bg-white text-left shadow-[0_4px_24px_rgba(21,60,85,0.08)]">
      <div className="relative h-52">
        <Image src={imageUrl} alt={alt} fill className="object-cover" />
      </div>
      <div className="p-6 text-left md:p-7">
        <div className="text-[22px] font-semibold leading-snug tracking-tight text-hmblue">{name}</div>
        {address && <address className="mt-2 text-sm not-italic leading-relaxed text-[#6e6e73]">{address}</address>}
        {phone && <a href={`tel:+1${phone.replace(/\D/g, "")}`} className="mt-1.5 block text-sm font-medium text-hmblue hover:underline">{phone}</a>}
        {pageUrl && (
          <Link
            href={pageUrl}
            className="mt-2 inline-block text-sm font-medium text-hmblue hover:underline"
          >
            Hours, services &amp; directions →
          </Link>
        )}
        <div className="mt-5 flex flex-nowrap items-center gap-2">
          {internalUrl ? (
            <>
              <a href={internalUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-w-0 flex-[1.1] items-center justify-center whitespace-nowrap rounded-full bg-hmblue px-2 py-2.5 text-[13px] sm:px-4 sm:text-sm font-semibold text-white transition hover:bg-hmred">
                More information
                <span className="sr-only"> about {name}</span>
              </a>
              {appointmentUrl && (
                <a href={appointmentUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-w-0 flex-[0.9] items-center justify-center whitespace-nowrap rounded-full bg-hmred px-2 py-2.5 text-[13px] sm:px-4 sm:text-sm font-semibold text-white transition hover:bg-hmblue">
                  Book Appointment
                </a>
              )}
            </>
          ) : (
            <>
              {appointmentUrl && (
                <a href={appointmentUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-w-0 flex-[0.9] items-center justify-center whitespace-nowrap rounded-full bg-hmred px-2 py-2.5 text-[13px] sm:px-4 sm:text-sm font-semibold text-white transition hover:bg-hmblue">
                  Book appointment
                </a>
              )}
              <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-w-0 flex-[1.1] items-center justify-center whitespace-nowrap rounded-full bg-hmblue px-2 py-2.5 text-[13px] sm:px-4 sm:text-sm font-semibold text-white transition hover:bg-hmred">
                View on Google Maps
              </a>
            </>
          )}
        </div>
      </div>
      {lat != null && lng != null && (
        <div className="px-6 pb-6 text-left md:px-7 md:pb-7">
          <div className="h-44 overflow-hidden rounded-[20px] border border-black/5">
            <iframe title={`Map showing ${name}`} src={`https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`} width="100%" height="100%" style={{ border: 0 }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="mt-3 block text-left text-sm font-medium text-hmblue hover:underline">
            Get directions to {name}
          </a>
        </div>
      )}
    </div>
  );
}