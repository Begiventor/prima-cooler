import Image from "next/image";
import lightLogo from "@/assets/images/logo/light.png";
import darkLogo from "@/assets/images/logo/dark.png";
import { getWhatsappUrl } from "@/lib/links";
import { ThemeToggle } from "@/components/sections/theme-toggle";
import { WhatsappIcon } from "@/components/sections/whatsapp-icon";
import { siteConfig } from "@/lib/config";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between gap-2 px-3 min-[640px]:h-[58px] sm:px-6 lg:px-8">
        <a
          href="#beranda"
          aria-label="Prima Cooler, kembali ke beranda"
          className="shrink-0"
        >
          <Image
            src={lightLogo}
            alt="Prima Cooler"
            width={164}
            height={48}
            className="logo-light h-7 w-auto min-[640px]:h-8 lg:h-9"
            priority
          />
          <Image
            src={darkLogo}
            alt=""
            width={164}
            height={48}
            className="logo-dark h-7 w-auto min-[640px]:h-8 lg:h-9"
            priority
          />
        </a>
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-2.5 min-[640px]:flex lg:gap-6"
        >
          <a
            className="whitespace-nowrap text-[9px] font-semibold text-muted hover:text-brand lg:text-xs"
            href="#beranda"
          >
            Beranda
          </a>
          <a
            className="whitespace-nowrap text-[9px] font-semibold text-muted hover:text-brand lg:text-xs"
            href="#keunggulan"
          >
            Kulkas
          </a>
          <a
            className="whitespace-nowrap text-[9px] font-semibold text-muted hover:text-brand lg:text-xs"
            href="#area"
          >
            Freezer
          </a>
          <a
            className="whitespace-nowrap text-[9px] font-semibold text-muted hover:text-brand lg:text-xs"
            href="#testimoni"
          >
            Chiller
          </a>
          <a
            className="whitespace-nowrap text-[9px] font-semibold text-muted hover:text-brand lg:text-xs"
            href="#kontak"
          >
            Kontak Kami
          </a>
        </nav>
        <div className="flex shrink-0 items-center gap-1.5">
          <ThemeToggle />
          <a
            href={getWhatsappUrl(
              "Halo Prima Cooler, saya ingin konsultasi layanan.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 items-center gap-1 rounded-md bg-whatsapp px-2 text-[9px] font-bold text-on-whatsapp shadow-sm hover:-translate-y-0.5 min-[640px]:px-2.5 lg:h-9 lg:gap-1.5 lg:px-3 lg:text-xs"
            aria-label="Chat Prima Cooler melalui WhatsApp"
          >
            <WhatsappIcon className="size-3.5 shrink-0" />
            <span>{siteConfig.contact.whatsappDisplay}</span>
          </a>
        </div>
      </div>
      <nav
        aria-label="Navigasi seluler"
        className="mx-auto flex max-w-[1120px] gap-5 overflow-x-auto px-4 pb-3 text-xs font-semibold text-muted sm:px-6 min-[640px]:hidden"
      >
        <a className="shrink-0 hover:text-brand" href="#layanan">
          Beranda
        </a>
        <a className="shrink-0 hover:text-brand" href="#layanan">
          Kulkas
        </a>
        <a className="shrink-0 hover:text-brand" href="#layanan">
          Freezer
        </a>
        <a className="shrink-0 hover:text-brand" href="#layanan">
          Chiller
        </a>
        <a className="shrink-0 hover:text-brand" href="#kontak">
          Kontak Kami
        </a>
      </nav>
    </header>
  );
}
