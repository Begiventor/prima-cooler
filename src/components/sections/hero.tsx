import Image from "next/image";
import { PhoneIcon } from "@/components/sections/phone-icon";
import { WhatsappIcon } from "@/components/sections/whatsapp-icon";
import companyProfile from "@/assets/images/home/company-profile.png";
import { createPhoneUrl } from "@/lib/contact-links";
import { getWhatsappUrl } from "@/lib/links";
import { heroTrust, homeContent } from "@/modules/home/content";
import { SnowfallEffect } from "@/components/ui/snowfall-effect";

export function Hero() {
  return (
    <section
      id="beranda"
      className="hero-surface relative isolate overflow-hidden"
    >
      <SnowfallEffect />
      <div className="home-hero-content relative z-10 mx-auto grid max-w-[1280px] items-center gap-8 px-4 py-8 sm:px-6 sm:py-12 lg:px-8 min-[761px]:min-h-[595px] min-[761px]:grid-cols-[minmax(0,1fr)_minmax(350px,.95fr)] min-[761px]:gap-[45px] min-[761px]:px-8 min-[1081px]:grid-cols-[minmax(0,1fr)_minmax(420px,.95fr)] min-[1081px]:gap-[clamp(48px,7vw,105px)]">
        <div>
          <h1 className="max-w-[580px] text-[34px] font-black leading-[1.02] tracking-tight text-ink min-[640px]:text-[30px] min-[768px]:text-[38px] min-[1024px]:text-[48px]">
            Jasa Service <span className="text-brand">Kulkas,</span>
            <br />
            Freezer &amp; Chiller
            <br />
            Profesional
          </h1>
          <p className="mt-4 max-w-[500px] text-base leading-6 text-muted min-[640px]:mt-3 min-[640px]:text-sm min-[640px]:leading-4 lg:text-base lg:leading-6">
            {homeContent.hero.description}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2 min-[640px]:mt-4">
            <a
              href={getWhatsappUrl(
                "Halo Prima Cooler, saya butuh bantuan service peralatan pendingin.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-md bg-brand-green px-4 text-sm font-bold text-on-whatsapp shadow-sm hover:-translate-y-0.5 min-[640px]:h-9 min-[640px]:px-3 min-[640px]:text-sm lg:h-10 lg:px-4 lg:text-base"
              aria-label="Konsultasi layanan Prima Cooler melalui WhatsApp"
            >
              <WhatsappIcon />
              Konsultasi via WhatsApp
            </a>
            <a
              href={createPhoneUrl()}
              className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-md border border-line bg-surface px-4 text-sm font-bold text-brand shadow-sm transition-colors hover:-translate-y-0.5 hover:bg-surface-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand min-[640px]:h-9 min-[640px]:px-3 min-[640px]:text-sm lg:h-10 lg:px-4 lg:text-base"
              aria-label="Telepon Prima Cooler"
            >
              <PhoneIcon />
              Telepon
            </a>
          </div>
          <ul className="mt-5 grid max-w-[520px] grid-cols-2 gap-x-4 gap-y-2 text-[11px] text-muted min-[640px]:mt-4 min-[640px]:gap-x-2 min-[640px]:text-sm lg:gap-x-4 lg:text-[11px]">
            {heroTrust.map((item, index) => (
              <li key={item} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-[-1px] grid size-5 shrink-0 place-items-center rounded border border-brand/20 bg-brand/10 text-sm font-bold text-brand min-[640px]:size-4"
                >
                  {["✓", "↗", "✓", "✓"][index]}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative rounded-[18px] border border-line bg-surface p-[9px] shadow-md min-[761px]:rounded-3xl min-[761px]:p-[15px]">
          <div
            className="absolute -right-8 -top-8 size-32 rounded-full border border-line"
            aria-hidden="true"
          />
          <div className="relative aspect-[528/384] overflow-hidden rounded-[11px] min-[761px]:rounded-[13px]">
            <Image
              src={companyProfile}
              alt="Teknisi dan workshop Prima Cooler"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
