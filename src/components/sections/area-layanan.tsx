import Image from "next/image";
import mapImage from "@/assets/images/home/service-map.png";
import { SnowfallEffect } from "@/components/ui/snowfall-effect";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import {
  createAreaAvailabilityMessage,
  serviceAreas,
} from "@/modules/area-layanan/data";
import { homeContent } from "@/modules/home/content";

export function AreaLayanan() {
  const availabilityUrl = createWhatsAppUrl(createAreaAvailabilityMessage());

  return (
    <section
      id="area"
      className="relative isolate overflow-hidden bg-area-surface py-12 text-white sm:py-16 lg:py-24"
    >
      <SnowfallEffect />

      <div className="relative z-10 mx-auto grid max-w-[1240px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em]">
            {homeContent.serviceArea.eyebrow}
          </p>
          <h2 className="mt-2 max-w-xl text-[28px] font-black leading-tight sm:text-3xl lg:text-[42px]">
            {homeContent.serviceArea.title}
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-6">
            {homeContent.serviceArea.description}
          </p>
          <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs sm:text-sm">
            {serviceAreas.map((area) => (
              <li key={area} className="flex items-center gap-2 font-bold">
                <span
                  className="grid size-5 shrink-0 place-items-center rounded-full border border-white text-[10px]"
                  aria-hidden="true"
                >
                  ✓
                </span>
                {area}
              </li>
            ))}
          </ul>
          {availabilityUrl ? (
            <a
              href={availabilityUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-md bg-brand-white px-6 text-sm font-bold !text-brand-navy shadow-sm"
            >
              <span aria-hidden="true" className="text-base">
                ⌖
              </span>
              Cek Ketersediaan
            </a>
          ) : (
            <p className="mt-8 text-sm font-semibold" role="status">
              WhatsApp resmi belum dikonfigurasi.
            </p>
          )}
        </div>

        <figure className="rounded-xl bg-brand-white p-3 shadow-lg sm:p-4">
          <Image
            src={mapImage}
            alt="Peta jangkauan layanan Prima Cooler di wilayah Jabodetabek"
            width={582}
            height={318}
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="h-auto w-full rounded-md object-contain"
          />
          <figcaption className="px-2 pt-3 text-center text-xs italic leading-5 text-brand-navy sm:px-4 sm:pt-4">
            Jangkauannya luas, teknisi terdekat Prima Cooler akan segera
            meluncur ke lokasi Anda
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
