import { siteConfig } from "@/lib/config";
import { homeContent, statistics } from "@/modules/home/content";

export function Statistics() {
  const operatingHoursValue =
    siteConfig.contact.operatingHours.match(/\d{2}\.\d{2}–\d{2}\.\d{2}/)?.[0] ??
    siteConfig.contact.operatingHours;

  return (
    <section className="bg-surface py-7 md:py-11 lg:pt-4 lg:pb-24">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-8">
        <h2 className="sr-only">{homeContent.statistics.title}</h2>
        <dl className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
          {statistics.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl bg-brand-teal px-4 py-8 text-center text-on-area shadow-md sm:px-6 md:py-11 lg:py-5"
            >
              <dd className="text-2xl font-black sm:text-[32px]">
                {stat.value ?? operatingHoursValue}
              </dd>
              <dt className="mt-2 text-xs">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
