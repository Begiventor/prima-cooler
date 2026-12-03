import Image from "next/image";
import serviceMap from "@/assets/images/home/service-map.png";
import { getWhatsappUrl } from "@/lib/links";
import { areas, homeContent } from "@/modules/home/content";

export function ServiceArea() {
  return (
    <section
      id="area"
      className="bg-brand-teal py-10 text-on-area sm:py-12 md:py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1120px] items-center gap-7 px-4 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-on-area/90">
            {homeContent.serviceArea.eyebrow}
          </p>
          <h2 className="mt-2 max-w-lg text-[26px] font-black leading-tight md:text-[34px]">
            {homeContent.serviceArea.title}
          </h2>
          <p className="mt-3 max-w-lg text-xs leading-5 text-on-area/90">
            {homeContent.serviceArea.description}
          </p>
          <ul className="mt-5 grid grid-cols-2 gap-x-5 gap-y-2 text-xs">
            {areas.map((area) => (
              <li key={area} className="flex items-center gap-2 font-bold">
                <span
                  className="grid size-4 shrink-0 place-items-center rounded-full border border-on-area/70 text-[8px]"
                  aria-hidden="true"
                >
                  ✓
                </span>
                {area}
              </li>
            ))}
          </ul>
          <a
            href={getWhatsappUrl(
              "Halo Prima Cooler, saya ingin mengecek ketersediaan teknisi di area saya.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex h-11 items-center gap-2 rounded-md bg-surface px-5 text-sm font-bold shadow-sm hover:-translate-y-0.5"
            style={{ color: "var(--brand)" }}
          >
            <span aria-hidden="true" className="text-base">
              ⌖
            </span>
            Cek Ketersediaan
          </a>
        </div>
        <figure className="overflow-hidden rounded-lg bg-on-area/95 p-3 shadow-md">
          <div className="overflow-hidden rounded-md bg-surface p-2">
            <Image
              src={serviceMap}
              alt="Peta cakupan layanan Jabodetabek"
              width={582}
              height={318}
              sizes="(max-width: 1024px) 100vw, 50vw"
              loading="lazy"
              className="w-full rounded object-contain"
            />
          </div>
          <figcaption className="px-3 py-3 text-center text-[10px] italic leading-5 text-area">
            Jangkauannya luas, teknisi terdekat Prima Cooler akan segera
            meluncur ke lokasi Anda
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
