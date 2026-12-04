import Image from "next/image";
import ctaImage from "@/assets/images/home/cta-footer.png";
import { getWhatsappUrl } from "@/lib/links";
import { homeContent, whyReasons } from "@/modules/home/content";
import { WhatsappIcon } from "@/components/sections/whatsapp-icon";

export function WhyCta() {
  return (
    <section className="bg-surface py-10 sm:py-12 md:py-14 lg:py-16">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-[1078px] items-center gap-6 md:grid-cols-3 md:gap-6">
          <div className="flex flex-col justify-start">
            <h2 className="text-[22px] font-black leading-tight text-ink">
              {homeContent.why.title}
            </h2>
            <ul className="mt-5 grid gap-3">
              {whyReasons.map((reason, index) => (
                <li
                  key={reason}
                  className="flex gap-2 text-sm font-bold text-ink"
                >
                  <span
                    className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-md border border-brand/10 bg-surface-strong text-brand"
                    aria-hidden="true"
                  >
                    {index === 0 ? (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className="size-3.5"
                      >
                        <circle cx="12" cy="8" r="3" />
                        <path d="M5 20a7 7 0 0 1 14 0" />
                      </svg>
                    ) : index === 1 ? (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className="size-3.5"
                      >
                        <path d="m13 2-8 12h7l-1 8 8-12h-7l1-8Z" />
                      </svg>
                    ) : index === 2 ? (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className="size-3.5"
                      >
                        <path d="M12 3 5 6v5c0 4 2.5 7.5 7 10 4.5-2.5 7-6 7-10V6l-7-3Z" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                    ) : (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className="size-3.5"
                      >
                        <circle cx="12" cy="12" r="8" />
                        <path d="M15 8.5c-.7-.7-1.7-1-3-1-1.7 0-3 .7-3 2 0 3 6 1.5 6 4.5 0 1.3-1.3 2-3 2" />
                      </svg>
                    )}
                  </span>
                  {reason}
                </li>
              ))}
            </ul>
          </div>
          <figure className="mx-auto w-full md:max-w-[318px]">
            <Image
              src={ctaImage}
              alt="Teknisi Prima Cooler sedang memperbaiki peralatan pendingin"
              width={318}
              height={174}
              sizes="(max-width: 1024px) 100vw, 40vw"
              loading="lazy"
              className="h-[174px] w-full rounded-md object-cover"
            />
            <figcaption className="mt-3 text-center leading-5 text-ink">
              <span className="block text-sm font-black text-brand">
                {homeContent.why.technicianCaptionTop}
              </span>
              <span className="block text-sm">
                {homeContent.why.technicianCaptionBottom}
              </span>
            </figcaption>
          </figure>
          <div className="flex h-[240px] w-full flex-col justify-center rounded-md bg-area p-7 text-on-area lg:w-[320px]">
            <h3 className="text-[20px] font-black md:text-2xl">
              {homeContent.why.ctaTitle}
            </h3>
            <p className="mt-2 text-sm leading-5">
              {homeContent.why.ctaDescription}
            </p>
            <a
              href={getWhatsappUrl(
                "Halo Prima Cooler, saya ingin konsultasi untuk mengetahui langkah perbaikan unit saya.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-md bg-brand-green px-5 text-base font-black text-on-whatsapp hover:-translate-y-0.5"
            >
              <WhatsappIcon className="size-4" />
              {homeContent.why.ctaButton}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
