import Image, { type StaticImageData } from "next/image";
import serviceKulkas from "@/assets/images/home/service-kulkas.png";
import serviceFreezer from "@/assets/images/home/service-freezer.png";
import serviceChiller from "@/assets/images/home/service-chiller.png";
import { ServiceOrderLauncher } from "@/components/shared/service-order-dialog/launcher";
import { homeContent, services } from "@/modules/home/content";
import {
  bookingComplaints,
  refrigeratorTypes,
} from "@/modules/refrigerator/data";
import { freezerServices } from "@/modules/freezer/data";
import { chillerIssues, chillerServices } from "@/modules/services/chiller";

const images: Record<"kulkas" | "freezer" | "chiller", StaticImageData> = {
  kulkas: serviceKulkas,
  freezer: serviceFreezer,
  chiller: serviceChiller,
};
const serviceOrderTypes = refrigeratorTypes.map(
  ({ slug, title, image, imageAlt }) => ({
    value: slug,
    label: title,
    image,
    imageAlt,
  }),
);
const freezerOrderTypes = freezerServices.map(
  ({ slug, title, image, imageAlt }) => ({
    value: slug,
    label: title,
    image,
    imageAlt,
  }),
);
const serviceOrderComplaints = bookingComplaints.map(({ slug, title }) => ({
  value: slug,
  label: title,
}));
const chillerOrderTypes = chillerServices.map(
  ({ slug, title, image, imageAlt }) => ({
    value: slug,
    label: title,
    image,
    imageAlt,
  }),
);
const chillerOrderComplaints = chillerIssues.map(({ title }) => ({
  value: title,
  label: title,
}));
const buttonClassName =
  "mt-4 flex w-full h-10 items-center justify-center rounded-md bg-brand text-sm font-bold text-on-brand! hover:bg-brand-deep";

export function Services() {
  return (
    <section
      id="layanan"
      className="bg-surface-strong py-10 sm:py-12 md:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-8">
        <header className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand">
            {homeContent.services.eyebrow}
          </p>
          <h2 className="mt-2 text-[26px] font-black tracking-tight text-ink md:text-3xl">
            {homeContent.services.title}
          </h2>
          <p className="mt-2 text-sm leading-5 text-muted">
            {homeContent.services.description}
          </p>
        </header>
        <div className="mt-7 grid gap-4 md:mt-9 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="overflow-hidden rounded-md border border-line bg-surface shadow-sm"
            >
              <div className="relative aspect-[382/264]">
                <Image
                  src={images[service.image]}
                  alt={`Teknisi melakukan ${service.title.toLowerCase()}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  loading="lazy"
                  className="object-cover"
                />
              </div>
              <div className="p-5 md:p-6">
                <h3 className="text-[15px] font-black text-ink">
                  {service.title}
                </h3>
                <p className="mt-3 min-h-14 text-sm leading-6 text-muted">
                  {service.description}
                </p>
                {service.image === "kulkas" ? (
                  <ServiceOrderLauncher
                    label={`${service.title}, konsultasi melalui WhatsApp`}
                    className={buttonClassName}
                    complaints={serviceOrderComplaints}
                    serviceName="Kulkas"
                    types={serviceOrderTypes}
                  >
                    Lihat Layanan
                  </ServiceOrderLauncher>
                ) : service.image === "freezer" ? (
                  <ServiceOrderLauncher
                    label={`${service.title}, konsultasi melalui WhatsApp`}
                    className={buttonClassName}
                    complaints={serviceOrderComplaints}
                    serviceName="Freezer"
                    types={freezerOrderTypes}
                    enableEmail
                  >
                    Lihat Layanan
                  </ServiceOrderLauncher>
                ) : (
                  <ServiceOrderLauncher
                    label={`${service.title}, konsultasi melalui WhatsApp`}
                    className={buttonClassName}
                    complaints={chillerOrderComplaints}
                    serviceName="Chiller"
                    types={chillerOrderTypes}
                  >
                    Lihat Layanan
                  </ServiceOrderLauncher>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
