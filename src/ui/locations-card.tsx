import React from "react";
import Image from "next/image";
import Link from "next/link";

interface LocationCardProps {
  name: string;
  imageUrl: string;
  internalUrl?: string;
  pageUrl?: string;
  mapUrl: string;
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
  alt,
  address,
  phone,
  lat,
  lng,
}: LocationCardProps) {
  return (
    <div className="rounded-[20px] overflow-hidden shadow-[0_4px_24px_rgba(21,60,85,0.10)] bg-white">
      <div className="relative h-48">
        <Image src={imageUrl} alt={alt} fill className="object-cover" />
        <div className="absolute inset-0 bg-black bg-opacity-25 flex items-center justify-center opacity-100 md:opacity-0 md:hover:opacity-100 md:transition-opacity md:duration-300">
          {internalUrl ? (
            <a href={internalUrl} target="_blank" rel="noopener noreferrer" className="bg-white text-black py-2 px-4 rounded">
              More information
              <span className="sr-only"> about {name}</span>
            </a>
          ) : (
            <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="bg-white text-black py-2 px-4 rounded">
              View on Google Maps
            </a>
          )}
        </div>
      </div>
      <div className="py-3 text-center">
        <div className="font-semibold text-2xl text-hmblue">{name}</div>
        {address && <address className="not-italic text-sm text-[#6e6e73] mt-1 px-3">{address}</address>}
        {phone && <a href={`tel:+1${phone.replace(/\D/g, "")}`} className="block text-sm font-medium text-hmblue hover:underline mt-0.5">{phone}</a>}
        {pageUrl && (
          <Link
            href={pageUrl}
            className="mt-1 inline-block text-sm font-medium text-hmblue hover:underline"
          >
            Hours, services &amp; directions →
          </Link>
        )}
      </div>
      {lat != null && lng != null && (
        <div className="px-4 pb-4">
          <div className="rounded-[16px] overflow-hidden border border-gray-200 h-40">
            <iframe title={`Map showing ${name}`} src={`https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`} width="100%" height="100%" style={{ border: 0 }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="mt-2 block text-center text-sm font-medium text-hmblue hover:underline">
            Get directions to {name}
          </a>
        </div>
      )}
    </div>
  );
}